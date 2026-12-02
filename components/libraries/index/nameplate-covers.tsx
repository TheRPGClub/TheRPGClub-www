import { coverLayout, type LibraryTile } from "@/lib/libraries/index";
import { cn } from "@/lib/utils";

const BIG = "col-span-2 row-span-2";

// The tile's picture (design pick: Name plate): its covers edge to edge in
// a 4x2 frame, 2px apart, the most completed by members first. Fewer than
// eight still fill the frame (lib/libraries/index `coverLayout`): five as
// one big cover beside four small, two to four as two big, one big beside a
// plain block, none a plain block. Decorative: the tile's text names it.
export function NameplateCovers({ covers }: { covers: LibraryTile["covers"] }) {
  const layout = coverLayout(covers.length);
  const shown = covers.slice(0, layout);
  const span = (i: number) => (layout === 8 || (layout === 5 && i > 0) ? undefined : BIG);
  return (
    <>
      {shown.map((cover, i) => (
        <span key={cover.game_id} data-slot="library-tile-cover" className={cn("relative min-h-0 overflow-hidden bg-muted", span(i))}>
          {/* eslint-disable-next-line @next/next/no-img-element -- remote game art from the API's image hosts, which next/image isn't configured for */}
          <img src={cover.cover_url} alt="" loading="lazy" className="size-full object-cover" />
        </span>
      ))}
      {layout <= 1 && <span data-slot="library-tile-blank" className={cn("bg-muted", layout === 1 ? BIG : "col-span-4 row-span-2")} />}
    </>
  );
}
