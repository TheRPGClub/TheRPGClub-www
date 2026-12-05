import { Suspense } from "react";
import { DEFAULT_ROLE, LIBRARY_ROLES } from "@/lib/libraries/page";
import { DEFAULT_SORT, INDEX_SORTS, INDEX_TITLE, type IndexQuery } from "@/lib/libraries/index";
import type { LibraryKind } from "@/lib/libraries/types";
import { PageHeader } from "@/components/templates/page-header";
import { GamesIndexNav } from "@/components/games/index/games-index-nav";
import { BrowseToolbar } from "@/components/browse/browse-toolbar";
import { LibraryWall, LibraryWallSkeleton } from "@/components/libraries/index/library-wall";

const numberFormat = new Intl.NumberFormat("en-GB");

const FIND: Record<LibraryKind, string> = { platform: "Find a Platform", company: "Find a Company" };

// /platforms and /companies (design pick: Name plate, without the pin
// button or the letter rail): the head with how many have games, the shared
// browse toolbar (the search, a Company index's Games role and the sort),
// then the wall of name plates under its own skeleton, so a new search,
// role or sort answers at once. Pinning is the sidebar's job.
export function LibraryIndex({
  kind,
  query,
  total,
  biggest,
}: {
  kind: LibraryKind;
  query: IndexQuery;
  // In the index (a Company's: in the role); null when the read failed.
  total: number | null;
  biggest: number | null;
}) {
  return (
    <div className="space-y-6">
      <PageHeader title={INDEX_TITLE[kind]} count={total != null ? numberFormat.format(total) : undefined} />
      <GamesIndexNav current={kind === "platform" ? "platforms" : "companies"} />
      <BrowseToolbar
        search={{
          id: `${kind}-search`,
          label: FIND[kind],
          placeholder: FIND[kind],
          defaultValue: query.q,
        }}
        filters={
          kind === "company"
            ? [{ param: "role", label: "Games", options: LIBRARY_ROLES, defaultValue: DEFAULT_ROLE }]
            : undefined
        }
        sort={{ param: "sort", options: [...INDEX_SORTS], defaultValue: DEFAULT_SORT }}
      />
      <Suspense key={JSON.stringify(query)} fallback={<LibraryWallSkeleton label={INDEX_TITLE[kind]} />}>
        <LibraryWall kind={kind} query={query} biggest={biggest} />
      </Suspense>
    </div>
  );
}
