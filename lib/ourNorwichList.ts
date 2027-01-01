// Our Norwich readers in Resend. Issues go out as Resend Broadcasts, never as
// ordinary emails: the booking system shares this Resend account, and on the
// free plan ordinary emails are capped at 100 a day, so a newsletter sent that
// way could stop booking confirmations going out. The welcome email is a Resend
// Automation. Resend handles unsubscribes for both, as long as the email itself
// contains {{{RESEND_UNSUBSCRIBE_URL}}}.
//
// Server-side only.

const API = "https://api.resend.com";
const TIMEOUT_MS = 4000;

// The Automation in Resend that sends the welcome email listens for this name.
// The event has to be created in Resend first, or sending it fails.
export const JOINED_EVENT = "our_norwich.joined";

export type ListResult = "ok" | "failed" | "not-configured";

async function call(key: string, method: "POST" | "PATCH", path: string, body?: unknown) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  return { ok: res.ok, status: res.status };
}

// Never throws: the signup is already saved in Supabase by the time this runs,
// so a problem here is for us to fix, not for the reader to see.
export async function addReader(email: string, { welcome }: { welcome: boolean }): Promise<ListResult> {
  const key = process.env.RESEND_NEWSLETTER_API_KEY;
  const segment = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!key || !segment) return "not-configured";

  try {
    const contact = `/contacts/${encodeURIComponent(email)}`;
    const created = await call(key, "POST", "/contacts", {
      email,
      unsubscribed: false,
      segments: [{ id: segment }],
    });

    if (!created.ok) {
      // Most likely already a contact. Someone who left and has pressed
      // Subscribe again wants to be back on.
      const updated = await call(key, "PATCH", contact, { unsubscribed: false });
      const added = updated.ok ? await call(key, "POST", `${contact}/segments/${segment}`) : updated;
      if (!added.ok) {
        console.error("[Our Norwich] Resend add failed:", created.status, updated.status, added.status);
        return "failed";
      }
    }

    if (welcome) {
      const sent = await call(key, "POST", "/events/send", { event: JOINED_EVENT, email });
      if (!sent.ok) {
        console.error("[Our Norwich] welcome event failed:", sent.status);
        return "failed";
      }
    }
    return "ok";
  } catch (err) {
    console.error("[Our Norwich] Resend unreachable:", err instanceof Error ? err.name : "unknown");
    return "failed";
  }
}
