import { describe, expect, it } from "vitest";
import { addOnName, addOnRoom, companyRoleFor, downLine, gameIndexHref, libraryHref, parseRole, yearSpan, type LineMarks } from "./page";
import type { LibraryEntry, LibraryPage } from "./types";

function game(id: number, date: string | null, addOns: number[] = [], precision: LibraryEntry["date_precision"] = "day"): LibraryEntry {
  return {
    game_id: id,
    title: `Game ${id}`,
    cover_url: null,
    date,
    date_precision: date ? precision : "tba",
    genres: [],
    themes: [],
    add_ons: addOns.map((a) => ({ ...game(a, date), upcoming: false })),
  };
}

function library(over: Partial<LibraryPage> = {}): LibraryPage {
  return {
    kind: "platform",
    id: 24,
    name: "PlayStation 4",
    role: null,
    games_count: 4,
    upcoming_count: 2,
    add_ons_count: 2,
    first_year: 2014,
    latest_year: 2015,
    games: [game(1, "2014-04-13", [10, 11]), game(2, "2014-11-18"), game(3, "2015-03-24"), game(4, "2015-05-19")],
    upcoming: [game(5, "2026-12-01", [], "month"), game(6, null)],
    other_add_ons: [
      { ...game(20, "2007-03-28"), upcoming: false, parent_game_name: "Kingdom Hearts II" },
      { ...game(21, "2008-01-01"), upcoming: false, parent_game_name: null },
      { ...game(22, "2009-01-01"), upcoming: false, parent_game_name: "Kingdom Hearts II" },
    ],
    ...over,
  };
}

const progress: LineMarks = {
  meters: { library: { done: 2 } },
  games: [
    { game_id: 1, done: true, playtime_minutes: 600, completed_elsewhere: [] },
    {
      game_id: 2,
      done: false,
      playtime_minutes: 0,
      completed_elsewhere: [{ platform_id: 25, name: "PlayStation 5", abbreviation: "PS5" }],
    },
    { game_id: 3, done: true, playtime_minutes: 0, completed_elsewhere: [] },
    { game_id: 4, done: false, playtime_minutes: 45, completed_elsewhere: [] },
  ],
};

describe("downLine", () => {
  it("puts one stop per year in date order, Upcoming last", () => {
    const line = downLine(library(), null);
    expect(line.stops.map((s) => s.key)).toEqual(["2014", "2015", "upcoming"]);
    expect(line.stops[0].games.map((g) => g.game_id)).toEqual([1, 2]);
    expect(line.stops[2]).toMatchObject({ label: "Upcoming", upcoming: true });
    expect(line.widest).toBe(2);
  });

  it("counts the Add-ons hanging under a stop's games", () => {
    const line = downLine(library(), null);
    expect(line.stops.map((s) => s.addOns)).toEqual([2, 0, 0]);
    expect(line.stops[0].games[0].addOns.map((a) => a.game_id)).toEqual([10, 11]);
  });

  it("dates the Upcoming games and says TBA without a date", () => {
    const [up] = downLine(library(), null).stops.slice(-1);
    expect(up.games.map((g) => g.when)).toEqual(["Dec 2026", "TBA"]);
  });

  it("leaves the viewer's marks out without Library Progress", () => {
    const line = downLine(library(), null);
    expect(line.done).toBeNull();
    expect(line.stops.every((s) => s.done === null && s.played === null)).toBe(true);
    expect(line.stops[0].games.every((g) => !g.done && g.elsewhere.length === 0)).toBe(true);
  });

  it("marks completed and beaten-elsewhere games with Library Progress", () => {
    const line = downLine(library(), progress);
    expect(line.done).toBe(2);
    expect(line.stops.map((s) => s.done)).toEqual([1, 1, null]);
    // Played, not finished: Playtime here, no Completion here.
    expect(line.stops.map((s) => s.played)).toEqual([0, 1, null]);
    expect(line.stops[0].games[0].done).toBe(true);
    expect(line.stops[0].games[1].elsewhere.map((p) => p.abbreviation)).toEqual(["PS5"]);
  });

  it("groups the Add-ons of games outside the Library by parent", () => {
    const { outside } = downLine(library(), null);
    expect(outside.map((g) => [g.parent, g.games.map((a) => a.game_id)])).toEqual([
      ["Kingdom Hearts II", [20, 22]],
      [null, [21]],
    ]);
  });

  it("is empty for an empty Library", () => {
    const line = downLine(library({ games: [], upcoming: [], other_add_ons: [] }), null);
    expect(line.stops).toEqual([]);
    expect(line.widest).toBe(1);
  });
});

