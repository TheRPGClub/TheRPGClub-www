"use client";

import { useState } from "react";
import { WALL_SORTS, type FilterTerms, type WallSort } from "@/lib/libraries/filter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";
import { TermChips } from "@/components/libraries/filter/term-chips";

// The strip over a Library's games (design pick "Toolbar", moved down to the
// wall by the owner): Genres | Themes, the chips that filter the games
// below, how many are shown, and, over the Progress wall, its sort. The
// Radial and its list filter the same way; this is where the filter is
// changed or cleared and the wall sorted. Phones put the chips on a row of
// their own under the switch and the sort.
export function LibraryWallToolbar({
  terms,
  shown,
  total,
  sorting = false,
}: {
  terms: FilterTerms;
  shown: number;
  total: number;
  sorting?: boolean;
}) {
  const { current, sort, setSort } = useLibraryFilter();
  const opensOn = current?.startsWith("theme") || terms.genres.length === 0 ? "themes" : "genres";
  // The side picked here, until the filter changes elsewhere (a Radial
  // arc on Themes): then the side that shows it.
  const [pick, setPick] = useState<{ kind: "genres" | "themes"; at: string | null }>({ kind: opensOn, at: current });
  const kind = pick.at === current || current === null ? pick.kind : opensOn;
  const setKind = (next: "genres" | "themes") => setPick({ kind: next, at: current });
  const both = terms.genres.length > 0 && terms.themes.length > 0;
  if (terms.genres.length === 0 && terms.themes.length === 0 && !sorting) return null;

  return (
    <div data-slot="library-wall-toolbar" className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:flex-nowrap sm:items-start">
      {both && (
        <ToggleGroup
          aria-label="Filter by"
          variant="outline"
          size="sm"
          spacing={0}
          value={[kind]}
          onValueChange={(next) => next[0] && setKind(next[0] as "genres" | "themes")}
          className="shrink-0"
        >
          <ToggleGroupItem value="genres" className="px-3">Genres</ToggleGroupItem>
          <ToggleGroupItem value="themes" className="px-3">Themes</ToggleGroupItem>
        </ToggleGroup>
      )}
      <div className="order-last w-full min-w-0 sm:order-none sm:w-auto sm:flex-1">
        <TermChips terms={terms[kind]} label={kind === "genres" ? "Genre" : "Theme"} />
      </div>
      <p
        data-slot="library-wall-count"
        aria-live="polite"
        className="font-label shrink-0 text-[0.78rem] leading-8 font-bold tracking-[0.08em] whitespace-nowrap text-faint-foreground max-sm:hidden"
      >
        <b className="font-extrabold text-foreground">{shown}</b> of {total} games
      </p>
      {sorting && (
        <div className="flex shrink-0 items-center gap-2 max-sm:ml-auto">
          <span id="library-wall-sort" className="font-label text-[0.74rem] font-bold tracking-[0.08em] text-faint-foreground">
            Sort
          </span>
          <Select items={Object.fromEntries(WALL_SORTS.map((s) => [s.value, s.label]))} value={sort} onValueChange={(v) => v && setSort(v as WallSort)}>
            <SelectTrigger variant="search" aria-labelledby="library-wall-sort" className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {WALL_SORTS.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
}
