"use client";

import { sortWall } from "@/lib/libraries/filter";
import type { ProgressWallGroup } from "@/lib/progress/kit";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { ProgressWall } from "@/components/progress/progress-wall";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";

// The Progress tab's wall in the toolbar's sort (A–Z unless the address
// names another): the toolbar above it holds the filter and the sort.
export function LibraryWallSection({ group, marks }: { group: ProgressWallGroup; marks: boolean }) {
  const { sort } = useLibraryFilter();
  return (
    <>
      <ProgressLegend marks={marks} />
      <ProgressWall groups={[{ ...group, games: sortWall(group.games, sort) }]} />
    </>
  );
}
