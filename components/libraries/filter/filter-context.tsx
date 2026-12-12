"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { filterKey, parseSort, type FilterKind, type WallSort } from "@/lib/libraries/filter";

// The Library page's genre or theme filter and wall sort, read from the
// address. Picking a genre or theme (anywhere on the page) is a navigation:
// the leaderboard comes back ranked by it. The sort only reorders the wall
// here, so it rewrites the address in place. `pending` dims what the next
// filter will replace.
interface LibraryFilterState {
  // "genre-23", or null for the whole Library.
  current: string | null;
  sort: WallSort;
  pending: boolean;
  // Picks the genre or theme, or clears it when it is the one picked.
  toggle: (term: { kind: FilterKind; id: number } | null) => void;
  setSort: (sort: WallSort) => void;
}

const LibraryFilterContext = createContext<LibraryFilterState | null>(null);

// `current` is the filter the page was drawn with (the server's reading of
// the address: a genre the Library lacks is none).
export function LibraryFilterProvider({ current, children }: { current: string | null; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  // The sort lives here once changed: the address is rewritten in place, so
  // each change reads the address afresh rather than the params it was
  // drawn with.
  const [sort, setSortState] = useState<WallSort>(() => parseSort(params.get("sort")));
  const now = () => new URLSearchParams(window.location.search);
  const href = (next: URLSearchParams) => `${pathname}${next.size > 0 ? `?${next}` : ""}`;

  const toggle: LibraryFilterState["toggle"] = (term) => {
    const next = now();
    next.delete("genre");
    next.delete("theme");
    if (term && filterKey(term.kind, term.id) !== current) next.set(term.kind, String(term.id));
    startTransition(() => router.push(href(next), { scroll: false }));
  };
  const setSort = (picked: WallSort) => {
    setSortState(picked);
    const next = now();
    if (picked === "az") next.delete("sort");
    else next.set("sort", picked);
    window.history.replaceState(window.history.state, "", href(next));
  };

  return (
    <LibraryFilterContext.Provider value={{ current, sort, pending, toggle, setSort }}>
      {children}
    </LibraryFilterContext.Provider>
  );
}

// The page's filter, or a still one outside a provider (a member's meters
// drawn elsewhere): nothing picked, nothing to pick.
export function useLibraryFilter(): LibraryFilterState {
  return useContext(LibraryFilterContext) ?? { current: null, sort: "az", pending: false, toggle: () => {}, setSort: () => {} };
}

// What the next filter replaces (the leaderboard, the wall, the line),
// dimmed while it loads.
// `slot` names the box for the Themes when it is a section of its own.
export function FilterPending({ children, className, slot }: { children: ReactNode; className?: string; slot?: string }) {
  const { pending } = useLibraryFilter();
  return (
    <div
      data-slot={slot ?? "library-filter-pending"}
      data-pending={pending || undefined}
      aria-busy={pending || undefined}
      className={cn("transition-opacity duration-200 data-pending:opacity-55", className)}
    >
      {children}
    </div>
  );
}
