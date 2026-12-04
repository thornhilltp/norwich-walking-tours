// A tour's run of dates in words, from its scheduled walks (live from the
// booking app, or the published dates when the booking app can't be read).
// Tom 2026-10-22: Dark History dates are being added after 6 Nov, so the
// page's date wording, FAQs, search description and Google event listings
// follow the booking app instead of being typed in.

export type RunWalk = { date: string; time: string; spotsLeft: number };

export type RunInfo = {
  /** No walks left. */
  empty: boolean;
  /** "Most evenings" when at least 70% of the nights in the run have a walk.
      Tom 2026-10-25: the November run (9 walks in 22 nights) is "Selected evenings". */
  pattern: "Most evenings" | "Selected evenings";
  /** The usual start time, e.g. "6pm". */
  timeLabel: string;
  /** Last walk, e.g. "6 Nov" and "6 November". */
  untilShort: string;
  untilLong: string;
};

export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

const day = (iso: string, month: "short" | "long") =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month, timeZone: "UTC" });

export function describeRun(walks: RunWalk[]): RunInfo {
  if (walks.length === 0) {
    return { empty: true, pattern: "Selected evenings", timeLabel: "", untilShort: "", untilLong: "" };
  }
  const dates = Array.from(new Set(walks.map((w) => w.date))).sort();
  const first = dates[0];
  const last = dates[dates.length - 1];
  const spanDays = Math.round((Date.parse(`${last}T12:00:00Z`) - Date.parse(`${first}T12:00:00Z`)) / 86400000) + 1;
  const pattern = dates.length >= 2 && dates.length / spanDays >= 0.7 ? "Most evenings" : "Selected evenings";
  // The most common start time.
  const counts = new Map<string, number>();
  for (const w of walks) counts.set(w.time, (counts.get(w.time) ?? 0) + 1);
  const time = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0][0];
  return { empty: false, pattern, timeLabel: formatTime(time), untilShort: day(last, "short"), untilLong: day(last, "long") };
}

const dayFmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });

const andList = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** A short run of dated walks in words (Tom 2026-12-04: the Christmas page
    said "Thu & Fri 6pm, Sat & Sun 2pm, 26 Nov to 20 Dec" while the booking
    app had no Sundays and nothing after 19 Dec, so it now reads the real
    walks). Walks must be sorted by date and time. */
export function describeDates(walks: RunWalk[]) {
  // Which weekdays run at which time: "Thu & Fri 6pm, Sat 2pm".
  const byTime = new Map<string, number[]>();
  for (const w of walks) {
    const dow = new Date(`${w.date}T12:00:00Z`).getUTCDay();
    const days = byTime.get(w.time) ?? [];
    if (!days.includes(dow)) days.push(dow);
    byTime.set(w.time, days);
  }
  const monFirst = (d: number) => (d + 6) % 7;
  const short = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const slots = Array.from(byTime.entries())
    .map(([time, days]) => {
      const sorted = days.sort((a, b) => monFirst(a) - monFirst(b));
      return { first: monFirst(sorted[0]), label: `${sorted.map((d) => short[d]).join(" & ")} ${formatTime(time)}` };
    })
    .sort((a, b) => a.first - b.first)
    .map((s) => s.label)
    .join(", ");

  // "Sat 5, Thu 10, Fri 11 and Sat 12 Dec" (month after each month's last date).
  const dates = Array.from(new Set(walks.map((w) => w.date)));
  const parts = dates.map((iso, i) => {
    const month = dayFmt(iso, { month: "short" });
    const nextMonth = dates[i + 1] ? dayFmt(dates[i + 1], { month: "short" }) : null;
    return `${dayFmt(iso, { weekday: "short" })} ${dayFmt(iso, { day: "numeric" })}${nextMonth === month ? "" : ` ${month}`}`;
  });

  // "Saturday 5 December at 2pm, Thursday 10 December at 6pm and ..."
  const long = andList(walks.map((w) => `${dayFmt(w.date, { weekday: "long", day: "numeric", month: "long" })} at ${formatTime(w.time)}`));

  return { slots, dateList: andList(parts), long };
}

/** Today's date in Norwich (YYYY-MM-DD). */
export function londonToday() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
