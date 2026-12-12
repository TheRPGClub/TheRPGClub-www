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

const { linkAchievementSetGameAction, unlinkAchievementSetGameAction } = await import(
  "@/app/actions/achievement-links"
);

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
