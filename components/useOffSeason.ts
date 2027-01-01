"use client";

import { useEffect, useState } from "react";

// Themed walks are seasonal (Tom 2027-01-01). A tour page with no dates in
// the booking app marks itself with data-off-season, and the menu button and
// phone bar (which live in the layout) then ask for an email, not a booking.
export const OFF_SEASON_CTA = "Tell me when it's back";

export function useOffSeason(pathname: string | null) {
  const [off, setOff] = useState(false);
  useEffect(() => {
    setOff(document.querySelector("[data-off-season]") !== null);
  }, [pathname]);
  return off;
}
