import { notFound } from "next/navigation";
import { getFeatures } from "@/lib/session";
import { fetchLibrary, fetchLibraryHolder, fetchLibraryProgress } from "./fetch";
import { KIND_LABEL, parseRole, type LibraryViewKey } from "./page";
import type { LibraryKind, LibraryPage, LibraryProgress } from "./types";

// What /platforms/:id and /companies/:id read (spec api#539): members-only
// (the protected layout), part of GameDB rather than a Feature. The Library
// in its role (Company pages, `?role=`, Developed by default), and the
// viewer's Library Progress for everyone the `library_progress` Feature is
// open to: it marks the Games view's covers and opens the Progress tab
// (`?view=progress`: the viewer's meters and covers, www#280).

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export interface LibraryRouteProps {
  page: LibraryPage;
  view: LibraryViewKey;
  // IGDB's short Platform name ("PS4"), for the key; null for a Company.
  abbreviation: string | null;
  progress: { yours: LibraryProgress; preview: boolean } | null;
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
  const [read, yours, holder] = await Promise.all([
    fetchLibrary(kind, id, role),
    progressOpen ? fetchLibraryProgress(kind, id, role) : null,
    kind === "platform" ? fetchLibraryHolder(kind, id) : null,
  ]);
  if (read.status === "missing") notFound();
  const view: LibraryViewKey = first(query.view) === "progress" && yours ? "progress" : "games";
  return {
    page: read.page,
    view,
    abbreviation: holder?.abbreviation ?? null,
    progress: yours && { yours, preview: features.preview("library_progress") },
  };
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
