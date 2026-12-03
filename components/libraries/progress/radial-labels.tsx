"use client";

import { termFromKey } from "@/lib/libraries/filter";
import { RADIAL, radialPercent, type RadialRing } from "@/lib/libraries/radial";
import type { MeterPanel, MeterRow } from "@/lib/libraries/progress";
import { cn } from "@/lib/utils";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";

// The Radial dial's type, over the drawing: each arc's one-line label where
// it ends at the zero line ("RPG 26/74 352 h", top-right quarter), and the
// Library's total in the centre ("31/91", "34% · 412 h"). Sizes follow the
// dial's width (container units) with a floor for phones. A label filters
// as its arc does.
export function RadialLabels({ panel, rings }: { panel: MeterPanel; rings: RadialRing[] }) {
  const rows = [panel.library, ...panel.shown];
  const { library } = panel;
  return (
    <>
      {rings.map((ring, i) => (
        <Label key={ring.key} row={rows[i]} library={i === 0} top={radialPercent(ring.labelY, "y")} />
      ))}
      <p
        data-slot="radial-centre"
        className="absolute flex -translate-x-1/2 -translate-y-[38%] flex-col items-center text-center"
        style={{ left: radialPercent(RADIAL.cx, "x"), top: radialPercent(RADIAL.cy, "y") }}
      >
        <span className="font-headline text-[10cqw] leading-[0.9]">
          {library.meter.done}
          <span data-slot="radial-centre-total" className="text-[4.8cqw] text-faint-foreground">
            /{library.meter.total}
          </span>
        </span>
        <span
          data-slot="radial-centre-sub"
          className="font-label mt-[1.2cqw] text-[max(11px,2.78cqw)] leading-none font-extrabold tracking-[0.08em] text-dim-foreground"
        >
          {library.percent ?? 0}% · <span className="normal-case">{library.hours}</span>
        </span>
      </p>
    </>
  );
}

function Label({ row, library, top }: { row: MeterRow; library: boolean; top: string }) {
  const { current, toggle } = useLibraryFilter();
  const picked = row.key === current;
  return (
    // The dial is aria-hidden: the list's rows are the keyboard's way to
    // the same filter.
    <p
      data-slot="radial-label"
      data-library={library || undefined}
      data-picked={picked || undefined}
      data-faded={(current !== null && !picked && !library) || undefined}
      onClick={() => toggle(termFromKey(row.key))}
      className="absolute right-0 flex cursor-pointer group/label transition-opacity data-faded:opacity-40 min-w-0 -translate-y-1/2 items-baseline gap-[max(6px,1.67cqw)] leading-none whitespace-nowrap"
      style={{ top, left: radialPercent(RADIAL.cx + 14, "x") }}
    >
      <span
        className={cn(
          "font-label min-w-0 truncate text-[max(12px,2.78cqw)] font-extrabold tracking-[0.07em]",
          "group-data-picked/label:-ml-1.5 group-data-picked/label:rounded-xs group-data-picked/label:bg-foreground group-data-picked/label:px-1.5 group-data-picked/label:text-background",
          library ? "text-foreground" : "text-dim-foreground",
        )}
      >
        {row.name}
      </span>
      <span className="shrink-0">
        <span className="font-headline text-[max(15px,3.52cqw)] text-foreground">{row.meter.done}</span>
        <span data-slot="radial-label-total" className="font-headline text-[max(10.5px,2.31cqw)] text-faint-foreground">
          /{row.meter.total}
        </span>
      </span>
      <span className="font-label shrink-0 text-[max(11px,2.59cqw)] font-bold text-faint-foreground normal-case">{row.hours}</span>
    </p>
  );
}
