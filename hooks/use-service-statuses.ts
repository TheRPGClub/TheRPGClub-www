"use client";

import { useEffect, useState } from "react";
import { pollWhileVisible } from "@/lib/poll-while-visible";
import { REFRESH_FAILED_STATUSES, statusCheckValue, type Statuses } from "@/lib/service-status";

// The About page refreshes its service status once a minute (spec api#535).
export const STATUS_REFRESH_MS = 60_000;

// One failed refresh keeps what is shown (a blip mid-deploy); this many in a
// row show every service Unknown until a refresh gets through.
export const FAILED_REFRESHES_BEFORE_UNKNOWN = 2;

/**
 * The Site, API and Bot statuses, starting from the server's render and
 * re-read through the website's own route (`/api/about/status`, so the
 * browser never calls the API) every STATUS_REFRESH_MS while the tab is
 * visible; a hidden tab asks nothing.
 */
export function useServiceStatuses(initial: Statuses): Statuses {
  const [statuses, setStatuses] = useState(initial);
  useEffect(() => {
    let failures = 0;
    const refresh = async () => {
      let check = null;
      try {
        const res = await fetch("/api/about/status", { cache: "no-store" });
        check = res.ok ? statusCheckValue(await res.json()) : null;
      } catch {
        // Offline or mid-deploy: counted below.
      }
      failures = check ? 0 : failures + 1;
      if (check) setStatuses(check.statuses);
      else if (failures >= FAILED_REFRESHES_BEFORE_UNKNOWN) setStatuses(REFRESH_FAILED_STATUSES);
    };
    return pollWhileVisible(() => void refresh(), STATUS_REFRESH_MS);
  }, []);
  return statuses;
}
