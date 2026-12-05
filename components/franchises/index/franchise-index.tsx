import { Suspense } from "react";
import {
  FRANCHISE_SORTS,
  LETTERS,
  type BrowseQuery,
} from "@/lib/franchises/browse";
import { PageHeader } from "@/components/templates/page-header";
import { GamesIndexNav } from "@/components/games/index/games-index-nav";
import { BrowseToolbar } from "@/components/browse/browse-toolbar";
import { NewFranchiseButton } from "@/components/franchises/index/new-franchise-button";
import {
  FranchiseBoxWall,
  FranchiseWallSkeleton,
} from "@/components/franchises/index/franchise-wall";

const numberFormat = new Intl.NumberFormat("en-GB");

// /franchises (design pick: Wall of box sets with the shelf's tag): the
// head with the club's Franchise count and New Franchise for Regulars and
// above, the shared browse toolbar (Find a Franchise, a Starts with grid
// and the sort), then the wall. The wall loads under its own skeleton, so a
// new search, letter or sort answers at once.
export function FranchiseIndex({
  query,
  total,
  canCreate,
}: {
  query: BrowseQuery;
  // Every Franchise in GameDB; null when the read failed.
  total: number | null;
  canCreate: boolean;
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Franchises"
        count={total != null ? numberFormat.format(total) : undefined}
        actions={canCreate && <NewFranchiseButton />}
      />
      <GamesIndexNav current="franchises" />
      <BrowseToolbar
        search={{
          id: "franchise-search",
          label: "Find a Franchise",
          placeholder: "Find a Franchise",
          defaultValue: query.q,
        }}
        filters={[
          {
            param: "letter",
            label: "Starts with",
            layout: "grid",
            options: LETTERS.map((l) => ({
              value: l,
              label: l,
              ariaLabel:
                l === "#"
                  ? "Names not starting with a letter"
                  : `Starting with ${l}`,
            })),
          },
        ]}
        sort={{
          param: "sort",
          options: FRANCHISE_SORTS.map(([value, label]) => ({ value, label })),
          defaultValue: "az",
        }}
      />
      <div data-slot="franchise-body" className="min-w-0">
        <Suspense
          key={JSON.stringify(query)}
          fallback={<FranchiseWallSkeleton />}
        >
          <FranchiseBoxWall query={query} />
        </Suspense>
      </div>
    </div>
  );
}
