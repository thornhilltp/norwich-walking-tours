"use client";

// "Meet your guides", version B, Tom's pick (2027-01-01): three windows and
// one big review. Tapping a window lights it up and shows that guide's bio
// and reviews, moved with arrows, a swipe or the arrow keys.

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import s from "./glass.module.css";

export type GlassGuide = {
  name: string;
  img: string;
  /** object-position for the window crop. */
  focal: string;
  bio: string;
  /** **Double stars** mark the phrase picked out in gold. */
  reviews: { quote: string; author: string }[];
};

const arrowKey = (e: KeyboardEvent) => ({ ArrowLeft: -1, ArrowRight: 1 })[e.key] ?? 0;

function Quote({ text }: { text: string }) {
  return (
    <blockquote>
      &ldquo;
      {text.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
      &rdquo;
    </blockquote>
  );
}

function Reviews({ guide }: { guide: GlassGuide }) {
  const row = useRef<HTMLDivElement>(null);
  const settle = useRef<number>();
  const [at, setAt] = useState(0);
  const n = guide.reviews.length;

  const go = (d: number) => {
    const next = (at + d + n) % n;
    const el = row.current;
    setAt(next);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollTo({ left: next * el.clientWidth, behavior: calm ? "instant" : "smooth" });
  };

  return (
    <>
      <div
        ref={row}
        className={s.row}
        role="group"
        aria-label={`Reviews of ${guide.name}`}
        tabIndex={0}
        onKeyDown={(e) => {
          const d = arrowKey(e);
          if (!d) return;
          e.preventDefault();
          go(d);
        }}
        onScroll={() => {
          // After a swipe, once the row has stopped moving.
          window.clearTimeout(settle.current);
          settle.current = window.setTimeout(() => {
            const el = row.current;
            if (el?.clientWidth) setAt(Math.round(el.scrollLeft / el.clientWidth));
          }, 90);
        }}
      >
        {guide.reviews.map((r) => (
          <figure key={r.author} className={s.review}>
            <Quote text={r.quote} />
            <figcaption>{r.author}</figcaption>
          </figure>
        ))}
      </div>
      {n > 1 && (
        <div className={s.controls}>
          <button type="button" className={s.arrow} onClick={() => go(-1)} aria-label={`Previous review of ${guide.name}`}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className={s.dots} aria-hidden="true">
            {guide.reviews.map((r, i) => (
              <span key={r.author} className={`${s.dot} ${i === at ? s.dotOn : ""}`} />
            ))}
          </span>
          <button type="button" className={s.arrow} onClick={() => go(1)} aria-label={`Next review of ${guide.name}`}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

export function GlassGuides({ guides }: { guides: GlassGuide[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <div className={s.tabs} role="tablist" aria-label="Guides">
        {guides.map((g, i) => (
          <button
            key={g.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`guide-tab-${i}`}
            aria-controls={`guide-panel-${i}`}
            aria-selected={i === on}
            tabIndex={i === on ? 0 : -1}
            className={s.tab}
            onClick={() => setOn(i)}
            onKeyDown={(e) => {
              const d = arrowKey(e);
              if (!d) return;
              e.preventDefault();
              const next = (i + d + guides.length) % guides.length;
              setOn(next);
              tabs.current[next]?.focus();
            }}
          >
            <span className={s.pane}>
              <Image src={g.img} alt="" width={420} height={525} sizes="(max-width: 820px) 30vw, 182px" className={s.face} style={{ objectPosition: g.focal }} />
            </span>
            <span className={`${s.tabName} ${s.fancy}`}>{g.name}</span>
          </button>
        ))}
      </div>
      <div className={s.panels}>
        {guides.map((g, i) => (
          <div key={g.name} role="tabpanel" id={`guide-panel-${i}`} aria-labelledby={`guide-tab-${i}`} className={`${s.panel} ${i === on ? s.panelOn : ""}`}>
            <p className={s.bio}>{g.bio}</p>
            <Reviews guide={g} />
          </div>
        ))}
      </div>
    </>
  );
}
