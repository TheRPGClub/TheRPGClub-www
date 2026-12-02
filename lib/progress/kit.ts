import type { ProgressGame, ProgressMeter, ProgressUser } from "./meter";

// The Progress kit's definitions (www#278): a page that shows Progress (a
// Franchise, a Platform or Company Library) names its own meters, cover
// groups and Members table columns, and the kit (components/progress) draws
// them. Nothing here knows Mainline or spin-offs. Client-safe.

// One dial at the top of the tab, in the page's order.
export interface ProgressDialDef {
  key: string;
  label: string;
  // The phone's label, when the full one is too long for it.
  shortLabel?: string;
  meter: ProgressMeter;
  // Games in this meter played but not finished (the glass dial shows them).
  played: number;
  // What an empty dial says, and the line under its label.
  empty: { text: string; note: string };
}

// One run of covers on the wall, headed by its title, count and Playtime.
// Big covers sit over a Roman numeral (`numbered`) or their title; small
// ones over their title. Phones show `phoneLimit` of them until Show all.
export interface ProgressWallGroup {
  key: string;
  title: string;
  meter: ProgressMeter;
  games: ProgressGame[];
  size: "big" | "small";
  numbered: boolean;
  phoneLimit: number;
}

// A Members table column beside the ranking bar: one more meter's count.
export interface ProgressMemberColumn {
  key: string;
  label: string;
}

// One member in the table. `counts` follow the table's `columns`.
export interface ProgressMemberRow {
  user: ProgressUser;
  // The meter they're ranked by, drawn as the bar.
  bar: ProgressMeter;
  counts: ProgressMeter[];
  playtime_minutes: number;
  // The line under their name ("5 Mainline to go"), if the page has one.
  line: string | null;
  // Pressed with the page's stamp (a Franchise's Conquered).
  stamped: boolean;
}

// A run of rows under an optional head ("Conquered by 2 · in order").
export interface ProgressMemberGroup {
  head: { title: string; note: string } | null;
  rows: ProgressMemberRow[];
}

// A row over the ranked ones, for the club as a whole (a Library's "The
// club · Completed by at least one member"): its meter, Playtime included.
export interface ProgressClubRow {
  title: string;
  note: string;
  meter: ProgressMeter;
}

export interface ProgressMembersTable {
  // The tally beside "Members".
  count: string;
  // The club's row, first and unranked, when the page has one.
  club?: ProgressClubRow | null;
  barLabel: string;
  columns: ProgressMemberColumn[];
  // Whether the table keeps a column for the page's stamp.
  stampColumn: boolean;
  groups: ProgressMemberGroup[];
}

export interface RankedRow {
  rank: number;
  row: ProgressMemberRow;
}

// The groups' rows ranked straight through, each group with the rank its
// list starts at. Empty groups are dropped.
export function rankGroups(groups: ProgressMemberGroup[]): { head: ProgressMemberGroup["head"]; start: number; rows: RankedRow[] }[] {
  let rank = 0;
  return groups
    .filter((g) => g.rows.length > 0)
    .map((g) => {
      const start = rank + 1;
      const rows = g.rows.map((row) => ({ rank: ++rank, row }));
      return { head: g.head, start, rows };
    });
}

// The table's wide-screen columns: rank, member, the stamp (when the page
// has one), the ranking bar, a count per column, then Playtime.
export function memberGridColumns(table: Pick<ProgressMembersTable, "columns" | "stampColumn">): string {
  return [
    "34px",
    "minmax(0,1.3fr)",
    ...(table.stampColumn ? ["150px"] : []),
    "minmax(0,1.4fr)",
    ...table.columns.map(() => "90px"),
    "90px",
  ].join(" ");
}

// Where a member's row goes: the page's Progress view with them in the URL,
// or without anyone for the viewer's own row (back to theirs).
export function memberHref(base: string, userId: string | null): string {
  if (!userId) return base;
  return `${base}${base.includes("?") ? "&" : "?"}member=${encodeURIComponent(userId)}`;
}

// The covers a phone hides until Show all, and the games on the wall.
export function wallCounts(groups: Pick<ProgressWallGroup, "games" | "phoneLimit">[]): { hidden: number; total: number } {
  return groups.reduce(
    (acc, g) => ({ hidden: acc.hidden + Math.max(g.games.length - g.phoneLimit, 0), total: acc.total + g.games.length }),
    { hidden: 0, total: 0 },
  );
}

// Who the "Viewing X's progress" bar names: the member shown when it isn't
// the viewer ("This member" when the table doesn't list them), else "You".
export function viewingName<U extends ProgressUser>(
  users: U[],
  shownId: string,
  theirs: boolean,
  name: (user: U) => string,
): { user: U | null; real: string; name: string } {
  const user = users.find((u) => u.user_id === shownId) ?? null;
  const real = user ? name(user) : theirs ? "This member" : "You";
  return { user, real, name: theirs ? real : "You" };
}
