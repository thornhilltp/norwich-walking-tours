import { NextRequest, NextResponse } from "next/server";
import { getZohoTransporter } from "@/lib/zohoMail";
import { getSupabaseClient } from "@/lib/supabase";
import { addReader, type ListResult } from "@/lib/ourNorwichList";

// ── Simple in-memory rate limiter ─────────────────────────────────────────────
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_MAX = 3;
// Higher for the newsletter: ads and posts bring several people at once from
// the same cafe, office or phone network.
const RATE_LIMIT_MAX_NEWSLETTER = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function isRateLimited(ip: string, max: number): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= max) return true;
  rateLimitMap.set(ip, [...timestamps, now]);
  return false;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const NEWSLETTER_LIST = "our-norwich";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > maxLength) return null;
  return trimmed;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Subscribe handler ─────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  try {
    const body = await request.json();

    const limit = body.list === NEWSLETTER_LIST ? RATE_LIMIT_MAX_NEWSLETTER : RATE_LIMIT_MAX;
    if (isRateLimited(ip, limit)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    // Honeypot
    if (body._trap) {
      return NextResponse.json({ success: true });
    }

    const email = sanitizeText(body.email, 254);
    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // UK GDPR / EU GDPR: marketing requires explicit opt-in. Reject submissions
    // that arrive without `consent: true` — the browser enforces this via the
    // required checkbox, but scripted/malformed requests could bypass it.
    if (body.consent !== true) {
      return NextResponse.json(
        { error: "Please confirm your consent to receive marketing emails." },
        { status: 400 }
      );
    }

    // Optional per-tour waiting-list tag. Slug-shaped only; anything
    // else is dropped rather than rejected (the subscription itself
    // still stands).
    const rawInterest = sanitizeText(body.tour_interest, 64);
    const tourInterest =
      rawInterest && /^[a-z0-9-]+$/.test(rawInterest) ? rawInterest : null;

    // Where the signup came from. Whitelisted; anything else falls back.
    const source =
      body.list === NEWSLETTER_LIST
        ? "our-norwich"
        : body.source === "updates"
          ? "updates"
          : "homepage";

    const timestamp = new Date().toISOString();

    // ── 1. Persist to Supabase ───────────────────────────────────────────────
    // Table has a UNIQUE constraint on email. Postgres error code 23505 means
    // the address is already subscribed — treat that as success to avoid
    // leaking whether the address is on our list (email enumeration defence).
    const supabase = getSupabaseClient();
    let alreadySubscribed = false;

    // The Our Norwich newsletter is its own list, kept as a tag in
    // subscriber_interests. Newsletter readers are not added to `subscribers`
    // (the "new tours first" list): they only agreed to the newsletter. The tag
    // is the only record of the signup, so any failure here must reach the
    // reader instead of being logged and swallowed.
    const newsletter = body.list === NEWSLETTER_LIST;
    let listResult: ListResult = "ok";

    if (newsletter) {
      const rawUtm = sanitizeText(body.utm_source, 32)?.toLowerCase();
      const utm = rawUtm && /^[a-z0-9_-]+$/.test(rawUtm) ? rawUtm : null;
      const { error } = supabase
        ? await supabase.from("subscriber_interests").insert({
            email: email.toLowerCase(),
            tour_slug: NEWSLETTER_LIST,
            source: utm ? `our-norwich-page:${utm}` : "our-norwich-page",
          })
        : { error: { code: "no-env", message: "Supabase env vars not set" } };
      if (error?.code === "23505") {
        alreadySubscribed = true;
      } else if (error) {
        console.error("[Subscribe] newsletter insert failed:", error);
        return NextResponse.json(
          { error: "Something went wrong. Please try again." },
          { status: 500 }
        );
      }
      // Readers who are already on the list are sent through too, without a
      // second welcome: they may have unsubscribed and come back.
      listResult = await addReader(email.toLowerCase(), { welcome: !alreadySubscribed });
    } else if (supabase) {
      const { error } = await supabase
        .from("subscribers")
        .insert({ email, source });

      if (error) {
        if (error.code === "23505") {
          alreadySubscribed = true;
        } else {
          console.error("[Subscribe] Supabase insert failed:", error);
          return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
          );
        }
      }

      // Per-tour waiting list. Runs for already-subscribed people too:
      // an existing subscriber joining the ghost-tour list is exactly
      // the signal we want. Duplicate (email, tour) rows collapse into
      // the unique constraint; failures never break the subscription.
      if (tourInterest) {
        const { error: interestError } = await supabase
          .from("subscriber_interests")
          .insert({ email, tour_slug: tourInterest, source: "tour-page" });
        if (interestError && interestError.code !== "23505") {
          console.error(
            "[Subscribe] interest insert failed:",
            interestError
          );
        }
      }
    } else {
      console.warn(
        "[Subscribe] Supabase env vars not set — skipping DB insert."
      );
    }

    // ── 2. Fire Zoho SMTP notification (only for genuinely new subscribers) ──
    const needsAdding = newsletter && listResult !== "ok";
    if (!alreadySubscribed || listResult === "failed") {
      const transporter = getZohoTransporter();
      if (transporter) {
        const safeEmail = escapeHtml(email);
        const safeTimestamp = escapeHtml(timestamp);
        try {
          const info = await transporter.sendMail({
            from: `"Norwich Free Tour" <${process.env.ZOHO_EMAIL}>`,
            to: "hello@norwichfreewalkingtours.co.uk",
            subject: newsletter
              ? `${needsAdding ? "CHECK IN RESEND, " : ""}New Our Norwich reader: ${email}`
              : tourInterest
              ? `New waiting-list signup (${tourInterest}): ${email}`
              : `New subscriber: ${email}`,
            text: `New email subscription\n\nEmail: ${email}\nSource: ${source}\nTimestamp: ${timestamp}\nIP: ${ip}${needsAdding ? "\n\nThis person is saved, but may not be on the Our Norwich list in Resend or may not have had the welcome email." : ""}`,
            html: `
              <h2>New email subscription</h2>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Source:</strong> ${source}</p>
              <p><strong>Timestamp:</strong> ${safeTimestamp}</p>
            `,
          });
          console.log("[Subscribe] Zoho SMTP accepted, id:", info.messageId);
        } catch (emailErr) {
          // Don't fail the request if the notification email breaks — the
          // subscriber is already safely in Supabase.
          console.error("[Subscribe] Zoho SMTP notification failed:", emailErr);
        }
      } else {
        console.log("[Subscribe] ZOHO_* env vars not set — DB insert only:", {
          email,
          timestamp,
        });
      }
    }

    return NextResponse.json({ success: true, alreadySubscribed });
  } catch (err) {
    console.error("[Subscribe] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
