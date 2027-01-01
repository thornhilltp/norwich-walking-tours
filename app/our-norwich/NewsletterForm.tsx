"use client";

// Sign-up form for the Our Norwich newsletter. Same /api/subscribe route as
// EmailCapture, but `list: "our-norwich"` keeps these people on their own list:
// joining the newsletter does not put anyone on the "new tours first" list.

import { useState } from "react";
import { Check } from "lucide-react";
import { trackEvent } from "@/lib/tracking";

type Status = "idle" | "submitting" | "success" | "already" | "error";

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// Before the first issue goes out, say when it lands. After that the line
// changes by itself.
const FIRST_ISSUE = new Date("2027-01-14T08:00:00Z");

// `from` names the page the box sits on, stored when the link had no utm_source.
// `onJoined` runs for new and existing readers alike.
export function NewsletterForm({ id, from, onJoined }: { id: string; from?: string; onJoined?: () => void }) {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          // Pressing the button under the consent line is the opt-in, as on
          // EmailCapture; the server still requires the flag.
          consent: true,
          list: "our-norwich",
          // ?utm_source=instagram on the link tells us which posts bring people.
          utm_source: new URLSearchParams(window.location.search).get("utm_source") ?? from,
          _trap: trap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus(data.alreadySubscribed ? "already" : "success");
      trackEvent("subscribe_success", {
        is_new: !data.alreadySubscribed,
        source: "our-norwich",
      });
      setEmail("");
      onJoined?.();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success" || status === "already") {
    return (
      <div
        className="flex items-start gap-2 rounded-xl bg-brand-accent-light text-brand-accent-text font-semibold px-4 py-3 text-left"
        style={lora}
        role="status"
        aria-live="polite"
      >
        <Check className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
        <span>
          {status === "already"
            ? "You're already in. Keen, though. We like that."
            : new Date() < FIRST_ISSUE
              ? "You're in. The first one lands on Thursday 14 January."
              : "You're in. Keep an eye out for the next one."}
          {/* The welcome email comes from a new sending address, so early on
              it can land in junk (it did in the first Hotmail test). */}
          {status === "success" && (
            <span className="block mt-1 font-normal">
              We&apos;ve just sent you a hello. If you can&apos;t see it, have a look in your junk and tell it we&apos;re all right.
            </span>
          )}
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-left" noValidate>
      {/* Honeypot */}
      <label className="sr-only" aria-hidden="true">
        Leave this field empty
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          disabled={status === "submitting"}
          className="flex-grow min-w-0 min-h-12 px-4 rounded-xl border border-brand-accent/40 bg-white text-brand-text placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent disabled:opacity-60"
          style={lora}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-cta inline-flex items-center justify-center min-h-12 px-7 whitespace-nowrap bg-brand-accent text-white rounded-xl hover:bg-brand-accent/90 transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Sending…" : "Subscribe for free"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-sm text-red-700 m-0" style={lora} role="alert">
          {errorMessage}
        </p>
      )}
      <p className="text-xs text-muted-foreground leading-relaxed m-0 text-center" style={lora}>
        From Norwich Free Walking Tours. Leave any time.{" "}
        <a href="/privacy" className="underline hover:text-brand-accent">
          Privacy
        </a>
      </p>
    </form>
  );
}
