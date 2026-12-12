import { apiFetch } from "@/lib/api";
import type { ApiCollection, ApiSingle } from "@/lib/api/types";
import { indexApiPath, type IndexQuery, type LibraryTile } from "./index";
import type { LibraryCommunity, LibraryKind, LibraryPage, LibraryProgress, LibraryRole } from "./types";

// Server-side reads for /platforms/:id and /companies/:id. Never cached:
// the API reads the Library fresh (it holds today's Upcoming line).

export type LibraryRead = { status: "ok"; page: LibraryPage } | { status: "missing" };

function basePath(kind: LibraryKind, id: number): string {
  return `/api/v1/${kind === "platform" ? "platforms" : "companies"}/${id}`;
}

function roleQuery(kind: LibraryKind, role: LibraryRole, extra?: Record<string, string>): string {
  const params = new URLSearchParams(extra);
  if (kind === "company") params.set("role", role);
  const query = params.toString();
  return query ? `?${query}` : "";
}

// The Library's Games view, or "missing" for an unknown id. Any other
// failure throws to the route's error boundary.
export async function fetchLibrary(kind: LibraryKind, id: number, role: LibraryRole): Promise<LibraryRead> {
  const res = await apiFetch(`${basePath(kind, id)}/library${roleQuery(kind, role)}`, { cache: "no-store" });
  if (res.status === 404) return { status: "missing" };
  if (!res.ok) throw new Error(`The ${kind === "platform" ? "Platform" : "Company"} couldn't be loaded (HTTP ${res.status}).`);
  return { status: "ok", page: ((await res.json()) as ApiSingle<LibraryPage>).data };
}

// A member's Library Progress (the viewer's without `userId`), or null when
// the `library_progress` Feature is closed to the viewer (the API's 404) or
// the read fails: the page then goes without the Progress tab and its marks
// rather than failing.
export async function fetchLibraryProgress(
  kind: LibraryKind,
  id: number,
  role: LibraryRole,
  userId?: string,
): Promise<LibraryProgress | null> {
  const query = roleQuery(kind, role, userId ? { user_id: userId } : undefined);
  try {
    const res = await apiFetch(`${basePath(kind, id)}/progress${query}`, { cache: "no-store" });
    if (!res.ok) return null;
    return ((await res.json()) as ApiSingle<LibraryProgress>).data;
  } catch {
    return null;
  }
}

// The club's side of the Progress tab (the members leaderboard, the club
// meter and who completed each game), narrowed to a genre's or theme's
// games when filtered, or null when it can't be read: the tab then goes
// without the leaderboard and the wall's marks.
export async function fetchLibraryCommunity(
  kind: LibraryKind,
  id: number,
  role: LibraryRole,
  filter: { kind: "genre" | "theme"; id: number } | null = null,
): Promise<LibraryCommunity | null> {
  const query = roleQuery(kind, role, filter ? { [`${filter.kind}_id`]: String(filter.id) } : undefined);
  try {
    const res = await apiFetch(`${basePath(kind, id)}/progress/members${query}`, { cache: "no-store" });
    if (!res.ok) return null;
    return ((await res.json()) as ApiSingle<LibraryCommunity>).data;
  } catch {
    return null;
  }
}

export interface LibraryHolder {
  name: string;
  // IGDB's short Platform name ("PS4"); null for a Company or none.
  abbreviation: string | null;
}

// The Platform's or Company's name (and a Platform's short name) from the
// API's cached taxonomy read, or null when it fails: the page title and the
// Games view's key ("Completed on PS4").
export async function fetchLibraryHolder(kind: LibraryKind, id: number): Promise<LibraryHolder | null> {
  try {
    const res = await apiFetch(basePath(kind, id));
    if (!res.ok) return null;
    const data = ((await res.json()) as ApiSingle<Record<string, unknown>>).data;
    const name = kind === "platform" ? data.platform_name : data.name;
    if (typeof name !== "string") return null;
    const abbreviation = kind === "platform" && typeof data.platform_abbreviation === "string" ? data.platform_abbreviation : null;
    return { name, abbreviation: abbreviation || null };
  } catch {
    return null;
  }
}

export const INDEX_PER = 48;

export interface LibraryTilePage {
  tiles: LibraryTile[];
  // Every Platform or Company the query matches.
  total: number;
  pages: number;
}

// A page of the /platforms or /companies index (api#544), or null when the
// read fails: the wall then says so rather than failing the page. Never
// cached: the tiles carry the viewer's Progress.
export async function fetchLibraryTiles(kind: LibraryKind, query: IndexQuery, per = INDEX_PER): Promise<LibraryTilePage | null> {
  try {
    const res = await apiFetch(indexApiPath(kind, query, per), { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as ApiCollection<LibraryTile>;
    return { tiles: body.data, total: body.meta?.count ?? body.data.length, pages: body.meta?.pages ?? 1 };
  } catch {
    return null;
  }
}

// The index's head: how many Platforms (or Companies in the role) have
// games, and the biggest Library's game count, the meters' scale. One
// one-tile read on Most games; null when it fails.
export async function fetchIndexHead(kind: LibraryKind, role: LibraryRole | null): Promise<{ total: number; biggest: number } | null> {
  const read = await fetchLibraryTiles(kind, { q: "", sort: "games", role, page: 1 }, 1);
  return read && { total: read.total, biggest: read.tiles[0]?.games_count ?? 0 };
}
