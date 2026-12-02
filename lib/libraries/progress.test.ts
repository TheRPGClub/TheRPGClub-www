import { describe, expect, it } from "vitest";
import { completedGamesHref, libraryWall, meterPanel, platformNudge, termKind, termName, theseWord } from "./progress";
import type { LibraryProgress, LibraryTermMeter } from "./types";

const genre = (id: number, name: string, done: number, total: number, minutes = 0, played = 0): LibraryTermMeter => ({
  genre_id: id,
  name,
  done,
  played,
  total,
  playtime_minutes: minutes,
});

function progress(over: Partial<LibraryProgress> = {}): LibraryProgress {
  return {
    user_id: "7",
    kind: "platform",
    id: 24,
    role: null,
    meters: {
      library: { done: 31, played: 4, total: 91, playtime_minutes: 412 * 60 },
      genres: [
        genre(23, "Role-playing (RPG)", 26, 74, 352 * 60, 3),
        genre(22, "Adventure", 22, 67),
        genre(27, "Indie", 6, 19),
        genre(24, "Strategy", 5, 14),
        genre(25, "Turn-based strategy (TBS)", 4, 13),
        genre(32, "Hack and slash/Beat 'em up", 7, 12),
        genre(21, "Platform", 0, 3),
        genre(29, "Puzzle", 0, 1),
      ],
      themes: [{ theme_id: 9, name: "Action", done: 0, played: 0, total: 40, playtime_minutes: 0 }],
    },
    without_platform: 2,
    games: [
      { game_id: 1, title: "Bloodborne", cover_url: null, release_year: 2015, done: true, completion_type: "Main Story", playtime_minutes: 46, completed_elsewhere: [] },
      {
        game_id: 2,
        title: "Final Fantasy X/X-2 HD Remaster",
        cover_url: null,
        release_year: 2014,
        done: false,
        completion_type: null,
        playtime_minutes: 0,
        completed_elsewhere: [
          { platform_id: 29, name: "Xbox One", abbreviation: "XONE" },
          { platform_id: 31, name: "PlayStation 3", abbreviation: "PS3" },
        ],
      },
      { game_id: 3, title: "Stray", cover_url: null, release_year: 2022, done: false, completion_type: null, playtime_minutes: 0, completed_elsewhere: [{ platform_id: 48, name: "Stadia", abbreviation: null }] },
    ],
    ...over,
  };
}

describe("termName", () => {
  it.each([
    ["Role-playing (RPG)", "RPG"],
    ["Turn-based strategy (TBS)", "Turn-based strategy"],
    ["Real Time Strategy (RTS)", "Real Time Strategy"],
    ["Hack and slash/Beat 'em up", "Hack and slash"],
    ["4X (explore, expand, exploit, and exterminate)", "4X"],
    ["Card & Board Game", "Card & Board Game"],
    ["Science fiction", "Science fiction"],
  ])("%s reads %s", (name, short) => {
    expect(termName(name)).toBe(short);
  });
});

describe("meterPanel", () => {
  it("leads with the Library, shows the six biggest and keeps the rest for +N more", () => {
    const panel = meterPanel(progress(), "genres");
    expect(panel.library).toMatchObject({ name: "Library", full: null, percent: 34, hours: "412 h" });
    expect(panel.shown.map((r) => r.name)).toEqual(["RPG", "Adventure", "Indie", "Strategy", "Turn-based strategy", "Hack and slash"]);
    expect(panel.shown[0]).toMatchObject({ key: "genre-23", full: "Role-playing (RPG)", percent: 35, hours: "352 h" });
    expect(panel.more.map((r) => r.name)).toEqual(["Platform", "Puzzle"]);
    // 74 + 67 + 19 + 14 + 13 + 12 places for 91 games.
    expect(panel.places).toEqual({ count: 199, shown: 6, total: 91 });
  });

  it("carries each meter's played games to the dial", () => {
    const panel = meterPanel(progress(), "genres");
    expect(panel.library.meter.played).toBe(4);
    expect(panel.shown[0].meter.played).toBe(3);
    expect(panel.shown[1].meter.played).toBe(0);
  });

  it("switches to the themes", () => {
    const panel = meterPanel(progress(), "themes");
    expect(panel.shown.map((r) => r.key)).toEqual(["theme-9"]);
    expect(panel.more).toEqual([]);
    expect(panel.places).toBeNull();
  });

  it("reads an empty Library and a member with nothing completed", () => {
    const empty = meterPanel(progress({ meters: { library: { done: 0, played: 0, total: 0, playtime_minutes: 0 }, genres: [], themes: [] } }), "genres");
    expect(empty.library).toMatchObject({ percent: null, hours: "0 h" });
    expect(empty.shown).toEqual([]);
    const none = meterPanel(progress({ meters: { library: { done: 0, played: 0, total: 33, playtime_minutes: 0 }, genres: [genre(1, "Adventure", 0, 22)], themes: [] } }), "genres");
    expect(none.library.percent).toBe(0);
    expect(none.shown[0].percent).toBe(0);
  });
});

describe("theseWord", () => {
  it("counts the dial's arcs in words", () => {
    expect(theseWord(6)).toBe("these six");
    expect(theseWord(2)).toBe("these two");
    expect(theseWord(1)).toBe("this one");
  });
});

describe("platformNudge", () => {
  it("names the Completions with no platform, only when there are any", () => {
    expect(platformNudge(2)).toBe("2 of your completions here have no platform.");
    expect(platformNudge(1)).toBe("1 of your completions here has no platform.");
    expect(platformNudge(0)).toBeNull();
    expect(platformNudge(null)).toBeNull();
  });

  it("links to the member's Completed games", () => {
    expect(completedGamesHref("100000000000000001")).toBe("/members/100000000000000001/completed-games");
  });
});

describe("libraryWall", () => {
  it("puts every counted game on one wall with a chip where it was beaten elsewhere", () => {
    const [group] = libraryWall(progress());
    expect(group).toMatchObject({ key: "games", title: "Games", size: "small", numbered: false });
    expect(group.meter.done).toBe(31);
    expect(group.games.map((g) => g.elsewhere)).toEqual([
      null,
      { label: "XONE", names: "Xbox One, PlayStation 3" },
      { label: "Stadia", names: "Stadia" },
    ]);
  });
});

describe("libraryWall with the club's marks", () => {
  it("marks every cover, an unmarked game reading no one yet", () => {
    const you = { user_id: "7", name: "Mara", src: "/a/7", you: true };
    const [group] = libraryWall(progress(), new Map([[progress().games[0].game_id, [you]]]));
    expect(group.games.map((g) => g.completedBy)).toEqual([[you], [], []]);
  });

  it("leaves the marks out without the club's read", () => {
    const [group] = libraryWall(progress());
    expect(group.games.every((g) => !("completedBy" in g))).toBe(true);
  });
});

describe("termKind", () => {
  it("opens on Genres, or on Themes when there are no genres", () => {
    expect(termKind(progress(), null)).toBe("genres");
    const themesOnly = progress();
    themesOnly.meters.genres = [];
    expect(termKind(themesOnly, null)).toBe("themes");
    expect(termKind(themesOnly, "genres")).toBe("themes");
  });

  it("keeps the side picked while it has meters, or neither has any", () => {
    expect(termKind(progress(), "themes")).toBe("themes");
    const none = progress();
    none.meters.genres = [];
    none.meters.themes = [];
    expect(termKind(none, null)).toBe("genres");
    const genresOnly = progress();
    genresOnly.meters.themes = [];
    expect(termKind(genresOnly, "themes")).toBe("genres");
  });
});
