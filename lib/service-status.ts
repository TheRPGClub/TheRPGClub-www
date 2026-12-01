// About's service status (spec api#535): the Site, the API and the Bot,
// each Online, Offline or Unknown with one line of detail, for the chip after
// each band's title. Pure, so the server's first render and the page's
// minute-by-minute refresh derive it the same way.

export type ServiceState = "online" | "offline" | "unknown";
export interface ServiceStatus {
  state: ServiceState;
  detail: string;
}
export type ServiceKey = "www" | "api" | "bot";
export type Statuses = Record<ServiceKey, ServiceStatus>;

// What the website saw: how many ms the API's /up took (null when it didn't
// answer within the timeout), and the bot's last check-in from GET
// /api/v1/service_status (null when that couldn't be read, `lastSeenAt` null
// while the bot has never checked in).
export interface StatusProbe {
  apiMs: number | null;
  bot: { lastSeenAt: string | null } | null;
}

// The bot polls the API every ~10s; past this it reads as Offline.
export const BOT_ONLINE_WITHIN_MS = 60_000;

export const SERVICE_WORDS: Record<ServiceState, string> = {
  online: "Online",
  offline: "Offline",
  unknown: "Unknown",
};

const STATES = new Set<string>(Object.keys(SERVICE_WORDS));

// "12s ago", "4 min ago", "3 h ago", "2 days ago"; a time just ahead of now
// (clock skew) is "0s ago".
function ago(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  return `${d} ${d === 1 ? "day" : "days"} ago`;
}

function botStatus(probe: StatusProbe, now: number): ServiceStatus {
  if (probe.apiMs === null) return { state: "unknown", detail: "Can't tell while the API is down" };
  if (probe.bot === null) return { state: "unknown", detail: "Couldn't read when it last checked" };
  if (probe.bot.lastSeenAt === null) return { state: "offline", detail: "Not checked yet" };
  const seen = Date.parse(probe.bot.lastSeenAt);
  if (Number.isNaN(seen)) return { state: "unknown", detail: "Couldn't read when it last checked" };
  const gap = now - seen;
  return { state: gap <= BOT_ONLINE_WITHIN_MS ? "online" : "offline", detail: `Last checked ${ago(gap)}` };
}

export function deriveStatuses(probe: StatusProbe, now: number): Statuses {
  return {
    www: { state: "online", detail: "Serving this page right now" },
    api:
      probe.apiMs === null
        ? { state: "offline", detail: "Didn't answer its health check" }
        : { state: "online", detail: `Answered in ${Math.round(probe.apiMs)} ms` },
    bot: botStatus(probe, now),
  };
}

function statusValue(value: unknown): ServiceStatus | null {
  if (typeof value !== "object" || value === null) return null;
  const { state, detail } = value as Record<string, unknown>;
  return typeof state === "string" && STATES.has(state) && typeof detail === "string"
    ? { state: state as ServiceState, detail }
    : null;
}

// The website's status route's answer as Statuses, or null when it is
// anything else (the page then keeps what it shows).
export function statusesValue(value: unknown): Statuses | null {
  if (typeof value !== "object" || value === null) return null;
  const body = value as Record<string, unknown>;
  const www = statusValue(body.www);
  const api = statusValue(body.api);
  const bot = statusValue(body.bot);
  return www && api && bot ? { www, api, bot } : null;
}
