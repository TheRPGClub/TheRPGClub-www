"use client";

import { ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CarouselItem } from "@/components/ui/carousel";
import { GameCover } from "@/components/issue/game-cover";

// One game in the year picker's carousels: the cover is the button. Hover or focus
// lays the action over its foot ("Add to 2014", "Move to 2014").
export function FillCover({
  title,
  cover,
  line,
  action,
  moves,
  pending,
  onChoose,
}: {
  title: string;
  cover: string | null;
  line: string;
  action: string;
  moves: boolean;
  pending: boolean;
  onChoose: () => void;
}) {
  const Icon = moves ? ArrowRight : Plus;
  return (
    <CarouselItem className="basis-[140px] sm:basis-[152px]">
      <Button
        type="button"
        variant="pool-tile"
        size="bare"
        disabled={pending}
        aria-label={`${action}: ${title}`}
        onClick={onChoose}
        className="group/fill block w-full text-left"
      >
        <span className="relative block">
          <GameCover
            title={title}
            coverUrl={cover}
            className="w-full shadow-[0_8px_18px_rgb(0_0_0/0.4)] transition-transform duration-200 ease-out group-hover/fill:-translate-y-1 group-focus-visible/fill:-translate-y-1"
            fallbackClassName="text-sm p-2"
          />
          <span data-slot="fill-cover-action" className="font-label absolute inset-x-0 bottom-0 flex translate-y-1 items-center justify-center gap-1.5 rounded-b-sm bg-foreground py-2 text-[0.78rem] font-extrabold tracking-[0.06em] text-background uppercase opacity-0 transition duration-200 ease-out group-hover/fill:-translate-y-1 group-hover/fill:opacity-100 group-focus-visible/fill:-translate-y-1 group-focus-visible/fill:opacity-100">
            <Icon aria-hidden className="size-3.5" />
            {action}
          </span>
        </span>
        <span className="mt-2 block truncate font-semibold">{title}</span>
        <span className="block text-[0.8rem] text-dim-foreground">{line}</span>
      </Button>
    </CarouselItem>
  );
}
