"use client";

import { useState } from "react";
import { formatPlaytime, type ProgressMeter } from "@/lib/progress/meter";
import { wallCounts, type ProgressWallGroup } from "@/lib/progress/kit";
import { toRoman } from "@/lib/franchises/page";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProgressCover } from "@/components/progress/progress-cover";

// The cover wall (pick 1E1): the page's groups of covers in its order, each
// headed by its title, count and Playtime. Big groups run five across (eight
// on wide screens), small ones six (ten). Phones show three across and each
// group's first few, then Show all.
const GRID = {
  big: "grid grid-cols-3 gap-x-2.5 gap-y-3.5 sm:grid-cols-5 sm:gap-x-3.5 sm:gap-y-5 lg:grid-cols-8",
  small: "grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-6 lg:grid-cols-10",
};

export function ProgressWall({ groups }: { groups: ProgressWallGroup[] }) {
  const [all, setAll] = useState(false);
  const { hidden, total } = wallCounts(groups);
  const shown = groups.filter((g) => g.games.length > 0);
  const cut = (i: number, limit: number) => !all && i >= limit && "max-sm:hidden";

  return (
    <div className="mt-6">
      {shown.map((group, gi) => (
        <section key={group.key} aria-label={group.title}>
          <WallHead title={group.title} meter={group.meter} top={gi === 0} />
          <ul className={GRID[group.size]}>
            {group.games.map((g, i) => (
              <ProgressCover
                key={g.game_id}
                game={g}
                numeral={group.numbered ? toRoman(i + 1) : null}
                big={group.size === "big"}
                className={cn(cut(i, group.phoneLimit))}
              />
            ))}
          </ul>
        </section>
      ))}
      {hidden > 0 && (
        <Button variant="rail-link" size="bare" className="mt-3.5 sm:hidden" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${total} games`}
        </Button>
      )}
    </div>
  );
}

function WallHead({ title, meter, top = false }: { title: string; meter: ProgressMeter; top?: boolean }) {
  return (
    <div className={cn("mb-3.5 flex items-baseline gap-2.5 border-b-2 border-foreground pb-1.5", top ? "mt-1" : "mt-[22px]")}>
      <h3 className="font-headline text-[1.6rem] leading-none">{title}</h3>
      <span className="font-label text-[0.78rem] leading-none font-bold tracking-[0.08em] text-faint-foreground">
        {meter.done} of {meter.total}
      </span>
      <b className="font-headline ml-auto text-[1.4rem] leading-none font-normal">{formatPlaytime(meter.playtime_minutes)}</b>
    </div>
  );
}
