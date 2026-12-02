import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { clampDone, formatPlaytime, progressMemberAvatar, progressMemberName, type ProgressMeter } from "@/lib/progress/meter";
import type { RankedRow } from "@/lib/progress/kit";
import { cn } from "@/lib/utils";
import { MemberMark } from "@/components/challenges/host-badge";

// The table's columns from `lg` come from the page (memberGridColumns, set
// as --member-cols): rank, member, the stamp, the segmented bar, a count per
// column, Playtime. Below `lg`: rank, member and Playtime, with the bar on a
// second line.
export const MEMBER_GRID =
  "grid grid-cols-[26px_minmax(0,1fr)_72px] items-center gap-x-2.5 gap-y-1 lg:grid-cols-(--member-cols) lg:gap-x-3.5 lg:gap-y-0";

// One member: a link that swaps the dials and the wall to theirs (the
// viewer's own row goes back to theirs).
export function MemberRow({
  ranked,
  href,
  you,
  selected,
  stampColumn,
  stamp,
  cols,
}: {
  ranked: RankedRow;
  href: string;
  you: boolean;
  selected: boolean;
  // Whether the table has a stamp column, and the stamp a stamped row shows.
  stampColumn: boolean;
  stamp?: ReactNode;
  cols: CSSProperties;
}) {
  const { row, rank } = ranked;
  const name = you ? "You" : progressMemberName(row.user);
  const { bar, line } = row;
  return (
    <li>
      <Link
        href={href}
        scroll={false}
        aria-current={selected || undefined}
        aria-label={`${name}: ${bar.done} of ${bar.total}${line ? `, ${line}` : ""}, ${formatPlaytime(row.playtime_minutes)}`}
        style={cols}
        className={cn(
          MEMBER_GRID,
          "-mx-1.5 rounded-sm border-b border-border px-1.5 py-[9px] transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
          you && "bg-highlight/6",
          selected && "bg-muted shadow-[inset_0_0_0_1px_var(--color-highlight)]",
        )}
      >
        <span className={cn("font-headline text-right text-[1.2rem] leading-none lg:text-[1.4rem]", you ? "text-highlight" : "text-faint-foreground")}>
          {rank}
        </span>
        <span className="flex min-w-0 items-center gap-2.5 font-semibold">
          <MemberMark name={progressMemberName(row.user)} src={progressMemberAvatar(row.user)} size={28} />
          <span className="min-w-0">
            <span className="block truncate">{name}</span>
            {line && (
              <small className="font-label block text-[0.7rem] leading-[1.2] font-bold tracking-[0.07em] text-faint-foreground">{line}</small>
            )}
          </span>
        </span>
        {stampColumn && <span className="hidden lg:block">{row.stamped && stamp}</span>}
        <span className="col-start-2 col-end-4 row-start-2 flex items-center gap-2.5 lg:col-auto lg:row-auto">
          <Segments meter={bar} />
          <Count meter={bar} className="text-[1.2rem]" />
        </span>
        {row.counts.map((meter, i) => (
          <Count key={i} meter={meter} className="hidden text-right text-[1.15rem] lg:block" />
        ))}
        <span className="font-headline col-start-3 row-start-1 text-right text-[1.15rem] leading-none lg:col-auto lg:row-auto">
          {formatPlaytime(row.playtime_minutes)}
        </span>
      </Link>
    </li>
  );
}

// One block per game, the done ones in paper; past 40 games the blocks
// would vanish, so it is one bar filled to the share done.
export function Segments({ meter }: { meter: ProgressMeter }) {
  const done = clampDone(meter.done, meter.total);
  if (meter.total > 40) {
    return (
      <span aria-hidden data-slot="member-rail" className="flex h-2.5 min-w-0 flex-1 overflow-hidden rounded-[1px] bg-muted">
        <i data-slot="member-rail-band" className="bg-foreground" style={{ width: `${(done / meter.total) * 100}%` }} />
      </span>
    );
  }
  return (
    <span aria-hidden data-slot="member-segments" className="flex h-2.5 min-w-0 flex-1 gap-0.5">
      {Array.from({ length: meter.total }, (_, i) => (
        <i key={i} data-slot="member-segment" data-on={i < done || undefined} className={cn("flex-1 rounded-[1px]", i < done ? "bg-foreground" : "bg-muted")} />
      ))}
    </span>
  );
}

export function Count({ meter, className }: { meter: ProgressMeter; className?: string }) {
  return (
    <b className={cn("font-headline leading-none font-normal whitespace-nowrap", className)}>
      {meter.done}
      <span className="text-[0.75em] text-faint-foreground">/{meter.total}</span>
    </b>
  );
}
