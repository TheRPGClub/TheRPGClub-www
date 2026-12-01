import { describe, expect, it } from "vitest";

import { deriveStatuses, statusesValue } from "./service-status";

const NOW = Date.parse("2026-12-01T20:40:00Z");
const secondsAgo = (s: number) => new Date(NOW - s * 1000).toISOString();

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
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(12) } }, NOW).bot).toEqual({
      state: "online",
      detail: "Last checked 12s ago",
    });
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(60) } }, NOW).bot.state).toBe("online");
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(61) } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Last checked 1 min ago",
    });
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(4 * 60 + 10) } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Last checked 4 min ago",
    });
  });

  it("says how long ago in hours and days once it has been that long", () => {
    const bot = (s: number) => deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(s) } }, NOW).bot.detail;
    expect(bot(3 * 3600 + 100)).toBe("Last checked 3 h ago");
    expect(bot(2 * 86400 + 100)).toBe("Last checked 2 days ago");
    expect(bot(86400 + 100)).toBe("Last checked 1 day ago");
  });

  it("reads a check-in a little in the future (clock skew) as just now", () => {
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: secondsAgo(-3) } }, NOW).bot).toEqual({
      state: "online",
      detail: "Last checked 0s ago",
    });
  });

  it("shows the Bot Offline when it has never checked in", () => {
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: null } }, NOW).bot).toEqual({
      state: "offline",
      detail: "Not checked yet",
    });
  });

  it("shows the Bot Unknown while the API is down, whatever it last said", () => {
    expect(deriveStatuses({ apiMs: null, bot: { lastSeenAt: secondsAgo(5) } }, NOW).bot).toEqual({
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
    expect(deriveStatuses({ apiMs: 40, bot: { lastSeenAt: "not a time" } }, NOW).bot.state).toBe("unknown");
  });
});

describe("statusesValue", () => {
  it("keeps a well-formed answer from the website's status route", () => {
    const statuses = deriveStatuses({ apiMs: 40, bot: { lastSeenAt: null } }, NOW);
    expect(statusesValue(JSON.parse(JSON.stringify(statuses)))).toEqual(statuses);
  });

  it("is null for anything else", () => {
    expect(statusesValue(null)).toBeNull();
    expect(statusesValue({ error: "unavailable" })).toBeNull();
    expect(
      statusesValue({
        www: { state: "online", detail: "x" },
        api: { state: "sideways", detail: "x" },
        bot: { state: "online", detail: "x" },
      }),
    ).toBeNull();
  });
});
