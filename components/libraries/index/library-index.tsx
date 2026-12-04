import { Suspense } from "react";
import { DEFAULT_ROLE, LIBRARY_ROLES } from "@/lib/libraries/page";
import { indexHref, INDEX_PATH, INDEX_SORTS, INDEX_TITLE, keptParams, type IndexQuery } from "@/lib/libraries/index";
import type { LibraryKind } from "@/lib/libraries/types";
import { PageHeader } from "@/components/templates/page-header";
import { GamesIndexNav } from "@/components/games/index/games-index-nav";
import { IndexSearch } from "@/components/templates/index-search";
import { UrlToggle } from "@/components/templates/url-toggle";
import { LibraryWall, LibraryWallSkeleton } from "@/components/libraries/index/library-wall";

const numberFormat = new Intl.NumberFormat("en-GB");

const FIND: Record<LibraryKind, string> = { platform: "Find a Platform", company: "Find a Company" };

// /platforms and /companies (design pick: Name plate, without the pin
// button or the letter rail): the head with how many have games, the
// tools (the search, a Company index's Games role, the sort), then the
// wall of name plates under its own skeleton, so a new search, role or
// sort answers at once. Pinning is the sidebar's job.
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
  const role = query.role ?? DEFAULT_ROLE;
  return (
    <div className="space-y-6">
      <PageHeader title={INDEX_TITLE[kind]} count={total != null ? numberFormat.format(total) : undefined} />
      <GamesIndexNav current={kind === "platform" ? "platforms" : "companies"} />
      <div data-slot="library-toolbar" className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <IndexSearch
          q={query.q}
          href={indexHref(kind, query)}
          path={INDEX_PATH[kind]}
          kept={keptParams(kind, query)}
          label={FIND[kind]}
          id={`${kind}-search`}
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5 max-sm:w-full sm:ml-auto">
          {kind === "company" && (
            <UrlToggle
              id="company-role"
              label="Games"
              value={role}
              size="lg"
              className="max-sm:w-full max-sm:justify-between"
              options={LIBRARY_ROLES.map((r) => ({ ...r, href: indexHref(kind, { ...query, role: r.value, page: 1 }) }))}
            />
          )}
          <UrlToggle
            id={`${kind}-sort`}
            label="Sort"
            value={query.sort}
            size="lg"
            className="max-sm:w-full max-sm:justify-between"
            options={INDEX_SORTS.map((s) => ({ ...s, href: indexHref(kind, { ...query, sort: s.value, page: 1 }) }))}
          />
        </div>
      </div>
      <Suspense key={JSON.stringify(query)} fallback={<LibraryWallSkeleton label={INDEX_TITLE[kind]} />}>
        <LibraryWall kind={kind} query={query} biggest={biggest} />
      </Suspense>
    </div>
  );
}
