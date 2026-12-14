import { describe, expect, it } from "vitest";
import type { GameList, GameListEntry } from "./types";
import { gameListByline, gameListMetadata, planGameListCard, shelfRows } from "./og";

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
  it("names the owner with the bot sort label and the entry count", () => {
    expect(gameListByline(list())).toBe("Mara's Game List · ranked · 12 games");
  });

  it("names the club for a club list", () => {
    expect(gameListByline(list({ club: true, owner: null, sort: "alphabetical", entry_count: 1 }))).toBe(
      "The club's Game List · A to Z · 1 game",
    );
  });

  it("reads the owner by username when they have no global name", () => {
    expect(gameListByline(list({ owner: { ...OWNER, global_name: null }, sort: "added" }))).toBe(
      "mara's Game List · by date added · 12 games",
    );
  });

  it("appends Private after the count for a private list", () => {
    expect(gameListByline(list({ visibility: "private" }))).toBe(
      "Mara's Game List · ranked · 12 games · Private",
    );
  });

  it("appends the page from the entries' length when the list spans pages", () => {
    const entries = Array.from({ length: 21 }, (_, i) => entry(i + 1, `https://cdn.example/${i + 1}.jpg`));
    expect(gameListByline(list({ entries, entry_count: 100 }))).toBe(
      "Mara's Game List · ranked · 100 games · page 1 of 3",
    );
  });

  it("appends the page from the entry count when no entries were read", () => {
    expect(gameListByline(list({ entries: undefined, entry_count: 25 }))).toBe(
      "Mara's Game List · ranked · 25 games · page 1 of 3",
    );
  });

  it("puts Private before the page, as the bot does", () => {
    const entries = Array.from({ length: 11 }, (_, i) => entry(i + 1, null));
    expect(gameListByline(list({ entries, entry_count: 11, visibility: "private" }))).toBe(
      "Mara's Game List · ranked · 11 games · Private · page 1 of 2",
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
      "Mara's Game List · ranked · 12 games",
    );
    expect(gameListMetadata(list({ description: "   " }), {}).description).toBe(
      "Mara's Game List · ranked · 12 games",
    );
  });

  it("names the generic card for a list nobody may read", () => {
    expect(gameListMetadata(null, { SITE_URL: "https://therpgclub.com" })).toEqual({ title: "Game List" });
  });
});

describe("planGameListCard", () => {
  it("takes the first ten entries in order, coverless ones as null-cover tiles", () => {
    const plan = planGameListCard(
      list({
        entries: [
          entry(1, null),
          entry(2, "https://cdn.example/2.jpg"),
          entry(3, "   "),
          entry(4, "https://cdn.example/4.jpg"),
          entry(5, null),
          entry(6, "https://cdn.example/6.jpg"),
          entry(7, "https://cdn.example/7.jpg"),
          entry(8, "https://cdn.example/8.jpg"),
          entry(9, null),
          entry(10, "https://cdn.example/10.jpg"),
          entry(11, "https://cdn.example/11.jpg"),
          entry(12, "https://cdn.example/12.jpg"),
        ],
      }),
    );
    expect(plan).toMatchObject({
      kind: "list",
      name: "Backlog bets",
      byline: "Mara's Game List · ranked · 12 games · page 1 of 2",
      covers: [
        { title: "Game 1", coverUrl: null },
        { title: "Game 2", coverUrl: "https://cdn.example/2.jpg" },
        { title: "Game 3", coverUrl: null },
        { title: "Game 4", coverUrl: "https://cdn.example/4.jpg" },
        { title: "Game 5", coverUrl: null },
        { title: "Game 6", coverUrl: "https://cdn.example/6.jpg" },
        { title: "Game 7", coverUrl: "https://cdn.example/7.jpg" },
        { title: "Game 8", coverUrl: "https://cdn.example/8.jpg" },
        { title: "Game 9", coverUrl: null },
        { title: "Game 10", coverUrl: "https://cdn.example/10.jpg" },
      ],
    });
  });

  it("carries the trimmed, truncated description", () => {
    expect(planGameListCard(list({ description: `  ${"y".repeat(250)}  ` }))).toMatchObject({
      description: "y".repeat(200),
    });
    expect(planGameListCard(list({ description: null }))).toMatchObject({ description: "" });
  });

  it("plans a title tile for a coverless entry", () => {
    expect(planGameListCard(list({ entries: [entry(1, null)] }))).toMatchObject({
      kind: "list",
      covers: [{ title: "Game 1", coverUrl: null }],
    });
  });

  it("still plans a text card for a readable list with no entries", () => {
    expect(planGameListCard(list({ entries: [] }))).toMatchObject({ kind: "list", covers: [] });
  });

  it("signals the generic brand card for an unreadable list", () => {
    expect(planGameListCard(null)).toEqual({ kind: "generic" });
  });
});

describe("shelfRows", () => {
  it("balances ten tiles as two rows of five, in order", () => {
    expect(shelfRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])).toEqual([
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
    ]);
  });

  it("balances seven tiles as four and three", () => {
    expect(shelfRows([1, 2, 3, 4, 5, 6, 7])).toEqual([
      [1, 2, 3, 4],
      [5, 6, 7],
    ]);
  });

  it("balances six tiles as three and three", () => {
    expect(shelfRows([1, 2, 3, 4, 5, 6])).toEqual([
      [1, 2, 3],
      [4, 5, 6],
    ]);
  });

  it("keeps one tile in a single row", () => {
    expect(shelfRows([1])).toEqual([[1]]);
  });

  it("makes no rows for no tiles", () => {
    expect(shelfRows([])).toEqual([]);
  });
});
