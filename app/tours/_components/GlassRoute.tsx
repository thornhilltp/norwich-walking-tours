"use client";

// The dashed gold walking route behind "What's on the walk?": one line that
// wanders from window to window. It is drawn from where the windows actually
// land, so it follows any screen size. Decorative: without JavaScript the
// stories are all still there, just without the line.

import { useEffect, useRef, type ReactNode } from "react";
import s from "./glass.module.css";

type Pt = [number, number];

/** A smooth curve through every point (Catmull-Rom turned into beziers). */
function smooth(pts: Pt[]) {
  let d = `M${pts[0]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] ?? pts[i];
    const b = pts[i];
    const c = pts[i + 1];
    const e = pts[i + 2] ?? c;
    d +=
      "C" +
      [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]]
        .map((v) => v.toFixed(1))
        .join(" ");
  }
  return d;
}

export function GlassRoute({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const draw = () => {
      const o = el.getBoundingClientRect();
      const phone = window.innerWidth <= 820;
      const rect = (e: Element) => {
        const b = e.getBoundingClientRect();
        return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top, x: (b.left + b.right) / 2 - o.left };
      };
      const stops = Array.from(el.querySelectorAll("[data-stop]")).map((e, i) => ({
        w: rect(e.querySelector("[data-window]")!),
        t: rect(e.querySelector("[data-text]")!),
        d: i % 2 ? -1 : 1, // which side the text is on
      }));
      if (!stops.length) return;
      const first = stops[0].w;
      const pts: Pt[] = [[o.width / 2, -34], [first.x + (phone ? 70 : 110), -14], [first.x, first.t + 50]];
      stops.forEach((a, i) => {
        const n = stops[i + 1];
        if (!n) return;
        const edge = a.d > 0 ? a.w.r : a.w.l;
        if (phone) {
          const h = a.w.b - a.w.t;
          pts.push(
            [edge - 20 * a.d, a.w.t + h * 0.34],
            [edge + 74 * a.d, a.w.t + h * 0.42],
            [edge + 52 * a.d, a.w.t + h * 0.62],
            [edge + 92 * a.d, a.w.t + h * 0.82],
            [edge + 40 * a.d, a.t.t + 30],
            [o.width / 2 - 95 * a.d, a.t.b - 16],
            [o.width / 2 - 62 * a.d, a.t.b + 30],
            [n.w.x - 26 * a.d, a.t.b + 40],
            [n.w.x, n.w.t + 40],
          );
        } else {
          const y = Math.max(a.t.b + 54, a.w.b - 130);
          pts.push(
            [edge - 30 * a.d, y + 10],
            [edge + 90 * a.d, y + 34],
            [a.t.x, y + 2],
            [n.w.x + 70 * a.d, y + 40],
            [n.w.x + 50 * a.d, a.w.b + 10],
            [n.w.x, n.w.t + 50],
          );
        }
      });
      path.current?.setAttribute("d", smooth(pts));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    document.fonts?.ready.then(draw);
    return () => ro.disconnect();
  }, []);

  // No hover on a touch screen, so each window lights up while it's in the
  // middle of the screen. The CSS only uses this where there's no mouse.
  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.toggleAttribute("data-lit", e.isIntersecting)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    el.querySelectorAll("[data-window]").forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={s.route}>
      <svg className={s.trail} aria-hidden="true">
        <path ref={path} fill="none" stroke="#f4c02c" strokeOpacity={0.75} strokeWidth={3} strokeDasharray="8 9" strokeLinecap="round" />
      </svg>
      {children}
    </div>
  );
}
