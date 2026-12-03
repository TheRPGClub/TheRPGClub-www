import { describe, expect, it } from "vitest";
import { filterPage, filterTerms, parseFilter, parseSort, sortWall, termFromKey } from "./filter";
import type { LibraryEntry, LibraryPage } from "./types";

const game = (id: number, genres: [number, string][], themes: [number, string][] = []): LibraryEntry => ({
  game_id: id,
  title: `Game ${id}`,
  cover_url: null,
  date: "2015-01-01",
  date_precision: "day",
  genres: genres.map(([genre_id, name]) => ({ genre_id, name })),
  themes: themes.map(([theme_id, name]) => ({ theme_id, name })),
  add_ons: [],
});

const RPG: [number, string] = [12, "Role-playing (RPG)"];
const ADV: [number, string] = [31, "Adventure"];
const FANTASY: [number, string] = [17, "Fantasy"];

const page = {
  games: [game(1, [RPG, ADV], [FANTASY]), game(2, [RPG]), game(3, [ADV])],
  upcoming: [{ ...game(4, [ADV]), upcoming: true }],
  other_add_ons: [],
} as unknown as LibraryPage;

describe("filterTerms", () => {
  it("counts each genre and theme over the counted games, biggest first, short names", () => {
    const terms = filterTerms(page);
    expect(terms.genres.map((t) => [t.key, t.name, t.count])).toEqual([
      ["genre-31", "Adventure", 2],
      ["genre-12", "RPG", 2],
    ]);
    expect(terms.genres[1].full).toBe("Role-playing (RPG)");
    expect(terms.themes.map((t) => t.key)).toEqual(["theme-17"]);
  });
});

describe("parseFilter", () => {
  const terms = filterTerms(page);
  it("finds the Library's genre or theme, genre first", () => {
    expect(parseFilter(terms, { genre: "12" })?.key).toBe("genre-12");
    expect(parseFilter(terms, { theme: "17" })?.key).toBe("theme-17");
    expect(parseFilter(terms, { genre: "12", theme: "17" })?.key).toBe("genre-12");
  });
  it("drops a genre the Library lacks, or junk", () => {
    expect(parseFilter(terms, { genre: "99" })).toBeNull();
    expect(parseFilter(terms, { genre: "x" })).toBeNull();
    expect(parseFilter(terms, {})).toBeNull();
  });
});

describe("filterPage", () => {
  it("keeps the games carrying the filter, Upcoming ones included", () => {
    const adv = filterTerms(page).genres[0];
    const out = filterPage(page, adv);
    expect(out.games.map((g) => g.game_id)).toEqual([1, 3]);
    expect(out.upcoming.map((g) => g.game_id)).toEqual([4]);
    expect(filterPage(page, null)).toBe(page);
  });
});

describe("termFromKey", () => {
  it("reads a row key", () => {
    expect(termFromKey("theme-17")).toEqual({ kind: "theme", id: 17 });
    expect(termFromKey("library")).toBeNull();
  });
});

describe("sortWall", () => {
  const g = (game_id: number, title: string, done: boolean, minutes: number) => ({ game_id, title, done, playtime_minutes: minutes });
  const wall = [g(1, "bravo", false, 0), g(2, "Alpha", false, 120), g(3, "Charlie", true, 600), g(4, "Delta 10", true, 0), g(5, "Delta 9", false, 30)];
  const order = (sort: Parameters<typeof sortWall>[1]) => sortWall(wall, sort).map((x) => x.game_id);

  it("sorts A–Z by default, ignoring case and reading numbers whole", () => {
    expect(parseSort(null)).toBe("az");
    expect(parseSort("nope")).toBe("az");
    expect(order("az")).toEqual([2, 1, 3, 5, 4]);
    expect(order("za")).toEqual([4, 5, 3, 1, 2]);
  });
  it("puts completed, then played, then the rest first, A–Z inside", () => {
    expect(order("played")).toEqual([3, 4, 2, 5, 1]);
  });
  it("sorts by hours; least hours leaves the unplayed for last", () => {
    expect(order("most")).toEqual([3, 2, 5, 1, 4]);
    expect(order("least")).toEqual([5, 2, 3, 1, 4]);
  });
});
