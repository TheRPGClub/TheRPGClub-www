import { apiFetchAs } from "@/lib/api";
import { deriveStatuses, type StatusProbe, type Statuses } from "@/lib/service-status";

// How long the API gets to answer /up before it reads as Offline.
const TIMEOUT_MS = 3000;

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

// The bot's last check-in (GET /api/v1/service_status, spec api#535): public,
// read from the API machine's own SQLite, so it never wakes Neon. Null when
// it can't be read (an API without the endpoint answers 404).
async function botCheckIn(): Promise<StatusProbe["bot"]> {
  try {
    const res = await apiFetchAs(undefined, "/api/v1/service_status", probeInit());
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: { bot?: { last_seen_at?: unknown } } };
    const seen = body.data?.bot?.last_seen_at;
    if (seen === null) return { lastSeenAt: null };
    return typeof seen === "string" ? { lastSeenAt: seen } : null;
  } catch {
    return null;
  }
}

// The Site, API and Bot statuses as of now. Sends no session: both reads are
// public. The bot is read only once the API has answered.
export async function fetchStatuses(): Promise<Statuses> {
  const apiMs = await upMs();
  const bot = apiMs === null ? null : await botCheckIn();
  return deriveStatuses({ apiMs, bot }, Date.now());
}
