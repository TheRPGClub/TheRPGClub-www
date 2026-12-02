import type { CSSProperties } from "react";
import { Users } from "lucide-react";
import { formatPlaytime } from "@/lib/progress/meter";
import type { ProgressClubRow } from "@/lib/progress/kit";
import { cn } from "@/lib/utils";
import { Count, MEMBER_GRID, Segments } from "@/components/progress/progress-member-row";

// The club's row over the ranked members (a Library's Progress tab, design
// pick www#277): a people mark in the rank column, "The club" with its note,
// then the same bar, count and Playtime as a member's row. Not a link and
// not ranked; it closes with the table's heavy rule.
export function ProgressClub({ club, stampColumn, columns, cols }: {
  club: ProgressClubRow;
  stampColumn: boolean;
  columns: number;
  cols: CSSProperties;
}) {
  const { meter } = club;
  return (
    <div
      data-slot="progress-club-row"
      role="group"
      aria-label={`${club.title}: ${meter.done} of ${meter.total} ${club.note.toLowerCase()}, ${formatPlaytime(meter.playtime_minutes)}`}
      style={cols}
      className={cn(
        MEMBER_GRID,
        "relative -mx-1.5 mt-1 rounded-t-sm bg-card px-1.5 py-2.5 after:absolute after:inset-x-1.5 after:bottom-0 after:h-0.5 after:bg-foreground",
      )}
    >
      <span aria-hidden className="flex justify-end">
        <Users data-slot="progress-club-icon" className="size-5 text-foreground lg:size-[22px]" />
      </span>
      <span aria-hidden className="min-w-0">
        <b data-slot="progress-club-name" className="font-headline block text-[1.2rem] leading-none lg:text-[1.35rem]">{club.title}</b>
        <small className="font-label mt-1 block truncate text-[0.7rem] leading-[1.2] font-bold tracking-[0.07em] text-faint-foreground">
          {club.note}
        </small>
      </span>
      {stampColumn && <span aria-hidden className="hidden lg:block" />}
      <span aria-hidden className="col-start-2 col-end-4 row-start-2 flex items-center gap-2.5 lg:col-auto lg:row-auto">
        <Segments meter={meter} />
        <Count meter={meter} className="text-[1.2rem]" />
      </span>
      {Array.from({ length: columns }, (_, i) => (
        <span key={i} aria-hidden className="hidden lg:block" />
      ))}
      <span aria-hidden className="font-headline col-start-3 row-start-1 text-right text-[1.15rem] leading-none lg:col-auto lg:row-auto">
        {formatPlaytime(meter.playtime_minutes)}
      </span>
    </div>
  );
}
