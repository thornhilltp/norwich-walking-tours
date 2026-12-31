// Works out and words the next walk. Shared by the server (lib/nextWalks.ts)
// and the browser (components/NextWalkLine.tsx), so both always agree. No
// booking-app access in here: safe in client components.

export type UpcomingWalk = { date: string; time: string; spotsLeft: number };

/** `upcoming` is the next few bookable walks, soonest first, so the browser
    can move on to the following one when a saved page is hours old. */
export type NextWalk = { label: string; spotsLeft: number; upcoming: UpcomingWalk[] };

export function londonNow(at: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(at);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

export function formatWhen(date: string, time: string, today: string) {
  const t = formatTime(time);
  if (date === today) return `Today, ${t}`;
  if (date === addDays(today, 1)) return `Tomorrow, ${t}`;
  const d = new Date(`${date}T12:00:00Z`);
  const day = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  return `${day}, ${t}`;
}

/** The first walk that hasn't started yet, or null when there are none. */
export function nextWalkFrom(walks: UpcomingWalk[], at: Date = new Date()): NextWalk | null {
  const now = londonNow(at);
  const upcoming = walks.filter((w) => w.spotsLeft > 0 && (w.date > now.date || (w.date === now.date && w.time > now.time)));
  const first = upcoming[0];
  return first ? { label: formatWhen(first.date, first.time, now.date), spotsLeft: first.spotsLeft, upcoming } : null;
}
