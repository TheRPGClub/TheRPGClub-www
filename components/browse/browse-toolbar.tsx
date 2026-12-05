"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  activeFilterCount,
  browseHref,
  clearFilters,
  filterSummary,
  setQuery,
  setSort,
  toggleFilter,
  type BrowseToolbarProps,
} from "@/lib/browse/toolbar";
import { BrowseSearch } from "@/components/browse/browse-search";
import { BrowseFilter } from "@/components/browse/browse-filter";
import { BrowseSort } from "@/components/browse/browse-sort";

// The one toolbar every GameDB index opens with: the search at the left and
// the route's Filter and Sort popovers at the right. The address is the
// state, so a search, a filter and a sort all survive one another.
export function BrowseToolbar({ search, filters = [], sort }: BrowseToolbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const urlParams = useSearchParams();
  const params = new URLSearchParams(urlParams.toString());
  const active = activeFilterCount(params, filters);
  const searchParam = search.param ?? "q";

  // A filter, a sort or a clear keeps the scroll where it is.
  const navigate = (next: URLSearchParams) =>
    router.push(browseHref(pathname, next), { scroll: false });

  return (
    <div
      data-slot="browse-toolbar"
      data-active={active > 0}
      className="flex flex-wrap items-center gap-3.5"
    >
      <BrowseSearch
        config={search}
        onQueryChange={(value) =>
          router.push(browseHref(pathname, setQuery(params, searchParam, value)))
        }
      />
      <div className="ml-auto flex w-full items-center justify-end gap-2.5 sm:w-auto">
        {filters.length > 0 && (
          <BrowseFilter
            sections={filters}
            params={params}
            active={active > 0}
            summary={filterSummary(params, filters)}
            onToggle={(section, value) => navigate(toggleFilter(params, section, value))}
            onClear={() => navigate(clearFilters(params, filters))}
          />
        )}
        {sort && (
          <BrowseSort
            sort={sort}
            params={params}
            onSelect={(value) => navigate(setSort(params, sort, value))}
          />
        )}
      </div>
    </div>
  );
}
