"use client";

import { useEffect, useState } from "react";
import { nextWalkFrom, type NextWalk } from "@/lib/walkDates";

/** The next walk, checked again in the visitor's browser. The page itself is
    a saved copy that only refreshes after someone visits, so overnight it
    could still say "Tomorrow" on the day, or show a walk that has gone. */
export function useNextWalk(next: NextWalk | null | undefined): NextWalk | null {
  const [current, setCurrent] = useState<NextWalk | null>(next ?? null);
  useEffect(() => {
    const check = () => setCurrent(next ? nextWalkFrom(next.upcoming) : null);
    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, [next]);
  return current;
}

/** "Next walk: Sat 16 Jan, 10:30am" with the live dot. Nothing when no walk
    is bookable or the booking app can't be read. */
export function NextWalkLine({ next }: { next?: NextWalk | null }) {
  const walk = useNextWalk(next);
  if (!walk) return null;
  return (
    <span className="mt-1 block text-[15px] font-semibold text-brand-accent">
      <span aria-hidden className="relative mr-2 inline-flex h-2 w-2 align-middle -mt-0.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-70 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent" />
      </span>
      Next walk: {walk.label}
    </span>
  );
}
