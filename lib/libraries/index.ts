import { DEFAULT_ROLE, LIBRARY_ROLES, yearSpan } from "./page";
import type { LibraryKind, LibraryRole } from "./types";

// The /platforms and /companies indexes (spec api#539, ticket www#282):
// their URLs and their tiles as GET /api/v1/platforms/browse and
// /companies/browse?role= send them (api#544), and the Name plate tile's
// shape (design pick www#277): a 4x2 grid of covers, a notched meter against
// the biggest Library, the games and years, "You x/y". Client-safe.

export const INDEX_PATH: Record<LibraryKind, string> = { platform: "/platforms", company: "/companies" };

export const INDEX_TITLE: Record<LibraryKind, string> = { platform: "Platforms", company: "Companies" };

// A Platform or Company on the index.
export interface LibraryTile {
  id: number;
  name: string;
  // IGDB's short Platform name; null for a Company.
  abbreviation: string | null;
  // Out already, Add-ons aside (a Company: in the asked role).
  games_count: number;
  upcoming_count: number;
  add_ons_count: number;
  // Over the counted games; null when there are none.
  first_year: number | null;
  latest_year: number | null;
  // Up to eight counted games with a cover, the most members completed
  // first, then newest.
  covers: { game_id: number; title: string; cover_url: string }[];
  // The viewer's completed counted games and those played but not finished
  // (Playtime, no Completion); only where `library_progress` is open to them.
  progress?: { done: number; played: number; total: number };
}

export type IndexSort = "games" | "az";

// Most games first: the big Libraries lead (the picked sketch's order).
export const DEFAULT_SORT: IndexSort = "games";

export const INDEX_SORTS: readonly { value: IndexSort; label: string }[] = [
  { value: "az", label: "A–Z" },
  { value: "games", label: "Most games" },
];

