"use client";

import { useState } from "react";
import Link from "next/link";
import { addOnsShown } from "@/lib/franchises/series-line";
import { addOnName } from "@/lib/libraries/page";
import type { LibraryAddOn } from "@/lib/libraries/types";
import { Button } from "@/components/ui/button";

// A game's Add-ons on The Down line: stops on a short yellow stem under its
// cover, as wide as `room` covers at most (the Add-ons of games outside the
// Library take their column's width), each naming its Add-on (a link; the parent's series name dropped where
// it repeats it); one still to come is dimmed. Past
// four the rest fold into "N more", which opens them in place.
export function LineAddOns({ addOns, parent, room }: { addOns: LibraryAddOn[]; parent: string; room?: number }) {
  const [open, setOpen] = useState(false);
  const shown = addOnsShown(addOns.length, open);
  return (
    <div
      style={room ? ({ "--room": room, "--room-phone": Math.min(room, 2) } as React.CSSProperties) : undefined}
      className={room ? "relative z-[1] w-max max-w-[calc(var(--cover)*var(--room-phone)_+_0.625rem*(var(--room-phone)_-_1))] min-w-full @xl/line:max-w-[calc(var(--cover)*var(--room)_+_0.75rem*(var(--room)_-_1))]" : "min-w-0"}
    >
      <ul
        aria-label={`Add-ons of ${parent}`}
        data-slot="line-add-ons"
        className="mt-2.5 ml-1.5 grid gap-1 border-l-[2.5px] border-highlight pl-2.5"
      >
        {addOns.slice(0, shown).map((a) => (
          <li key={a.game_id} data-upcoming={a.upcoming || undefined} className="-ml-[16.25px] flex min-w-0 items-center gap-1.5 data-upcoming:opacity-60">
            <span aria-hidden data-slot="line-add-on-bead" className="size-2.5 shrink-0 bg-highlight" />
            <Link
              href={`/games/${a.game_id}`}
              title={a.title}
              className="font-label min-w-0 truncate text-[0.76rem] leading-[1.1] tracking-[0.04em] text-foreground underline-offset-3 hover:text-highlight hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight @xl/line:text-[0.74rem]"
            >
              {addOnName(a.title, parent)}
              {a.upcoming && <span className="sr-only"> (upcoming)</span>}
            </Link>
          </li>
        ))}
      </ul>
      {shown < addOns.length && (
        <Button variant="inline-link" size="inline" aria-expanded={false} onClick={() => setOpen(true)} className="mt-1 ml-4">
          +{addOns.length - shown} more
        </Button>
      )}
    </div>
  );
}
