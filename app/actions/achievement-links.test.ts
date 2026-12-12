import { beforeEach, describe, expect, it, vi } from "vitest";

// The API as the achievement-link actions see it: every call recorded, one answer.
const calls: { path: string; method?: string; body: unknown; cache?: string }[] = [];
let answer: [number, unknown] = [200, { data: { id: 42 } }];
vi.mock("@/lib/api", () => ({
  apiFetch: async (path: string, init?: RequestInit) => {
    calls.push({
      path,
      method: init?.method,
      body: init?.body ? JSON.parse(String(init.body)) : null,
      cache: init?.cache,
    });
    return new Response(JSON.stringify(answer[1]), { status: answer[0] });
  },
}));
const revalidated: string[] = [];
vi.mock("next/cache", () => ({ revalidatePath: (p: string) => revalidated.push(p) }));

const {
  linkAchievementSetGameAction,
  linkAchievementSetToGameAction,
  searchUnlinkedAchievementSetsAction,
  unlinkAchievementSetAction,
  unlinkAchievementSetGameAction,
} = await import("@/app/actions/achievement-links");

const SET_PAGE = "/members/111/achievements/42";

beforeEach(() => {
  calls.length = 0;
  revalidated.length = 0;
  answer = [200, { data: { id: 42 } }];
});

describe("linkAchievementSetGameAction", () => {
  it("PATCHes the set with the picked game and revalidates the set page", async () => {
    const result = await linkAchievementSetGameAction(42, 7, SET_PAGE);
    expect(result).toEqual({ ok: true });
    expect(calls[0]).toMatchObject({
      path: "/api/v1/achievement_sets/42",
      method: "PATCH",
      body: { data: { game_id: 7 } },
      cache: "no-store",
    });
    expect(revalidated).toEqual([SET_PAGE]);
  });

  it("returns the mapped words for an unknown game (422), without revalidating", async () => {
    answer = [422, { error: "unprocessable", message: "Game must exist" }];
    const result = await linkAchievementSetGameAction(42, 999, SET_PAGE);
    expect(result).toEqual({ ok: false, error: "That GameDB game no longer exists." });
    expect(revalidated).toEqual([]);
  });

  it("returns the mapped words for a non-admin (403)", async () => {
    answer = [403, { error: "forbidden", message: "Forbidden" }];
    const result = await linkAchievementSetGameAction(42, 7, SET_PAGE);
    expect(result).toEqual({
      ok: false,
      error: "Only Admins and Superadmins can link an Achievement Set to a GameDB game.",
    });
    expect(revalidated).toEqual([]);
  });
});

describe("unlinkAchievementSetGameAction", () => {
  it("PATCHes game_id null and revalidates the set page", async () => {
    const result = await unlinkAchievementSetGameAction(42, SET_PAGE);
    expect(result).toEqual({ ok: true });
    expect(calls[0]).toMatchObject({
      path: "/api/v1/achievement_sets/42",
      method: "PATCH",
      body: { data: { game_id: null } },
      cache: "no-store",
    });
    expect(revalidated).toEqual([SET_PAGE]);
  });

  it("returns the mapped words for a non-admin (403)", async () => {
    answer = [403, { error: "forbidden", message: "Forbidden" }];
    const result = await unlinkAchievementSetGameAction(42, SET_PAGE);
    expect(result).toEqual({
      ok: false,
      error: "Only Admins and Superadmins can unlink an Achievement Set from its GameDB game.",
    });
    expect(revalidated).toEqual([]);
  });
});

describe("linkAchievementSetToGameAction", () => {
  it("PATCHes the set with the game and revalidates the game edit page", async () => {
    const result = await linkAchievementSetToGameAction(42, 7);
    expect(result).toEqual({ ok: true });
    expect(calls[0]).toMatchObject({
      path: "/api/v1/achievement_sets/42",
      method: "PATCH",
      body: { data: { game_id: 7 } },
      cache: "no-store",
    });
    expect(revalidated).toEqual(["/games/7/edit"]);
  });

  it("asks for a game to link, without a call, when an id is invalid", async () => {
    const result = await linkAchievementSetToGameAction(42, 0);
    expect(result).toEqual({ ok: false, error: "Pick a GameDB game to link." });
    expect(calls).toEqual([]);
    expect(revalidated).toEqual([]);
  });
});

describe("unlinkAchievementSetAction", () => {
  it("PATCHes game_id null and revalidates the game edit page", async () => {
    const result = await unlinkAchievementSetAction(42, 7);
    expect(result).toEqual({ ok: true });
    expect(calls[0]).toMatchObject({
      path: "/api/v1/achievement_sets/42",
      method: "PATCH",
      body: { data: { game_id: null } },
      cache: "no-store",
    });
    expect(revalidated).toEqual(["/games/7/edit"]);
  });

  it("returns the mapped words for a non-admin (403), without revalidating", async () => {
    answer = [403, { error: "forbidden", message: "Forbidden" }];
    const result = await unlinkAchievementSetAction(42, 7);
    expect(result).toEqual({
      ok: false,
      error: "Only Admins and Superadmins can unlink an Achievement Set from its GameDB game.",
    });
    expect(revalidated).toEqual([]);
  });
});

describe("searchUnlinkedAchievementSetsAction", () => {
  const found = {
    id: 9,
    provider: "steam",
    external_id: "111",
    title: "Fish & Chips",
    platform_label: "Windows",
    icon_url: null,
    game_id: null,
    achievements_count: 3,
    points_total: 9,
  };

  it("searches the search endpoint with the title encoded and returns its sets", async () => {
    answer = [200, { data: [found] }];
    const result = await searchUnlinkedAchievementSetsAction("Fish & Chips");
    expect(result).toEqual({ ok: true, data: [found] });
    expect(calls[0]).toMatchObject({
      path: "/api/v1/achievement_sets/search?q=Fish%20%26%20Chips",
      cache: "no-store",
    });
  });

  it("answers empty for a blank title, without a call", async () => {
    const result = await searchUnlinkedAchievementSetsAction("   ");
    expect(result).toEqual({ ok: true, data: [] });
    expect(calls).toEqual([]);
  });

  it("returns the mapped words for a lapsed session (401)", async () => {
    answer = [401, { error: "unauthorized", message: "Sign in" }];
    const result = await searchUnlinkedAchievementSetsAction("Fish");
    expect(result).toEqual({ ok: false, error: "Your session has ended. Sign in again." });
    expect(revalidated).toEqual([]);
  });
});
