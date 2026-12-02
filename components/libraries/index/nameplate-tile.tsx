import Link from "next/link";
import { libraryHref } from "@/lib/libraries/page";
import { nameLength, tileLine, tileMeter, type LibraryTile } from "@/lib/libraries/index";
import type { LibraryKind, LibraryRole } from "@/lib/libraries/types";
import { CountLine } from "@/components/franchises/index/count-line";
import { LibraryMeter } from "@/components/libraries/index/library-meter";
import { NameplateCovers } from "@/components/libraries/index/nameplate-covers";

// Name sizes against the tile's width, so a phone's full-width tile and a
// desktop third set alike; long names step down and may take two lines.
const NAME_SIZE = {
  short: "truncate text-[11.5cqi]",
  long: "truncate text-[9cqi]",
  longer: "line-clamp-2 text-[7.5cqi] text-balance",
} as const;

// A Platform or Company on its index (design pick: Name plate): the 4x2
// grid of covers with the name across its lower half on a scrim, the
// notched meter against the biggest Library, then "101 games · 1998–2026"
// and, where Library Progress is open to the viewer, "You 4/101" (faint at
// 0). The whole tile is the link to the Library (a Company's in the
// index's role). Hovered or focused, the grid takes a yellow outline and
// the name the yellow.
export function NameplateTile({
  kind,
  tile,
  biggest,
  role,
}: {
  kind: LibraryKind;
  tile: LibraryTile;
  biggest: number;
  role: LibraryRole | null;
}) {
  const size = nameLength(tile.name);
  const you = tile.progress;
  return (
    <Link
      href={libraryHref(kind, tile.id, { role })}
      data-slot="library-tile"
      className="group/tile @container block min-w-0 outline-none"
    >
      <div
        data-slot="library-tile-grid"
        className="relative grid aspect-[3/2] grid-cols-4 grid-rows-2 gap-0.5 overflow-hidden bg-background outline-offset-3 group-hover/tile:outline-2 group-hover/tile:outline-highlight group-focus-visible/tile:outline-2 group-focus-visible/tile:outline-highlight"
      >
        <NameplateCovers covers={tile.covers} />
        <span
          aria-hidden
          data-slot="library-tile-scrim"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_42%,rgb(0_0_0/0.55)_62%,rgb(0_0_0/0.9)_100%)]"
        />
        <span data-slot="library-tile-plate" className="absolute inset-x-3 bottom-2.5 z-1 flex items-center">
          <h3
            data-slot="library-tile-name"
            data-length={size}
            className={`font-headline min-w-0 leading-[0.92] text-white [text-shadow:0_2px_8px_rgb(0_0_0/0.6)] transition-colors group-hover/tile:text-highlight group-focus-visible/tile:text-highlight ${NAME_SIZE[size]}`}
          >
            {tile.name}
          </h3>
        </span>
      </div>
      <LibraryMeter meter={tileMeter(tile, biggest)} />
      <p
        data-slot="library-tile-line"
        className="font-label mt-2 flex items-baseline justify-between gap-2.5 text-[0.78rem] leading-[1.2] font-extrabold tracking-[0.08em] text-dim-foreground"
      >
        <span className="min-w-0">
          <CountLine parts={tileLine(tile)} />
        </span>
        {you && (
          <span data-slot="library-tile-you" data-zero={you.done === 0 ? "" : undefined} className="shrink-0 text-highlight data-zero:text-faint-foreground">
            <span aria-hidden>{you.done === 0 ? "You 0" : `You ${you.done}/${you.total}`}</span>
            <span className="sr-only">{`You completed ${you.done} of ${you.total}`}</span>
          </span>
        )}
      </p>
    </Link>
  );
}
