import type { ReactNode } from "react";
import { fetchLibraryTiles } from "@/lib/libraries/fetch";
import { emptyIndex, indexHref, INDEX_TITLE, type IndexQuery } from "@/lib/libraries/index";
import type { LibraryKind } from "@/lib/libraries/types";
import { ButtonLink } from "@/components/ui/button";
import { ListPagination } from "@/components/list-pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { NameplateTile } from "@/components/libraries/index/nameplate-tile";

const WALL = "grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 min-[110rem]:grid-cols-4";

// The wall of name plates: a page of the index under its search, sort and
// (Companies) role, then the page numbers. `biggest` is the biggest
// Library in the index, the meters' scale; unknown, the page's own biggest
// stands in. An empty search offers the whole index back; a page past the
// end offers page one.
export async function LibraryWall({ kind, query, biggest }: { kind: LibraryKind; query: IndexQuery; biggest: number | null }) {
  const result = await fetchLibraryTiles(kind, query);
  if (!result) return <Empty>Couldn&apos;t load the {INDEX_TITLE[kind]}. Try again in a moment.</Empty>;
  if (result.tiles.length === 0) {
    const empty = emptyIndex(kind, query);
    return (
      <Empty>
        {empty.text}
        {empty.action && (
          <ButtonLink href={empty.action.href} variant="outline" size="sm" className="mt-4">
            {empty.action.label}
          </ButtonLink>
        )}
      </Empty>
    );
  }
  const scale = biggest ?? Math.max(...result.tiles.map((t) => t.games_count));
  return (
    <div className="space-y-8">
      <ul data-slot="library-wall" className={WALL}>
        {result.tiles.map((tile) => (
          <li key={tile.id} className="min-w-0">
            <NameplateTile kind={kind} tile={tile} biggest={scale} role={query.role} />
          </li>
        ))}
      </ul>
      <ListPagination
        currentPage={query.page}
        totalPages={result.pages}
        buildHref={(page) => indexHref(kind, { ...query, page })}
      />
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <div data-slot="shelf-empty" className="flex flex-col items-center rounded-md border border-dashed border-border-strong px-4 py-12 text-center text-dim-foreground">
      {children}
    </div>
  );
}

// The wall while a page of it loads: name-plate shaped blocks.
export function LibraryWallSkeleton({ label }: { label: string }) {
  return (
    <ul aria-busy="true" aria-label={`Loading ${label}`} className={WALL}>
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i} className="space-y-3">
          <Skeleton variant="card" className="aspect-[3/2] w-full" />
          <Skeleton variant="text" className="h-2.5 w-2/3" />
          <Skeleton variant="text" className="h-3 w-full" />
        </li>
      ))}
    </ul>
  );
}
