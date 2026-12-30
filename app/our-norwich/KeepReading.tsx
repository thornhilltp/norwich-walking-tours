"use client";

// "Subscribe to keep reading", the way Secret Norwich does it: you get the
// start of the story, scroll a little, and the rest opens once you sign up.
// Someone already on the list puts the same email in and it opens for them too.
// It is a nudge, not a lock: the whole story is in the page source.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

const KEY = "our-norwich-reader";
const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

export function KeepReading({ from, children }: { from: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const rest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) setOpen(true);
    } catch {
      // Storage blocked: they see the box again next time.
    }
  }, []);

  useEffect(() => {
    if (joined) rest.current?.focus({ preventScroll: true });
  }, [joined]);

  function unlock() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setOpen(true);
    setJoined(true);
  }

  return (
    <>
      {!open && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none relative -mt-32 h-32 bg-gradient-to-b from-transparent to-brand-bg"
          />
          <div className="mt-6 text-center" style={lora}>
            <p className="m-0 font-bold text-2xl text-brand-accent-text">Subscribe to keep reading</p>
            <p className="mt-2 mb-5 text-base text-brand-text text-balance">
              It&apos;s free, and the rest of the story opens as soon as you&apos;re in. Already signed up? Put the
              same email in and it&apos;ll open for you too.
            </p>
            <NewsletterForm id={`${from}-email`} from={from} onJoined={unlock} />
            <Link
              href="/our-norwich"
              className="mt-2 inline-flex items-center min-h-11 px-3 text-base underline underline-offset-4 text-brand-text"
            >
              Not now
            </Link>
          </div>
        </>
      )}
      <div ref={rest} tabIndex={-1} hidden={!open} className="outline-none">
        {joined && (
          <p role="status" className="rounded-xl bg-brand-accent-light px-4 py-3 !text-base font-semibold text-brand-accent-text">
            You&apos;re in, thank you. Now, where were we?
          </p>
        )}
        {children}
      </div>
    </>
  );
}
