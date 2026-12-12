import { dialPercent, formatPlaytime, type ProgressMark } from "@/lib/progress/meter";
import type { ProgressWallGroup } from "@/lib/progress/kit";
import { elsewhereLabel } from "./page";
import { RADIAL_TERMS } from "./radial";
import type { LibraryMeter, LibraryProgress, LibraryTermMeter } from "./types";

// The Library Progress tab's top (www#280, design pick www#277 "Meters" and
// "Progress tab"): the Library meter and its genre or theme meters for the
// Radial dial and its list, the "counts in each of its genres" note, the
// no-platform nudge, and the member's covers for the kit's wall.
// Client-safe.

export type TermKind = "genres" | "themes";

export const TERM_LABEL: Record<TermKind, { one: string; many: string }> = {
  genres: { one: "genre", many: "genres" },
  themes: { one: "theme", many: "themes" },
};

// The switch's side: the one picked, unless it has no meters and the other
// does (a Library whose games carry themes but no genres opens on Themes).
export function termKind(progress: Pick<LibraryProgress, "meters">, picked: TermKind | null): TermKind {
  const want = picked ?? "genres";
  const other: TermKind = want === "genres" ? "themes" : "genres";
  return progress.meters[want].length === 0 && progress.meters[other].length > 0 ? other : want;
}

// IGDB's names, as short as the dial's labels need: "Role-playing (RPG)"
// reads RPG (the club's own word), any other aside in brackets goes
// ("Turn-based strategy (TBS)", "4X (explore, expand, ...)") and a pair
// keeps its first half ("Hack and slash/Beat 'em up").
export function termName(name: string): string {
  if (/^role-playing\b/i.test(name)) return "RPG";
  const bare = name.replace(/\s*\(.*\)\s*$/, "").trim() || name;
  const [first] = bare.split("/");
  return (first.trim() || bare).replace(/\s+/g, " ");
}

export interface MeterRow {
  key: string;
  name: string;
  // IGDB's full name, when the short one differs.
  full: string | null;
  meter: LibraryMeter;
  percent: number | null;
  hours: string;
}

function row(key: string, full: string, meter: LibraryMeter, short = termName(full)): MeterRow {
  return {
    key,
    name: short,
    full: short === full ? null : full,
    meter: { done: meter.done, played: meter.played, total: meter.total, playtime_minutes: meter.playtime_minutes },
    percent: dialPercent(meter.done, meter.total),
    hours: formatPlaytime(meter.playtime_minutes),
  };
}

function termKey(t: LibraryTermMeter): string {
  return "genre_id" in t ? `genre-${t.genre_id}` : `theme-${t.theme_id}`;
}

export interface MeterPanel {
  library: MeterRow;
  // The six biggest: the dial's inner arcs and the list's first rows.
  shown: MeterRow[];
  // The rest, for "+N more".
  more: MeterRow[];
  // "A game counts in each of its genres, so these six hold 199 places for
  // the Library's 91 games": only when they do hold more than the Library.
  places: { count: number; shown: number; total: number } | null;
}

export function meterPanel(progress: Pick<LibraryProgress, "meters">, kind: TermKind): MeterPanel {
  const { library } = progress.meters;
  const rows = progress.meters[kind].map((t) => row(termKey(t), t.name, t));
  const shown = library.total > 0 ? rows.slice(0, RADIAL_TERMS) : [];
  const count = shown.reduce((sum, r) => sum + r.meter.total, 0);
  return {
    library: row("library", "Library", library),
    shown,
    more: library.total > 0 ? rows.slice(RADIAL_TERMS) : [],
    places: count > library.total ? { count, shown: shown.length, total: library.total } : null,
  };
}

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six"];

// "these six", "these two", "this one".
export function theseWord(n: number): string {
  return n === 1 ? "this one" : `these ${NUMBER_WORDS[n] ?? n}`;
}

// "2 of your completions here have no platform." Only on a Platform page,
// the viewer's own, and when there are any.
export function platformNudge(withoutPlatform: number | null): string | null {
  if (!withoutPlatform || withoutPlatform <= 0) return null;
  return withoutPlatform === 1
    ? "1 of your completions here has no platform."
    : `${withoutPlatform} of your completions here have no platform.`;
}

// Where a member sets a Completion's platform: their Completed games,
// whose spotlight edits each Completion.
export function completedGamesHref(userId: string): string {
  return `/members/${encodeURIComponent(userId)}/completed-games`;
}

// The member's covers on the kit's wall: every counted game in the Games
// view's order (the toolbar sorts them), with a faint chip where they beat
// it on another Platform and, given the club's `marks` (wallMarks), who
// completed each one. With a genre or theme filter (`only`, its game ids)
// the wall holds its games, headed by its name ("RPG games") and its own
// tally.
export function libraryWall(
  progress: Pick<LibraryProgress, "meters" | "games">,
  marks: Map<number, ProgressMark[]> | null = null,
  filter: { only: Set<number>; name: string } | null = null,
): ProgressWallGroup[] {
  const games = filter ? progress.games.filter((g) => filter.only.has(g.game_id)) : progress.games;
  return [
    {
      key: "games",
      title: filter ? `${filter.name} games` : "Games",
      meter: filter ? wallMeter(games) : progress.meters.library,
      games: games.map((g) => ({
        ...g,
        elsewhere:
          !g.done && g.completed_elsewhere.length > 0
            ? { label: elsewhereLabel(g.completed_elsewhere[0]), names: g.completed_elsewhere.map((p) => p.name).join(", ") }
            : null,
        ...(marks ? { completedBy: marks.get(g.game_id) ?? [] } : {}),
      })),
      size: "small",
      numbered: false,
      phoneLimit: 12,
    },
  ];
}

function wallMeter(games: Pick<LibraryProgress["games"][number], "done" | "playtime_minutes">[]): LibraryMeter {
  return {
    done: games.filter((g) => g.done).length,
    played: games.filter((g) => !g.done && g.playtime_minutes > 0).length,
    total: games.length,
    playtime_minutes: games.reduce((sum, g) => sum + g.playtime_minutes, 0),
  };
}
