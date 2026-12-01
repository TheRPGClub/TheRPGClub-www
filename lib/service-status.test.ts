import { describe, expect, it } from "vitest";

import { REFRESH_FAILED_STATUSES, deriveStatuses, statusCheckValue } from "./service-status";

const NOW = Date.parse("2026-12-01T20:40:00Z");
const secondsAgo = (s: number) => new Date(NOW - s * 1000).toISOString();
// The Bot as seen `agoS` seconds ago, busy for `busyForS` more seconds (null: no jobs claimed).
const busyBot = (agoS: number, busyForS: number | null) =>
  deriveStatuses(
    { apiMs: 40, bot: { lastSeenAt: secondsAgo(agoS), busyUntil: busyForS === null ? null : secondsAgo(-busyForS) } },
    NOW,
  ).bot;

describe("deriveStatuses", () => {
  it("always shows the Site Online: it is serving this page", () => {
    expect(deriveStatuses({ apiMs: null, bot: null }, NOW).www).toEqual({
      state: "online",
      detail: "Serving this page right now",
    });
  });

  it("shows the API Online with how long /up took, Offline when it didn't answer", () => {
    expect(deriveStatuses({ apiMs: 40, bot: null }, NOW).api).toEqual({ state: "online", detail: "Answered in 40 ms" });
    expect(deriveStatuses({ apiMs: null, bot: null }, NOW).api).toEqual({
      state: "offline",
      detail: "Didn't answer its health check",
    });
  });

  it("shows the Bot Online up to 60s since it last checked in, Offline from 61s", () => {
    expect(deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(12) } }, NOW).bot).toEqual({
      state: "online",
      detail: "Last checked 12s ago",
    });
    expect(deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(60) } }, NOW).bot.state).toBe("online");
    expect(deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(61) } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Last checked 1 min ago",
    });
    expect(deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(4 * 60 + 10) } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Last checked 4 min ago",
    });
  });

  it("says how long ago in hours and days once it has been that long", () => {
    const bot = (s: number) => deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(s) } }, NOW).bot.detail;
    expect(bot(3 * 3600 + 100)).toBe("Last checked 3 h ago");
    expect(bot(2 * 86400 + 100)).toBe("Last checked 2 days ago");
    expect(bot(86400 + 100)).toBe("Last checked 1 day ago");
  });

  it("reads a check-in a little in the future (clock skew) as just now", () => {
    expect(deriveStatuses({ apiMs: 40, bot: { busyUntil: null, lastSeenAt: secondsAgo(-3) } }, NOW).bot).toEqual({
      state: "online",
      detail: "Last checked 0s ago",
    });
  });

  it("shows the Bot Offline when it hasn't checked in since the API started", () => {
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: null, busyUntil: null } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Not checked since the API last started",
    });
  });

  it("keeps the Bot Online past 60s while it is working through claimed jobs", () => {
    expect(busyBot(3 * 60 + 5, 20 * 60)).toEqual({ state: "online", detail: "Working on jobs, last checked 3 min ago" });
    expect(busyBot(12, 20 * 60)).toEqual({ state: "online", detail: "Last checked 12s ago" });
  });

  it("shows the Bot Offline past 60s once its jobs' time is up, or with none claimed", () => {
    expect(busyBot(31 * 60, -60)).toEqual({ state: "offline", detail: "Last checked 31 min ago" });
    expect(busyBot(31 * 60, 0)).toEqual({ state: "offline", detail: "Last checked 31 min ago" });
    expect(busyBot(2 * 60, null)).toEqual({ state: "offline", detail: "Last checked 2 min ago" });
  });

  it("shows the Bot Unknown while the API is down, whatever it last said", () => {
    expect(deriveStatuses({ apiMs: null, bot: { busyUntil: null, lastSeenAt: secondsAgo(5) } }, NOW).bot).toEqual({
      state: "unknown",
      detail: "Can't tell while the API is down",
    });
    expect(deriveStatuses({ apiMs: null, bot: null }, NOW).bot.state).toBe("unknown");
  });

  it("shows the Bot Unknown when the API is up but its status can't be read", () => {
    expect(deriveStatuses({ apiMs: 40, bot: null }, NOW).bot).toEqual({
      state: "unknown",
      detail: "Couldn't read when it last checked",
    });
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: "not a time", busyUntil: null } }, NOW).bot.state).toBe("unknown");
  });
});

describe("statusCheckValue", () => {
  it("keeps a well-formed answer from the website's status route", () => {
    const check = {
      statuses: deriveStatuses({ apiMs: 40, bot: { lastSeenAt: null, busyUntil: null } }, NOW),
      checkedAt: new Date(NOW).toISOString(),
    };
    expect(statusCheckValue(JSON.parse(JSON.stringify(check)))).toEqual(check);
  });

  it("is null for anything else", () => {
    const statuses = deriveStatuses({ apiMs: 40, bot: null }, NOW);
    expect(statusCheckValue(null)).toBeNull();
    expect(statusCheckValue({ error: "unavailable" })).toBeNull();
    expect(statusCheckValue(statuses)).toBeNull();
    expect(statusCheckValue({ statuses, checkedAt: 5 })).toBeNull();
    expect(
      statusCheckValue({
        statuses: { ...statuses, api: { state: "sideways", detail: "x" } },
        checkedAt: new Date(NOW).toISOString(),
      }),
    ).toBeNull();
  });
});

describe("REFRESH_FAILED_STATUSES", () => {
  it("shows every service Unknown, the Site as unreachable", () => {
    expect(REFRESH_FAILED_STATUSES).toEqual({
      www: { state: "unknown", detail: "Couldn't reach the site" },
      api: { state: "unknown", detail: "Couldn't refresh the status" },
      bot: { state: "unknown", detail: "Couldn't refresh the status" },
    });
  });
});
