import { unstable_cache } from "next/cache";
import { apiFetchAs } from "@/lib/api";
import { deriveStatuses, type StatusCheck, type StatusProbe } from "@/lib/service-status";

// How long each probe gets to answer before it counts as no answer, so the
// page waits at most about this long.
const TIMEOUT_MS = 3000;

// One check serves every reader for this long: the page render and the
// public status route share it, so any number of hits make at most one
// probe pair per window.
export const STATUS_CACHE_SECONDS = 15;

// unstable_cache serves a stale entry once while it refreshes in the
// background; one older than two windows (the first read after a quiet
// spell) is too old to show, so that reader waits for a fresh check.
const MAX_AGE_MS = 2 * STATUS_CACHE_SECONDS * 1000;

const probeInit = (): RequestInit => ({ cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });

// The ms the API's /up (Rails' own health check, no database) took, or null
// when it didn't answer within TIMEOUT_MS or answered with an error.
async function upMs(): Promise<number | null> {
  const start = performance.now();
  try {
    const res = await apiFetchAs(undefined, "/up", probeInit());
    return res.ok ? performance.now() - start : null;
  } catch {
    return null;
  }
}

const timeOrNull = (value: unknown) => (typeof value === "string" ? value : null);

// The bot's check-in (GET /api/v1/service_status, spec api#535): public,
// read from the API machine's own SQLite, so it never wakes Neon. Null when
// it can't be read (an API without the endpoint answers 404).
async function botCheckIn(): Promise<StatusProbe["bot"]> {
  try {
    const res = await apiFetchAs(undefined, "/api/v1/service_status", probeInit());
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: { bot?: { last_seen_at?: unknown; busy_until?: unknown } } };
    const bot = body.data?.bot;
    const seen = bot?.last_seen_at;
    if (seen !== null && typeof seen !== "string") return null;
    return { lastSeenAt: seen, busyUntil: timeOrNull(bot?.busy_until) };
  } catch {
    return null;
  }
}

// Both probes at once, sending no session (both reads are public). The bot's
// answer counts only when /up answered too.
async function checkStatuses(): Promise<StatusCheck> {
  const [apiMs, bot] = await Promise.all([upMs(), botCheckIn()]);
  const now = Date.now();
  return {
    statuses: deriveStatuses({ apiMs, bot: apiMs === null ? null : bot }, now),
    checkedAt: new Date(now).toISOString(),
  };
}

const cachedCheck = unstable_cache(checkStatuses, ["about-service-status"], { revalidate: STATUS_CACHE_SECONDS });

// A fresh check already under way on this server, shared by its readers.
let freshCheck: Promise<StatusCheck> | null = null;

// The Site, API and Bot statuses, at most MAX_AGE_MS old.
export async function fetchStatusCheck(): Promise<StatusCheck> {
  const cached = await cachedCheck().catch(() => null);
  if (cached && Date.now() - Date.parse(cached.checkedAt) <= MAX_AGE_MS) return cached;
  freshCheck ??= checkStatuses().finally(() => {
    freshCheck = null;
  });
  return freshCheck;
}
