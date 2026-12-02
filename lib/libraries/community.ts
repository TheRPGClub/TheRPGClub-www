import type { ProgressMembersTable } from "@/lib/progress/kit";
import { progressMemberAvatar, progressMemberName, type ProgressMark } from "@/lib/progress/meter";
import type { LibraryCommunity } from "./types";

// The club's side of a Library's Progress tab (www#281, design pick
// www#277 "Progress tab"): the members leaderboard led by the club's row,
// and the marks of who completed each game on the wall. Client-safe.

// The club's Playtime here: every member with Playtime counted here is on
// the leaderboard, so it is their sum.
export function clubPlaytime(community: Pick<LibraryCommunity, "members">): number {
  return community.members.reduce((sum, m) => sum + m.meter.playtime_minutes, 0);
}

function countLine(members: number): string {
  if (members === 0) return "Nobody has completed or played a game here yet";
  const who = members === 1 ? "1 member has" : `${members} members have`;
  return `${who} played here · ranked by completed, then hours · press one to see theirs`;
}

// The kit's Members table: the club first ("Completed by at least one
// member"), then every member in the API's order (completed, then
// Playtime), ranked straight through, the bar their Library meter. No
// count columns and no stamp: a Library has no Mainline and no Conquest.
export function libraryMembers(community: LibraryCommunity): ProgressMembersTable {
  return {
    count: countLine(community.members.length),
    club: {
      title: "The club",
      note: "Completed by at least one member",
      meter: { ...community.club, playtime_minutes: clubPlaytime(community) },
    },
    barLabel: "Completed",
    columns: [],
    stampColumn: false,
    groups: [
      {
        head: null,
        rows: community.members.map((m) => ({
          user: m.user,
          bar: m.meter,
          counts: [],
          playtime_minutes: m.meter.playtime_minutes,
          line: null,
          stamped: false,
        })),
      },
    ],
  };
}

// Each wall game's member marks: who completed it, the viewer first (so
// their ring always shows), the rest in leaderboard order.
export function wallMarks(community: LibraryCommunity, viewerId: string): Map<number, ProgressMark[]> {
  const users = new Map(community.members.map((m) => [m.user.user_id, m.user]));
  return new Map(
    community.games.map((g) => {
      const marks = g.completed_by.flatMap((id) => {
        const user = users.get(id);
        return user ? [{ user_id: id, name: progressMemberName(user), src: progressMemberAvatar(user), you: id === viewerId }] : [];
      });
      return [g.game_id, [...marks.filter((m) => m.you), ...marks.filter((m) => !m.you)]];
    }),
  );
}
