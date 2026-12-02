import { notFound } from "next/navigation";
import { getFeatures } from "@/lib/session";
import { fetchLibrary, fetchLibraryCommunity, fetchLibraryHolder, fetchLibraryProgress } from "./fetch";
import { KIND_LABEL, parseRole, type LibraryViewKey } from "./page";
import type { LibraryCommunity, LibraryKind, LibraryPage, LibraryProgress } from "./types";

// What /platforms/:id and /companies/:id read (spec api#539): members-only
// (the protected layout), part of GameDB rather than a Feature. The Library
// in its role (Company pages, `?role=`, Developed by default), and the
// viewer's Library Progress for everyone the `library_progress` Feature is
// open to: it marks the Games view's covers and opens the Progress tab
// (`?view=progress`: the viewer's meters and covers, www#280, then the
// club's leaderboard and who completed what, www#281). `&member=<user id>`
// swaps the meters and covers to that member's.

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export interface LibraryRouteProps {
  page: LibraryPage;
  view: LibraryViewKey;
  // IGDB's short Platform name ("PS4"), for the key; null for a Company.
  abbreviation: string | null;
  progress: LibraryRouteProgress | null;
}

export interface LibraryRouteProgress {
  yours: LibraryProgress;
  // The member pressed on the leaderboard, when not the viewer.
  theirs: LibraryProgress | null;
  // Null off the Progress view, or when the club's read fails.
  community: LibraryCommunity | null;
  preview: boolean;
}

export function libraryId(raw: string): number {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) notFound();
  return id;
}

export async function libraryTitle(kind: LibraryKind, rawId: string): Promise<string> {
  const holder = await fetchLibraryHolder(kind, libraryId(rawId));
  return holder ? `${holder.name} (${KIND_LABEL[kind]})` : KIND_LABEL[kind];
}

export async function loadLibraryRoute(kind: LibraryKind, rawId: string, searchParams: SearchParams): Promise<LibraryRouteProps> {
  const id = libraryId(rawId);
  const [query, features] = await Promise.all([searchParams, getFeatures()]);
  const role = parseRole(first(query.role));
  const progressOpen = features.canOpen("library_progress");
  // The Progress view's reads go out with the rest, then drop if the
  // viewer's own Progress is closed or fails (the page stays on Games).
  const wantsProgress = progressOpen && first(query.view) === "progress";
  const member = wantsProgress ? first(query.member) : undefined;
  const [read, yours, holder, club, memberProgress] = await Promise.all([
    fetchLibrary(kind, id, role),
    progressOpen ? fetchLibraryProgress(kind, id, role) : null,
    kind === "platform" ? fetchLibraryHolder(kind, id) : null,
    wantsProgress ? fetchLibraryCommunity(kind, id, role) : null,
    member ? fetchLibraryProgress(kind, id, role, member) : null,
  ]);
  if (read.status === "missing") notFound();
  const view: LibraryViewKey = wantsProgress && yours ? "progress" : "games";
  const community = view === "progress" ? club : null;
  // The viewer's own id in `member` is just their own meters.
  const theirs = view === "progress" && member && member !== yours?.user_id ? memberProgress : null;
  return {
    page: read.page,
    view,
    abbreviation: holder?.abbreviation ?? null,
    progress: yours && { yours, theirs, community, preview: features.preview("library_progress") },
  };
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
