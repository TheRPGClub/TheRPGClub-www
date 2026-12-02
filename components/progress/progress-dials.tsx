import type { ReactNode } from "react";
import type { ProgressDialDef } from "@/lib/progress/kit";
import { cn } from "@/lib/utils";
import { ProgressDial } from "@/components/progress/progress-dial";

// The top of a Progress tab (pick 1E): the page's dials side by side, ruled
// apart, in the page's order. A page may press a stamp onto a dial by its
// key (a Franchise's Conquered on Mainline).
const COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

export function ProgressDials({ dials, stamps = {} }: { dials: ProgressDialDef[]; stamps?: Record<string, ReactNode> }) {
  return (
    <div data-slot="progress-dials" className={cn("grid items-end border-b border-border pb-5", COLS[dials.length] ?? "grid-cols-3")}>
      {dials.map((d, i) => (
        <div key={d.key} className={i < dials.length - 1 ? "border-r border-border" : undefined}>
          <ProgressDial
            meter={d.meter}
            played={d.played}
            label={d.label}
            shortLabel={d.shortLabel}
            empty={d.empty}
            stamp={stamps[d.key]}
          />
        </div>
      ))}
    </div>
  );
}
