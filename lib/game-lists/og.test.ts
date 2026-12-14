import { describe, expect, it } from "vitest";
import type { GameList, GameListEntry } from "./types";
import { gameListByline, gameListMetadata, planGameListCard } from "./og";

const OWNER = {
  user_id: "123",
  username: "mara",
  global_name: "Mara",
  discord_avatar: null,
  avatar_url: "https://cdn.example/avatar.png",
};

function entry(gameId: number, coverUrl: string | null, title = `Game ${gameId}`): GameListEntry {
  return {
    game_id: gameId,
    position: gameId,
    note: null,
    added_at: "2026-11-01T00:00:00Z",
    game: { game_id: gameId, title, cover_url: coverUrl },
  };
}

function list(overrides: Partial<GameList> = {}): GameList {
  return {
    id: 42,
    name: "Backlog bets",
    description: "Games I swear I will finish",
    visibility: "members",
    sort: "ranked",
    club: false,
    owner: OWNER,
    taken_over_from: null,
    taken_over_at: null,
    entry_count: 12,
    preview_games: [],
    viewer: { can_edit: false, can_delete: false },
    entries: [],
    created_at: "2026-11-01T00:00:00Z",
    updated_at: "2026-11-02T00:00:00Z",
    ...overrides,
  };
}

describe("gameListByline", () => {
  it("names the owner with the sort and the entry count, as the bot byline does", () => {
    expect(gameListByline(list())).toBe("Mara's Game List · Ranked · 12 games");
  });

  it("names the club for a club list", () => {
    expect(gameListByline(list({ club: true, owner: null, sort: "alphabetical", entry_count: 1 }))).toBe(
      "The club's Game List · A to Z · 1 game",
    );
  });

  it("reads the owner by username when they have no global name", () => {
    expect(gameListByline(list({ owner: { ...OWNER, global_name: null }, sort: "added" }))).toBe(
      "mara's Game List · Date added · 12 games",
    );
  });
});

describe("gameListMetadata", () => {
  it("sets the per-list title, description and absolute card image", () => {
    const meta = gameListMetadata(list({ description: "  Short and sweet  " }), {
      SITE_URL: "https://therpgclub.com",
    });
    expect(meta.title).toBe("Backlog bets");
    expect(meta.description).toBe("Short and sweet");
    expect(meta.openGraph).toMatchObject({
      type: "website",
      title: "Backlog bets",
      description: "Short and sweet",
      images: [{ url: "https://therpgclub.com/lists/42/opengraph-image", width: 1200, height: 630 }],
    });
  });

  it("truncates a long description to 200 characters", () => {
    const long = "x".repeat(250);
    const meta = gameListMetadata(list({ description: long }), {});
    expect(meta.description).toBe("x".repeat(200));
    expect(meta.openGraph).toMatchObject({ description: "x".repeat(200) });
  });

  it("falls back to the byline sentence when the description is empty", () => {
    expect(gameListMetadata(list({ description: null }), {}).description).toBe(
      "Mara's Game List · Ranked · 12 games",
    );
    expect(gameListMetadata(list({ description: "   " }), {}).description).toBe(
      "Mara's Game List · Ranked · 12 games",
    );
  });

  it("names the generic card for a list nobody may read", () => {
    expect(gameListMetadata(null, { SITE_URL: "https://therpgclub.com" })).toEqual({ title: "Game List" });
  });
});

describe("planGameListCard", () => {
  it("takes the first five covered entries, skipping coverless ones in order", () => {
    const plan = planGameListCard(
      list({
        entries: [
          entry(1, null),
          entry(2, "https://cdn.example/2.jpg"),
          entry(3, ""),
          entry(4, "https://cdn.example/4.jpg"),
          entry(5, "https://cdn.example/5.jpg"),
          entry(6, "https://cdn.example/6.jpg"),
          entry(7, "https://cdn.example/7.jpg"),
          entry(8, "https://cdn.example/8.jpg"),
        ],
      }),
    );
    expect(plan).toMatchObject({
      kind: "list",
      name: "Backlog bets",
      byline: "Mara's Game List · Ranked · 12 games",
      covers: [
        { title: "Game 2", coverUrl: "https://cdn.example/2.jpg" },
        { title: "Game 4", coverUrl: "https://cdn.example/4.jpg" },
        { title: "Game 5", coverUrl: "https://cdn.example/5.jpg" },
        { title: "Game 6", coverUrl: "https://cdn.example/6.jpg" },
        { title: "Game 7", coverUrl: "https://cdn.example/7.jpg" },
      ],
    });
  });

  it("carries the trimmed, truncated description", () => {
    expect(planGameListCard(list({ description: `  ${"y".repeat(250)}  ` }))).toMatchObject({
      description: "y".repeat(200),
    });
    expect(planGameListCard(list({ description: null }))).toMatchObject({ description: "" });
  });

  it("still plans a text card for a readable list with no covers", () => {
    expect(planGameListCard(list({ entries: [entry(1, null)] }))).toMatchObject({ kind: "list", covers: [] });
  });

  it("signals the generic brand card for an unreadable list", () => {
    expect(planGameListCard(null)).toEqual({ kind: "generic" });
  });
});
