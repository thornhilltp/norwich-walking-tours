// Next bookable walk per tour, read from the booking app's Supabase tables
// (same project, same public read access the booking widget itself uses:
// `tours` rows are scheduled walks; products identify which tour). Server
// side only. Returns null for a tour when nothing is bookable or the env
// vars are missing, so cards simply hide the line.

import { getSupabaseClient } from "@/lib/supabase";
import { londonNow, nextWalkFrom, type NextWalk } from "@/lib/walkDates";

// The free tour's product id in the booking app (rows with no product are
// free tour walks too).
const FREE_PRODUCT_ID = "00000000-0000-4000-8000-000000000001";

/** Dark History's run, read from the booking app: `last` is the last
    scheduled walk from today on (ISO date), null when none are left.
    `known` is false when the booking app couldn't be read, so callers can
    fall back to the published end date instead of hiding the tour. */
export type DarkRun = { known: boolean; last: string | null };

export type Walks = { free: NextWalk | null; dark: NextWalk | null; xmas: NextWalk | null; darkRun: DarkRun };

// A Very Norwich Christmas, its product slug in the booking app.
const XMAS_SLUG = "a-very-norwich-christmas";

type Row = { date: string; time: string; total_slots: number; booked_slots: number; product_id: string | null };

// Enough for a page saved days ago to still find the walk after next.
const KEEP = 12;

function toNextWalk(rows: Row[]): NextWalk | null {
  return nextWalkFrom(
    rows
      .filter((r) => r.booked_slots < r.total_slots)
      .slice(0, KEEP)
      .map((r) => ({ date: r.date, time: r.time.slice(0, 5), spotsLeft: r.total_slots - r.booked_slots })),
  );
}

/** Every walk still to come for one tour (booking-app product slug), for
    its page's dates wording and Google event listings. `known` is false
    when the booking app can't be read, so the page can fall back to its
    published dates. */
export async function getTourWalks(bookingSlug: string): Promise<{ known: boolean; walks: { date: string; time: string; spotsLeft: number }[] }> {
  const unknown = { known: false, walks: [] };
  const sb = getSupabaseClient();
  if (!sb) return unknown;
  try {
    const now = londonNow();
    const { data: product } = await sb.rpc("get_product_by_slug", { p_slug: bookingSlug }).maybeSingle();
    const id = (product as { id?: string } | null)?.id;
    if (!id) return unknown;
    const { data, error } = await sb
      .from("tours")
      .select("date, time, total_slots, booked_slots")
      .eq("product_id", id)
      .gte("date", now.date)
      .eq("active", true)
      .eq("unlisted", false)
      .order("date")
      .order("time")
      .limit(200);
    if (error) return unknown;
    const rows = (data ?? []) as Pick<Row, "date" | "time" | "total_slots" | "booked_slots">[];
    return {
      known: true,
      walks: rows
        .filter((r) => r.date > now.date || r.time.slice(0, 5) > now.time)
        .map((r) => ({ date: r.date, time: r.time.slice(0, 5), spotsLeft: Math.max(0, r.total_slots - r.booked_slots) })),
    };
  } catch {
    return unknown;
  }
}

export async function getNextWalks(darkSlug?: string): Promise<Walks> {
  const empty: Walks = { free: null, dark: null, xmas: null, darkRun: { known: false, last: null } };
  const sb = getSupabaseClient();
  if (!sb) return empty;
  try {
    const now = londonNow();
    let darkId: string | null = null;
    if (darkSlug) {
      const { data } = await sb.rpc("get_product_by_slug", { p_slug: darkSlug }).maybeSingle();
      darkId = (data as { id?: string } | null)?.id ?? null;
    }
    const { data } = await sb
      .from("tours")
      .select("date, time, total_slots, booked_slots, product_id")
      .gte("date", now.date)
      .eq("active", true)
      .eq("unlisted", false)
      .order("date")
      .order("time")
      .limit(60);
    const rows = ((data ?? []) as Row[]).filter(
      (r) => r.booked_slots < r.total_slots && (r.date > now.date || r.time.slice(0, 5) > now.time),
    );
    // Dark History's last scheduled date (Tom 2026-10-22: dates get added
    // after 6 Nov). Its own query, so a long run of free tours can't push
    // Dark History dates past the 60-row window above.
    let darkRun: DarkRun = { known: false, last: null };
    if (darkId) {
      const { data: lastRow, error } = await sb
        .from("tours")
        .select("date")
        .eq("product_id", darkId)
        .gte("date", now.date)
        .eq("active", true)
        .eq("unlisted", false)
        .order("date", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (!error) darkRun = { known: true, last: (lastRow as { date?: string } | null)?.date ?? null };
    }
    // Christmas walk (Tom 2026-11-28: show its next date like Dark History).
    // Its own query, so free tours can't push it out of the 60-row window.
    let xmasRows: Row[] = [];
    {
      const { data: prod } = await sb.rpc("get_product_by_slug", { p_slug: XMAS_SLUG }).maybeSingle();
      const xmasId = (prod as { id?: string } | null)?.id ?? null;
      if (xmasId) {
        const { data: xr } = await sb
          .from("tours")
          .select("date, time, total_slots, booked_slots, product_id")
          .eq("product_id", xmasId)
          .gte("date", now.date)
          .eq("active", true)
          .eq("unlisted", false)
          .order("date")
          .order("time")
          .limit(20);
        xmasRows = (xr ?? []) as Row[];
      }
    }
    return {
      free: toNextWalk(rows.filter((r) => r.product_id === null || r.product_id === FREE_PRODUCT_ID)),
      dark: darkId ? toNextWalk(rows.filter((r) => r.product_id === darkId)) : null,
      xmas: toNextWalk(xmasRows),
      darkRun,
    };
  } catch {
    return empty;
  }
}
