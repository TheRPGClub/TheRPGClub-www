import type { MeterRow } from "@/lib/libraries/progress";
import { cn } from "@/lib/utils";

// The Radial's list (design pick www#277): the Library first, then the
// genres or themes, each with Completed, % and Playtime. The numbers the
// dial draws, readable and in order for assistive tech.
const GRID = "grid grid-cols-[minmax(0,1fr)_4.25rem_2.75rem_3.75rem] items-baseline gap-x-2.5 sm:grid-cols-[minmax(0,1fr)_5rem_3.25rem_4.5rem] sm:gap-x-3";

export function MeterList({ id, library, rows }: { id: string; library: MeterRow; rows: MeterRow[] }) {
  return (
    <div data-slot="meter-list">
      <p
        aria-hidden
        data-slot="meter-list-head"
        className={cn(GRID, "font-label border-b-2 border-foreground pb-2 text-[0.74rem] leading-none font-bold tracking-[0.08em] text-faint-foreground")}
      >
        <span />
        <span className="text-right">Completed</span>
        <span className="text-right">%</span>
        <span className="text-right">Playtime</span>
      </p>
      <ul id={id}>
        {[library, ...rows].map((row, i) => (
          <Row key={row.key} row={row} library={i === 0} />
        ))}
      </ul>
    </div>
  );
}

function Row({ row, library }: { row: MeterRow; library: boolean }) {
  return (
    <li
      data-slot="meter-row"
      data-library={library || undefined}
      className={cn(GRID, "border-b py-3", library ? "border-b-2 border-border-strong" : "border-border")}
    >
      <span
        title={row.full ?? undefined}
        className={cn(
          "font-label min-w-0 leading-[1.1] font-extrabold tracking-[0.07em] break-words",
          library ? "text-[1.1rem] text-foreground" : "text-base text-dim-foreground",
        )}
      >
        {row.name}
      </span>
      <span className={cn("font-headline text-right leading-none", library ? "text-[1.6rem]" : "text-[1.35rem]")}>
        {row.meter.done}
        <span data-slot="meter-row-total" className="ml-px text-[0.6em] text-faint-foreground">
          /{row.meter.total}
        </span>
        <span className="sr-only"> completed</span>
      </span>
      <span data-slot="meter-row-percent" className="font-label text-right text-[0.95rem] leading-none font-extrabold text-dim-foreground">
        {row.percent === null ? "–" : `${row.percent}%`}
      </span>
      <span className="font-label text-right text-[0.95rem] leading-none font-extrabold text-foreground normal-case">
        {row.hours}
        <span className="sr-only"> played</span>
      </span>
    </li>
  );
}