export interface IndexQuery {
  q: string;
  sort: IndexSort;
  // A Company index's role; null on /platforms.
  role: LibraryRole | null;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// The URL's query, with anything the API would refuse dropped rather than
// failing the page.
export function parseIndexQuery(kind: LibraryKind, params: RawParams): IndexQuery {
  const sort = first(params.sort);
  const role = first(params.role);
  const page = parseInt(first(params.page) ?? "1", 10);
  return {
    q: (first(params.q) ?? "").trim(),
    sort: sort === "az" || sort === "games" ? sort : DEFAULT_SORT,
    role: kind === "company" ? (LIBRARY_ROLES.find((r) => r.value === role)?.value ?? DEFAULT_ROLE) : null,
    page: Number.isFinite(page) && page > 1 ? page : 1,
  };
}

// The index's URL: each part left out when it says nothing (Most games,
// Developed and page one stay bare). The search comes first, as the shared
// search field writes it.
export function indexHref(kind: LibraryKind, query: Partial<IndexQuery>): string {
  return INDEX_PATH[kind] + queryString(keptParams(kind, query), query.q, query.page);
}

// The parts a new search keeps: the sort and a Company's role.
export function keptParams(kind: LibraryKind, query: Partial<IndexQuery>): Record<string, string> {
  const kept: Record<string, string> = {};
  if (query.sort && query.sort !== DEFAULT_SORT) kept.sort = query.sort;
  if (kind === "company" && query.role && query.role !== DEFAULT_ROLE) kept.role = query.role;
  return kept;
}

function queryString(kept: Record<string, string>, q?: string, page?: number): string {
  const ps = new URLSearchParams();
  if (q?.trim()) ps.set("q", q.trim());
  for (const [key, value] of Object.entries(kept)) ps.set(key, value);
  if (page && page > 1) ps.set("page", String(page));
  return ps.size ? `?${ps}` : "";
}

// The API read's path for a page of tiles.
export function indexApiPath(kind: LibraryKind, query: IndexQuery, per: number): string {
  const ps = new URLSearchParams({ sort: query.sort, page: String(query.page), per: String(per) });
  if (query.q) ps.set("q", query.q);
  if (kind === "company") ps.set("role", query.role ?? DEFAULT_ROLE);
  return `/api/v1/${kind === "platform" ? "platforms" : "companies"}/browse?${ps}`;
}

const NOUN: Record<LibraryKind, [string, string]> = { platform: ["Platform", "Platforms"], company: ["Company", "Companies"] };

// What an empty wall says, and the way back: a page past the end goes to
// page one, an empty search to the whole index.
export function emptyIndex(kind: LibraryKind, query: IndexQuery): { text: string; action: { href: string; label: string } | null } {
  const [one, many] = NOUN[kind];
  if (query.page > 1)
    return { text: `Page ${query.page} is past the last page.`, action: { href: indexHref(kind, { ...query, page: 1 }), label: "Go to page 1" } };
  if (query.q)
    return {
      text: `No ${one} matches “${query.q}”.`,
      action: { href: indexHref(kind, { sort: query.sort, role: query.role }), label: `Show every ${one}` },
    };
  return { text: `No ${many} with games in GameDB yet.`, action: null };
}

// The meter's notch: the fewest games a notch can stand for while the
// biggest Library stays within 40 notches (one notch per 5 games on the
// Platforms; one per game when the biggest is small, as most Companies are).
const STEPS = [1, 5, 10, 25, 50, 100, 250];
const MOST_NOTCHES = 40;

export function notchStep(biggest: number): number {
  return STEPS.find((step) => Math.ceil(biggest / step) <= MOST_NOTCHES) ?? STEPS.at(-1)!;
}

export interface TileMeter {
  // Notches in this Library's meter and in the biggest one's, in steps of
  // games: fractional when the last notch is partial (101 games at 5 a
  // notch draw 20 and a fifth).
  notches: number;
  scale: number;
  // The meter's length, 0-100% of the tile.
  width: number;
  // The viewer's completed part, 0-100% of the meter; null without Progress.
  fill: number | null;
  // Their played-not-finished part, right after it; null without Progress.
  played: number | null;
}

// A tile's meter, measured against the biggest Library in the index (in the
// role) so tiles compare; null for a Library with nothing counted yet. Its
// length follows the games count exactly, so 101 of 101 reads full.
export function tileMeter(tile: Pick<LibraryTile, "games_count" | "progress">, biggest: number): TileMeter | null {
  if (tile.games_count <= 0) return null;
  const most = Math.max(biggest, tile.games_count);
  const step = notchStep(most);
  const done = tile.progress ? Math.min(Math.max(tile.progress.done, 0), tile.games_count) : null;
  const played = tile.progress && done !== null ? Math.min(Math.max(tile.progress.played, 0), tile.games_count - done) : null;
  return {
    notches: tile.games_count / step,
    scale: most / step,
    width: (tile.games_count / most) * 100,
    fill: done === null ? null : (done / tile.games_count) * 100,
    played: played === null ? null : (played / tile.games_count) * 100,
  };
}

// "101 games · 1998–2026"; a Library with nothing counted names what it
// holds instead ("2 Upcoming", "3 Add-ons").
export function tileLine(tile: LibraryTile): string[] {
  const games = `${tile.games_count} ${tile.games_count === 1 ? "game" : "games"}`;
  if (tile.games_count === 0) {
    const held = [
      tile.upcoming_count > 0 && `${tile.upcoming_count} Upcoming`,
      tile.add_ons_count > 0 && `${tile.add_ons_count} ${tile.add_ons_count === 1 ? "Add-on" : "Add-ons"}`,
    ].filter((part): part is string => !!part);
    return held.length ? held : [games];
  }
  const years = yearSpan(tile);
  return years ? [games, years] : [games];
}

// How the grid holds the covers it has, always filling its 4x2 frame: eight
// across two rows; five as one big cover (four cells, the same 3:4) beside
// four small; two to four as two big ones; one big beside a plain block;
// none, a plain block. Extra covers wait for the page itself.
export type CoverLayout = 8 | 5 | 2 | 1 | 0;

export function coverLayout(count: number): CoverLayout {
  if (count >= 8) return 8;
  if (count >= 5) return 5;
  if (count >= 2) return 2;
  return count >= 1 ? 1 : 0;
}

// The name's size step: long names set smaller (and may take two lines)
// rather than lose their end ("Square Enix Product Development Division 9").
export function nameLength(name: string): "short" | "long" | "longer" {
  if (name.length <= 14) return "short";
  return name.length <= 22 ? "long" : "longer";
}
