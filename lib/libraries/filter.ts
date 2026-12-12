import { coverState, type ProgressGame } from "@/lib/progress/meter";
import { termName } from "./progress";
import type { LibraryEntry, LibraryOtherAddOn, LibraryPage } from "./types";

// A Library's genre or theme filter and its wall's sort (owner request
// 2026-12-03, design pick "Toolbar" moved over the wall): pressing a genre
// or theme (a Radial arc, its label, a list row or a toolbar chip) narrows
// the wall, the leaderboard and The Down line to its games. Kept in the
// address as `genre=<id>` or `theme=<id>`; the wall's sort as `sort=`.
// Client-safe.

export type FilterKind = "genre" | "theme";

export interface FilterTerm {
  // "genre-23": the Radial list's row key for the same term.
  key: string;
  kind: FilterKind;
  id: number;
  // The short name ("RPG"); `full` is IGDB's when it differs.
  name: string;
  full: string | null;
  // The Library's counted games carrying it.
  count: number;
}

export interface FilterTerms {
  genres: FilterTerm[];
  themes: FilterTerm[];
}

export function filterKey(kind: FilterKind, id: number): string {
  return `${kind}-${id}`;
}

// A Radial row's key ("genre-23") as the filter it picks; null for the
// Library's own row.
export function termFromKey(key: string): { kind: FilterKind; id: number } | null {
  const match = /^(genre|theme)-(\d+)$/.exec(key);
  return match ? { kind: match[1] as FilterKind, id: Number(match[2]) } : null;
}

// Every genre and theme the Library's counted games carry, the biggest
// first, then by name (as the Radial's meters).
export function filterTerms(page: Pick<LibraryPage, "games">): FilterTerms {
  const tally = (kind: FilterKind, pick: (g: LibraryEntry) => { id: number; name: string }[]) => {
    const found = new Map<number, FilterTerm>();
    for (const game of page.games) {
      for (const { id, name } of pick(game)) {
        const term = found.get(id);
        if (term) term.count += 1;
        else {
          const short = termName(name);
          found.set(id, { key: filterKey(kind, id), kind, id, name: short, full: short === name ? null : name, count: 1 });
        }
      }
    }
    return [...found.values()].sort((a, b) => b.count - a.count || (a.full ?? a.name).localeCompare(b.full ?? b.name) || a.id - b.id);
  };
  return {
    genres: tally("genre", (g) => g.genres.map((t) => ({ id: t.genre_id, name: t.name }))),
    themes: tally("theme", (g) => g.themes.map((t) => ({ id: t.theme_id, name: t.name }))),
  };
}

// The filter the address asks for (`genre` wins over `theme`), when the
// Library has it; anything else is no filter.
export function parseFilter(terms: FilterTerms, query: { genre?: string; theme?: string }): FilterTerm | null {
  const find = (list: FilterTerm[], raw: string | undefined) => {
    const id = Number(raw);
    return raw && Number.isInteger(id) ? (list.find((t) => t.id === id) ?? null) : null;
  };
  return find(terms.genres, query.genre) ?? find(terms.themes, query.theme);
}

type Tagged = Pick<LibraryEntry, "genres" | "themes">;

export function carries(game: Tagged, filter: Pick<FilterTerm, "kind" | "id">): boolean {
  return filter.kind === "genre" ? game.genres.some((g) => g.genre_id === filter.id) : game.themes.some((t) => t.theme_id === filter.id);
}

// The ids of the Library's counted games in the filter.
export function filterGameIds(page: Pick<LibraryPage, "games">, filter: FilterTerm): Set<number> {
  return new Set(page.games.filter((g) => carries(g, filter)).map((g) => g.game_id));
}

// The Games view's Library narrowed to the filter: its games, its Upcoming
// ones and the Add-ons of games outside it, each by its own genres or
// themes (a year with none drops off The Down line).
export function filterPage(page: LibraryPage, filter: FilterTerm | null): LibraryPage {
  if (!filter) return page;
  const keep = <T extends Tagged>(list: T[]) => list.filter((g) => carries(g, filter));
  return { ...page, games: keep(page.games), upcoming: keep(page.upcoming), other_add_ons: keep<LibraryOtherAddOn>(page.other_add_ons) };
}

export type WallSort = "az" | "za" | "played" | "most" | "least";

export const WALL_SORTS: { value: WallSort; label: string }[] = [
  { value: "az", label: "A–Z" },
  { value: "za", label: "Z–A" },
  { value: "played", label: "Played first" },
  { value: "most", label: "Most hours" },
  { value: "least", label: "Least hours" },
];

// A–Z unless the address names another.
export function parseSort(raw: string | null | undefined): WallSort {
  return WALL_SORTS.some((s) => s.value === raw) ? (raw as WallSort) : "az";
}

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
const STATE_RANK = { done: 0, played: 1, unplayed: 2 } as const;

type Sortable = Pick<ProgressGame, "game_id" | "title" | "done" | "playtime_minutes">;

// The wall in the sort's order, ties A–Z by title. Played first: completed,
// then played but not finished, then the rest. Least hours: the games with
// Playtime from the fewest hours up, then those without any.
export function sortWall<T extends Sortable>(games: T[], sort: WallSort): T[] {
  const az = (a: T, b: T) => collator.compare(a.title, b.title) || a.game_id - b.game_id;
  const by: Record<WallSort, (a: T, b: T) => number> = {
    az,
    za: (a, b) => -az(a, b),
    played: (a, b) => STATE_RANK[coverState(a)] - STATE_RANK[coverState(b)] || az(a, b),
    most: (a, b) => b.playtime_minutes - a.playtime_minutes || az(a, b),
    least: (a, b) =>
      Number(a.playtime_minutes <= 0) - Number(b.playtime_minutes <= 0) || a.playtime_minutes - b.playtime_minutes || az(a, b),
  };
  return [...games].sort(by[sort]);
}
