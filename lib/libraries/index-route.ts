import { fetchIndexHead } from "./fetch";
import { parseIndexQuery, type IndexQuery } from "./index";
import type { LibraryKind } from "./types";

// What /platforms and /companies read (spec api#539, ticket www#282):
// members-only (the protected layout) and part of GameDB, with no Feature
// of their own (each tile's "You" line follows `library_progress`, which
// the API decides). Search (`q`), sort (`sort`), a Company index's role
// (`role`) and page (`page`) live in the URL.

export interface LibraryIndexProps {
  kind: LibraryKind;
  query: IndexQuery;
  total: number | null;
  biggest: number | null;
}

export async function loadLibraryIndex(
  kind: LibraryKind,
  searchParams: Promise<Record<string, string | string[] | undefined>>,
): Promise<LibraryIndexProps> {
  const query = parseIndexQuery(kind, await searchParams);
  const head = await fetchIndexHead(kind, query.role);
  return { kind, query, total: head?.total ?? null, biggest: head?.biggest ?? null };
}
