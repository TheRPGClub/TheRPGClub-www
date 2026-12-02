import { playedCount } from "@/lib/progress/meter";
import type { ProgressDialDef, ProgressMembersTable, ProgressMemberRow, ProgressWallGroup } from "@/lib/progress/kit";
import type { FranchiseProgress, FranchiseProgressMember, FranchiseProgressMeters } from "./types";

// The Franchise Progress tab (design pick 1E with 1E1, spec api#457): its
// Mainline, Mainline + spin-offs and Spin-offs meters and the Conquest,
// handed to the shared Progress kit (lib/progress, www#278). Client-safe.

// The meter members are ranked by: Mainline, or everything when the
// Franchise has no Mainline games.
export function rankMeter(meters: FranchiseProgressMeters): "mainline" | "all" {
  return meters.mainline.total > 0 ? "mainline" : "all";
}

// The Progress tab's count: the viewer's ranking meter as "11/16".
export function progressTabCount(meters: FranchiseProgressMeters): string {
  const m = meters[rankMeter(meters)];
  return `${m.done}/${m.total}`;
}

export interface RankedMember {
  rank: number;
  member: FranchiseProgressMember;
}

// The members table's two groups, in the API's order, ranked straight
// through: Conquered (in the order they Conquered), then still going.
export function memberGroups(members: FranchiseProgressMember[]): { conquered: RankedMember[]; going: RankedMember[] } {
  const ranked = members.map((member, i) => ({ rank: i + 1, member }));
  return {
    conquered: ranked.filter((r) => r.member.conquered_at),
    going: ranked.filter((r) => !r.member.conquered_at),
  };
}

// "Mar 2025", the Conquered stamp's date.
export function monthYear(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

// What still stands between a member and the Conquest, for the line under
// their name.
export function standing(meters: FranchiseProgressMeters, conqueredAt: string | null): string | null {
  if (conqueredAt) return `Conquered ${monthYear(conqueredAt)}`;
  if (meters.mainline.total === 0) return null;
  const left = Math.max(meters.mainline.total - meters.mainline.done, 0);
  return `${left} Mainline to go`;
}

// The three dials, Mainline first. The tab presses the Conquered stamp onto
// the "mainline" one.
export function franchiseDials(progress: FranchiseProgress): ProgressDialDef[] {
  const { meters, games } = progress;
  const played = { mainline: playedCount(games.mainline), spin_offs: playedCount(games.spin_offs) };
  return [
    {
      key: "mainline",
      label: "Mainline",
      meter: meters.mainline,
      played: played.mainline,
      empty: { text: "No Mainline games yet", note: "A Regular marks them with Edit Franchise" },
    },
    {
      key: "all",
      label: "Mainline + spin-offs",
      shortLabel: "Everything",
      meter: meters.all,
      played: played.mainline + played.spin_offs,
      empty: { text: "No games yet", note: "None linked" },
    },
    {
      key: "spin_offs",
      label: "Spin-offs",
      meter: meters.spin_offs,
      played: played.spin_offs,
      empty: { text: "No spin-offs yet", note: "None linked" },
    },
  ];
}

// The cover wall: the Mainline run big and numbered as on the Games tab,
// then the spin-offs smaller. Phones show nine Mainline and six spin-offs.
export function franchiseWall(progress: FranchiseProgress): ProgressWallGroup[] {
  const { games, meters } = progress;
  return [
    { key: "mainline", title: "Mainline", meter: meters.mainline, games: games.mainline, size: "big", numbered: true, phoneLimit: 9 },
    { key: "spin_offs", title: "Spin-offs", meter: meters.spin_offs, games: games.spin_offs, size: "small", numbered: false, phoneLimit: 6 },
  ];
}

// The Members table: Conquered first in the order they Conquered (with the
// stamp), then the rest by Mainline (by Mainline + spin-offs while it has
// no Mainline games), with Everything and Spin-offs beside the bar.
export function franchiseMembers(members: FranchiseProgressMember[]): ProgressMembersTable {
  const noMainline = members.length > 0 && rankMeter(members[0].meters) === "all";
  const { conquered, going } = memberGroups(members);
  const played = `${members.length} ${members.length === 1 ? "has" : "have"} played it`;
  const row = ({ member }: RankedMember): ProgressMemberRow => ({
    user: member.user,
    bar: member.meters[rankMeter(member.meters)],
    counts: [member.meters.all, member.meters.spin_offs],
    playtime_minutes: member.meters.all.playtime_minutes,
    line: standing(member.meters, member.conquered_at),
    stamped: Boolean(member.conquered_at),
  });
  return {
    count:
      members.length === 0
        ? "Nobody has played it yet"
        : noMainline
          ? `${played} · ranked by Mainline + spin-offs until a Regular marks Mainline games`
          : `${played} · press one to see their dials`,
    barLabel: noMainline ? "Mainline + spin-offs" : "Mainline",
    columns: [
      { key: "all", label: "Everything" },
      { key: "spin_offs", label: "Spin-offs" },
    ],
    stampColumn: true,
    groups: [
      { head: { title: `Conquered by ${conquered.length}`, note: "in order" }, rows: conquered.map(row) },
      {
        head: conquered.length > 0 ? { title: "Still going", note: noMainline ? "by Mainline + spin-offs" : "by Mainline" } : null,
        rows: going.map(row),
      },
    ],
  };
}
