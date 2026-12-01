"use client";

import type { YearTile } from "@/lib/challenges/slots";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";
import { GameCover } from "@/components/issue/game-cover";
import { useSlotActions } from "@/components/challenges/slots/slot-actions";

// One year of a Run's matrix (surface brief challenges-slots, 3A). Under
// 480px the tiles drop their covers and prompts to the year's two digits on
// a tile in the tint (a tap shows the cover). Your own open year that some
// game can fill says so and opens the year picker for it; a
// Cleared tile opens the Move menu, or the game's page on a Run that isn't
// yours to change.

const TAG = { past: "Past", moved: "Moved" } as const;

// The year in full, or its two digits on a phone.
function Year({ year }: { year: number }) {
  return (
    <>
      <span className="max-[479px]:hidden">{year}</span>
      <span className="min-[480px]:hidden">{String(year % 100).padStart(2, "0")}</span>
    </>
  );
}

export function YearTileView({ tile }: { tile: YearTile }) {
  if (tile.kind === "none") return <span aria-hidden />;
  if (tile.kind === "ghost") {
    return (
      <span data-slot="year-tile" data-variant="ghost" className="font-headline grid aspect-[3/4] place-items-center rounded-sm border border-dashed border-border text-[0.8rem] text-faint-foreground sm:text-[1.125rem]">
        <Year year={tile.year} />
      </span>
    );
  }
  return tile.kind === "cleared" ? <ClearedTile tile={tile} /> : <OpenTile tile={tile} />;
}

function ClearedTile({ tile }: { tile: Extract<YearTile, { kind: "cleared" }> }) {
  const { own, openGame } = useSlotActions();
  const tag = tile.tag ? ` (${TAG[tile.tag]})` : "";
  const face = (
    <>
        <GameCover
          title={tile.game.title}
          coverUrl={tile.game.cover_url}
          className="size-full shadow-[0_6px_14px_rgb(0_0_0/0.45)] max-[479px]:hidden"
          fallbackClassName="p-1.5 text-[0.85rem]"
        />
        <span data-slot="year-tile-cleared" className="font-headline grid size-full place-items-center rounded-sm bg-(--challenge-tint) text-[0.8rem] text-(--challenge-type) min-[480px]:hidden">
          <Year year={tile.year} />
        </span>
        <span data-slot="year-tile-year" className="font-headline absolute top-1 left-1.5 text-[0.95rem] leading-none text-foreground [text-shadow:0_1px_8px_rgb(0_0_0/0.85)] max-[479px]:hidden">
          {tile.year}
        </span>
        {tile.tag && (
          <span className="font-label absolute top-1 right-1 rounded-xs bg-foreground px-1 pt-[3px] pb-0.5 text-[0.625rem] leading-none font-extrabold tracking-[0.06em] text-background uppercase max-[479px]:hidden">
            {TAG[tile.tag]}
          </span>
        )}
    </>
  );
  // Another member's Run (or your ended one) is read-only: the tile opens
  // the game's page.
  if (!own) {
    return (
      <ButtonLink href={`/games/${tile.game.game_id}`} variant="pool-tile" size="bare" aria-label={`${tile.year}: ${tile.game.title}${tag}`} className="relative block aspect-[3/4] w-full">
        {face}
      </ButtonLink>
    );
  }
  return (
    <Button
      type="button"
      variant="pool-tile"
      size="bare"
      aria-label={`${tile.year}: ${tile.game.title}${tag}. Move it`}
      onClick={() => openGame({ ...tile.game, year: tile.year, moveYears: tile.moveYears, tag: tile.tag })}
      className="relative block aspect-[3/4] w-full"
    >
      {face}
    </Button>
  );
}

function OpenTile({ tile }: { tile: Extract<YearTile, { kind: "open" }> }) {
  const { own, eligible, openYear } = useSlotActions();
  const ready = own && eligible.has(tile.year);
  const face = (
    <span
      data-slot="year-tile"
      data-variant="open"
      data-fits={ready || undefined}
      className={cn(
        "flex aspect-[3/4] w-full flex-col items-center justify-center gap-1.5 rounded-sm border-[1.5px] p-1.5 text-center",
        "border-dashed",
        ready ? "border-(--challenge-tint-hi)" : "border-border-strong",
      )}
    >
      <b className="font-headline text-[0.85rem] leading-none font-normal text-(--challenge-tint-hi) sm:text-[1.75rem]">
        <Year year={tile.year} />
      </b>
      {ready && (
        <small className="line-clamp-5 text-[0.72rem] leading-[1.25] text-dim-foreground max-sm:hidden">
          You have eligible games, click to add them.
        </small>
      )}
    </span>
  );
  if (!ready) {
    return (
      <span role="img" aria-label={`${tile.year}: open`}>
        {face}
      </span>
    );
  }
  return (
    <Button
      type="button"
      variant="pool-tile"
      size="bare"
      aria-haspopup="dialog"
      aria-label={`${tile.year}: open. You have eligible games, add one`}
      onClick={() => openYear(tile.year)}
      className="block w-full"
    >
      {face}
    </Button>
  );
}
