import { Fragment, type CSSProperties, type ReactNode } from "react";
import { memberGridColumns, memberHref, rankGroups, type ProgressMembersTable } from "@/lib/progress/kit";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/templates/page-header";
import { ProgressClub } from "@/components/progress/progress-club-row";
import { MEMBER_GRID, MemberRow } from "@/components/progress/progress-member-row";

// The Members table (pick 1E): everyone who has played what the page
// counts, in the page's groups and order, ranked straight through. Pressing
// a row swaps the dials and the wall to that member's; the viewer's row is
// marked, the pressed one ringed. On phones a row drops to name, bar and
// Playtime. The page names the bar and the count columns, and may lead
// with the club's own row.
export function ProgressMembers({
  table,
  baseHref,
  viewerId,
  selectedId,
  stamp,
  className,
}: {
  table: ProgressMembersTable;
  // The page's Progress view; a row adds `member=` to it.
  baseHref: string;
  viewerId: string;
  // The member whose progress is showing, when not the viewer's.
  selectedId: string | null;
  // What a stamped row shows in the stamp column.
  stamp?: ReactNode;
  // The section's spacing, when the page sets its own.
  className?: string;
}) {
  const groups = rankGroups(table.groups);
  const cols = { "--member-cols": memberGridColumns(table) } as CSSProperties;
  const empty = groups.length === 0;
  const club = table.club && (
    <ProgressClub club={table.club} stampColumn={table.stampColumn} columns={table.columns.length} cols={cols} />
  );

  return (
    <section aria-label="Members" data-slot="progress-members" className={className ?? "mt-10"}>
      <SectionHeading title="Members" count={table.count} />
      {!empty && (
        <>
          <div
            aria-hidden
            style={cols}
            className={cn(
              MEMBER_GRID,
              "font-label mt-3 hidden border-b-2 border-foreground pb-2 text-[0.74rem] leading-none font-bold tracking-[0.08em] text-faint-foreground lg:grid",
            )}
          >
            <span />
            <span>Member</span>
            {table.stampColumn && <span />}
            <span>{table.barLabel}</span>
            {table.columns.map((c) => (
              <span key={c.key} className="text-right">
                {c.label}
              </span>
            ))}
            <span className="text-right">Playtime</span>
          </div>
          {club}
          {groups.map((g) => (
            <Fragment key={g.start}>
              {g.head && <GroupHead title={g.head.title} note={g.head.note} />}
              <ol start={g.start}>
                {g.rows.map((r) => {
                  const id = r.row.user.user_id;
                  const you = id === viewerId;
                  return (
                    <MemberRow
                      key={id}
                      ranked={r}
                      href={memberHref(baseHref, you ? null : id)}
                      you={you}
                      selected={id === selectedId}
                      stampColumn={table.stampColumn}
                      stamp={stamp}
                      cols={cols}
                    />
                  );
                })}
              </ol>
            </Fragment>
          ))}
        </>
      )}
      {empty && club}
    </section>
  );
}

function GroupHead({ title, note }: { title: string; note: string }) {
  return (
    <p className="font-label flex items-baseline gap-2 pt-3.5 pb-1.5 text-[0.76rem] leading-none font-bold tracking-[0.08em] text-faint-foreground">
      <b className="font-headline text-[1.15rem] font-normal tracking-normal text-foreground">{title}</b>
      {note}
    </p>
  );
}
