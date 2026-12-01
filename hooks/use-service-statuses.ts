"use client";

import { useEffect, useState } from "react";
import { pollWhileVisible } from "@/lib/poll-while-visible";
import { statusesValue, type Statuses } from "@/lib/service-status";

// The About page refreshes its service status once a minute (spec api#535).
export const STATUS_REFRESH_MS = 60_000;

/**
 * The Site, API and Bot statuses, starting from the server's render and
 * re-read through the website's own route (`/api/about/status`, so the
 * browser never calls the API) every STATUS_REFRESH_MS while the tab is
 * visible; a hidden tab asks nothing. A failed read keeps what is shown.
 */
export function useServiceStatuses(initial: Statuses): Statuses {
  const [statuses, setStatuses] = useState(initial);
  useEffect(() => {
    const refresh = async () => {
      try {
        const res = await fetch("/api/about/status", { cache: "no-store" });
        const next = res.ok ? statusesValue(await res.json()) : null;
        if (next) setStatuses(next);
      } catch {
        // Offline or mid-deploy: the next tick tries again.
      }
    };
    return pollWhileVisible(() => void refresh(), STATUS_REFRESH_MS);
  }, []);
  return statuses;
}
