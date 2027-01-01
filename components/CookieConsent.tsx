"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { loadClarity } from "@/lib/clarity";

const CONSENT_KEY = "cookie-consent";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

function pushConsent(granted: boolean) {
  window.dataLayer = window.dataLayer || [];

  // Mirror the gtag() helper defined in app/layout.tsx's inline consent
  // script. Consent Mode v2 requires the `arguments` object (array-like,
  // not a plain array) to be pushed onto the dataLayer, otherwise GTM's
  // consent parser silently ignores the update.
  // GTM expects the `arguments` object (array-like) on dataLayer. The
  // rest-param signature is purely to satisfy TS at the call site;
  // `arguments` is still populated at runtime.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  }

  gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
  });
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  // On phones the full card covers the Subscribe button on the Our Norwich
  // pages, where ads and social links land. Same choices, fewer words, less
  // space. Other pages keep the full card.
  const compact = usePathname()?.startsWith("/our-norwich") ?? false;

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted") {
      pushConsent(true);
      loadClarity();
    } else if (stored === "declined") {
      pushConsent(false);
    } else {
      // No preference yet — show banner
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    pushConsent(true);
    loadClarity();
    setVisible(false);
  }

  function handleDecline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    pushConsent(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className={`fixed z-50 ${compact ? "bottom-2 left-2 right-2" : "bottom-3 left-3 right-3"} sm:bottom-6 sm:right-6 sm:left-auto sm:max-w-sm rounded-2xl bg-white border border-brand-accent/15 shadow-[0_12px_40px_-12px_rgba(26,26,26,0.35)]`}
    >
      <div className={compact ? "px-3 py-2.5 sm:p-5" : "p-5"}>
        <p
          className={`text-brand-text/80 ${compact ? "text-xs leading-snug sm:text-sm sm:leading-relaxed" : "text-sm leading-relaxed"}`}
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          {compact
            ? "We use Google Analytics, Google Ads and Microsoft Clarity cookies to see how people find and use this site."
            : "We use Google Analytics, Google Ads and Microsoft Clarity cookies to understand how visitors reach and use this site. No personal data is sold or shared."}{" "}
          <a
            href="/privacy"
            className="underline underline-offset-2 hover:text-brand-accent transition-colors duration-150"
          >
            Privacy policy
          </a>
          .
        </p>
        <div className={`flex items-center gap-3 ${compact ? "mt-2 sm:mt-4" : "mt-4"}`}>
          <button
            onClick={handleDecline}
            className="flex-1 h-11 rounded-full border border-brand-text/20 text-sm font-semibold text-brand-text hover:border-brand-text/40 transition-colors duration-150"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 h-11 rounded-full bg-brand-accent text-white text-sm font-semibold hover:bg-brand-accent/90 transition-colors duration-150"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
