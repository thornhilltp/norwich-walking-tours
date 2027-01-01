"use client";

// Phones only: a floating "Join the waiting list" button. It stays away while
// the hero button or either sign-up box is on screen. Once the walk is
// bookable the site's own StickyBookCTA takes over and this isn't rendered.

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/tracking";
import s from "./glass.module.css";

export function GlassStickyList({ tour, hideOver }: { tour: string; hideOver: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setShow(visible.size === 0);
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(hideOver).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hideOver]);

  return (
    <a
      href="#book"
      aria-hidden={!show || undefined}
      tabIndex={show ? undefined : -1}
      onClick={() => trackEvent("notify_cta_click", { location: `sticky_tour_${tour}` })}
      className={`btn-cta ${s.stick} ${show ? s.stickOn : ""}`}
    >
      Join the waiting list
    </a>
  );
}
