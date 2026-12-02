import { describe, expect, it } from "vitest";
import {
  coverLayout,
  emptyIndex,
  indexApiPath,
  indexHref,
  keptParams,
  nameLength,
  notchStep,
  parseIndexQuery,
  tileLine,
  tileMeter,
  type LibraryTile,
} from "./index";

const tile = (over: Partial<LibraryTile> = {}): LibraryTile => ({
  id: 24,
  name: "PlayStation 4",
  abbreviation: "PS4",
  games_count: 101,
  upcoming_count: 2,
  add_ons_count: 39,
  first_year: 1998,
  latest_year: 2026,
  covers: [],
  ...over,
});

describe("parseIndexQuery", () => {
  it("reads search, sort and page, Most games by default", () => {
    expect(parseIndexQuery("platform", { q: " ps ", sort: "az", page: "3" })).toEqual({ q: "ps", sort: "az", role: null, page: 3 });
    expect(parseIndexQuery("platform", {})).toEqual({ q: "", sort: "games", role: null, page: 1 });
  });

  it("drops what the API would refuse", () => {
    expect(parseIndexQuery("platform", { sort: "plays", page: "-2", role: "all" })).toEqual({ q: "", sort: "games", role: null, page: 1 });
  });

  it("reads a Company's role, Developed by default", () => {
    expect(parseIndexQuery("company", { role: "published" }).role).toBe("published");
    expect(parseIndexQuery("company", { role: "owned" }).role).toBe("developed");
    expect(parseIndexQuery("company", { role: ["all", "published"] }).role).toBe("all");
  });
});

describe("indexHref", () => {
  it("leaves the defaults out", () => {
    expect(indexHref("platform", { q: "", sort: "games", page: 1 })).toBe("/platforms");
    expect(indexHref("company", { sort: "games", role: "developed" })).toBe("/companies");
  });

  it("writes the search first, then sort, role and page", () => {
    expect(indexHref("company", { q: "square", sort: "az", role: "all", page: 2 })).toBe("/companies?q=square&sort=az&role=all&page=2");
    expect(indexHref("platform", { q: "ps", role: "all" })).toBe("/platforms?q=ps");
  });

  it("keeps the sort and role for a new search", () => {
    expect(keptParams("company", { q: "x", sort: "az", role: "published", page: 4 })).toEqual({ sort: "az", role: "published" });
    expect(keptParams("platform", { sort: "games" })).toEqual({});
  });
});

describe("indexApiPath", () => {
  it("asks for a page, with a Company's role always named", () => {
    expect(indexApiPath("platform", { q: "", sort: "games", role: null, page: 1 }, 48)).toBe("/api/v1/platforms/browse?sort=games&page=1&per=48");
    expect(indexApiPath("company", { q: "sq", sort: "az", role: "developed", page: 2 }, 48)).toBe(
      "/api/v1/companies/browse?sort=az&page=2&per=48&q=sq&role=developed",
    );
  });
});

describe("emptyIndex", () => {
  it("offers page one past the end, the whole index after an empty search", () => {
    expect(emptyIndex("platform", { q: "", sort: "games", role: null, page: 5 }).action?.href).toBe("/platforms");
    expect(emptyIndex("company", { q: "zzz", sort: "az", role: "all", page: 1 })).toEqual({
      text: "No Company matches “zzz”.",
      action: { href: "/companies?sort=az&role=all", label: "Show every Company" },
    });
    expect(emptyIndex("platform", { q: "", sort: "games", role: null, page: 1 })).toEqual({ text: "No Platforms with games in GameDB yet.", action: null });
  });
});

describe("tileMeter", () => {
  it("uses one notch per 5 games for big Libraries, one per game for small ones", () => {
    expect(notchStep(156)).toBe(5);
    expect(notchStep(200)).toBe(5);
    expect(notchStep(201)).toBe(10);
    expect(notchStep(23)).toBe(1);
    expect(notchStep(40)).toBe(1);
    expect(notchStep(1200)).toBe(50);
  });

  it("measures against the biggest Library", () => {
    expect(tileMeter(tile({ games_count: 156 }), 156)).toEqual({ notches: 31.2, scale: 31.2, width: 100, fill: null, played: null });
    const ps4 = tileMeter(tile({ progress: { done: 4, played: 0, total: 101 } }), 156)!;
    expect(ps4.notches).toBeCloseTo(20.2);
    expect(ps4.width).toBeCloseTo((101 / 156) * 100);
    expect(ps4.fill).toBeCloseTo((4 / 101) * 100);
  });

  it("reads full when every game is completed, off a step too", () => {
    expect(tileMeter(tile({ progress: { done: 101, played: 0, total: 101 } }), 156)?.fill).toBe(100);
    expect(tileMeter(tile({ games_count: 7, progress: { done: 7, played: 0, total: 7 } }), 156)?.fill).toBe(100);
  });

  it("measures the played part after the completed one, within the meter", () => {
    const meter = tileMeter(tile({ games_count: 20, progress: { done: 5, played: 4, total: 20 } }), 156)!;
    expect(meter.fill).toBe(25);
    expect(meter.played).toBe(20);
    expect(tileMeter(tile({ games_count: 4, progress: { done: 3, played: 6, total: 4 } }), 156)?.played).toBe(25);
  });

  it("has no meter for a Library with nothing counted, and copes with a stale biggest", () => {
    expect(tileMeter(tile({ games_count: 0 }), 156)).toBeNull();
    expect(tileMeter(tile({ games_count: 12 }), 3)?.width).toBe(100);
  });

  it("fills nothing at 0 and never past the meter", () => {
    expect(tileMeter(tile({ games_count: 3, progress: { done: 0, played: 0, total: 3 } }), 23)?.fill).toBe(0);
    expect(tileMeter(tile({ games_count: 3, progress: { done: 9, played: 0, total: 3 } }), 23)?.fill).toBe(100);
  });
});

describe("tileLine", () => {
  it("reads games and years", () => {
    expect(tileLine(tile())).toEqual(["101 games", "1998–2026"]);
    expect(tileLine(tile({ games_count: 1, first_year: 2004, latest_year: 2004 }))).toEqual(["1 game", "2004"]);
  });

  it("names what a Library with nothing counted holds", () => {
    const none = { games_count: 0, first_year: null, latest_year: null };
    expect(tileLine(tile({ ...none, upcoming_count: 2, add_ons_count: 0 }))).toEqual(["2 Upcoming"]);
    expect(tileLine(tile({ ...none, upcoming_count: 0, add_ons_count: 1 }))).toEqual(["1 Add-on"]);
    expect(tileLine(tile({ ...none, upcoming_count: 0, add_ons_count: 0 }))).toEqual(["0 games"]);
  });
});

describe("coverLayout", () => {
  it("always fills the 4x2 frame with what it has", () => {
    expect([0, 1, 2, 3, 4, 5, 7, 8, 9].map(coverLayout)).toEqual([0, 1, 2, 2, 2, 5, 5, 8, 8]);
  });
});

describe("nameLength", () => {
  it("steps long names down", () => {
    expect(nameLength("PlayStation 4")).toBe("short");
    expect(nameLength("Xbox Series X|S Plus")).toBe("long");
    expect(nameLength("Super Nintendo Entertainment System")).toBe("longer");
  });
});