describe("addOnRoom", () => {
  // One stop of games each with the given number of Add-ons.
  const stop = (addOns: number[], upcoming = false) => {
    const games = addOns.map((n, i) => game(i + 1, "2014-01-01", Array.from({ length: n }, (_, j) => 100 * (i + 1) + j)));
    return { ...downLine(library({ games, upcoming: [] }), null).stops[0], upcoming };
  };

  it("runs over the next covers up to a game with its own Add-ons", () => {
    const s = stop([1, 0, 1, 0, 0, 0]);
    expect(addOnRoom(s, 0)).toBe(2);
    expect(addOnRoom(s, 2)).toBe(3);
  });

  it("runs into the empty row after the stop's last cover", () => {
    expect(addOnRoom(stop([0, 1]), 1)).toBe(3);
  });

  it("keeps to its own cover on the Upcoming stop", () => {
    expect(addOnRoom(stop([1, 0, 0], true), 0)).toBe(1);
  });
});

describe("addOnName", () => {
  it("drops the parent's series name", () => {
    expect(addOnName("Final Fantasy XIV: Heavensward", "Final Fantasy XIV: A Realm Reborn")).toBe("Heavensward");
    expect(addOnName("The Witcher 3: Wild Hunt: Blood and Wine", "The Witcher 3: Wild Hunt")).toBe("Wild Hunt: Blood and Wine");
  });

  it("keeps a name that doesn't repeat it", () => {
    expect(addOnName("Hearts of Stone", "The Witcher 3: Wild Hunt")).toBe("Hearts of Stone");
    expect(addOnName("Dragon Quest XI S", "Dragon Quest XI: Echoes")).toBe("Dragon Quest XI S");
  });
});

describe("addresses", () => {
  it("opens a Company on Developed and keeps any other role", () => {
    expect(parseRole(undefined)).toBe("developed");
    expect(parseRole("nope")).toBe("developed");
    expect(parseRole("published")).toBe("published");
    expect(libraryHref("company", 5)).toBe("/companies/5");
    expect(libraryHref("company", 5, { role: "developed", view: "progress" })).toBe("/companies/5?view=progress");
    expect(libraryHref("company", 5, { role: "all", view: "progress" })).toBe("/companies/5?role=all&view=progress");
  });

  it("never puts a role on a Platform", () => {
    expect(libraryHref("platform", 24, { role: "all" })).toBe("/platforms/24");
    expect(libraryHref("platform", 24, { view: "progress" })).toBe("/platforms/24?view=progress");
  });

  it("keeps the member being viewed on Progress only", () => {
    expect(libraryHref("company", 5, { role: "all", view: "progress", member: "42" })).toBe("/companies/5?role=all&view=progress&member=42");
    expect(libraryHref("platform", 24, { view: "progress", member: "42" })).toBe("/platforms/24?view=progress&member=42");
    expect(libraryHref("platform", 24, { view: "games", member: "42" })).toBe("/platforms/24");
    expect(libraryHref("platform", 24, { view: "progress", member: null })).toBe("/platforms/24?view=progress");
  });

  it("keeps the genre or theme filter on both views and the sort on Progress", () => {
    const filter = { kind: "genre" as const, id: 12 };
    expect(libraryHref("platform", 24, { filter, sort: "most" })).toBe("/platforms/24?genre=12");
    expect(libraryHref("platform", 24, { view: "progress", filter, sort: "most", member: "42" })).toBe(
      "/platforms/24?view=progress&genre=12&sort=most&member=42",
    );
    expect(libraryHref("company", 5, { role: "all", filter: { kind: "theme", id: 17 } })).toBe("/companies/5?role=all&theme=17");
  });

  it("opens a game page's Company in the role it holds on the game", () => {
    expect(companyRoleFor(["Developer"])).toBe("developed");
    expect(companyRoleFor(["Publisher"])).toBe("published");
    expect(companyRoleFor(["Publisher", "Developer"])).toBe("all");
    expect(companyRoleFor([null])).toBe("developed");
    expect(libraryHref("company", 5, { role: companyRoleFor(["Publisher"]) })).toBe("/companies/5?role=published");
    expect(libraryHref("company", 5, { role: companyRoleFor(["Developer", "Publisher"]) })).toBe("/companies/5?role=all");
  });

  it("finds a Platform in the Game Index, not a Company", () => {
    expect(gameIndexHref("platform", 24)).toBe("/games?platform=24");
    expect(gameIndexHref("company", 5)).toBeNull();
  });
});

describe("yearSpan", () => {
  it("spans the years", () => {
    expect(yearSpan({ first_year: 2013, latest_year: 2026 })).toBe("2013–2026");
    expect(yearSpan({ first_year: 2020, latest_year: 2020 })).toBe("2020");
    expect(yearSpan({ first_year: null, latest_year: null })).toBeNull();
  });
});
