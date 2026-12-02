import { describe, expect, it } from "vitest";
import { clubPlaytime, libraryMembers, wallMarks } from "./community";
import type { LibraryCommunity } from "./types";

const member = (id: string, name: string | null, done: number, hours: number, discord_avatar: string | null = null) => ({
  user: { user_id: id, username: `user${id}`, global_name: name, discord_avatar },
  meter: { done, total: 118, playtime_minutes: hours * 60 },
});

function community(over: Partial<LibraryCommunity> = {}): LibraryCommunity {
  return {
    club: { done: 63, total: 118 },
    members: [member("1", "Backlog Slayer", 44, 690), member("7", "Mara", 31, 412), member("3", null, 31, 520)],
    games: [
      { game_id: 10, title: "Knack", cover_url: null, date: "2013-11-15", date_precision: "day", completed_by: [] },
      { game_id: 11, title: "Bloodborne", cover_url: null, date: "2015-03-24", date_precision: "day", completed_by: ["1", "7", "3"] },
      { game_id: 12, title: "Persona 5", cover_url: null, date: "2016-09-15", date_precision: "day", completed_by: ["3", "gone"] },
    ],
    ...over,
  };
}

describe("clubPlaytime", () => {
  it("adds up every member's Playtime here", () => {
    expect(clubPlaytime(community())).toBe((690 + 412 + 520) * 60);
    expect(clubPlaytime(community({ members: [] }))).toBe(0);
  });
});

describe("libraryMembers", () => {
  it("leads with the club's row: done of total and the club's hours", () => {
    const table = libraryMembers(community());
    expect(table.club).toEqual({
      title: "The club",
      note: "Completed by at least one member",
      meter: { done: 63, total: 118, playtime_minutes: 1622 * 60 },
    });
  });

  it("keeps the API's ranking in one group, bar on the Library meter, no columns or stamp", () => {
    const table = libraryMembers(community());
    expect(table.columns).toEqual([]);
    expect(table.stampColumn).toBe(false);
    expect(table.groups).toHaveLength(1);
    expect(table.groups[0].head).toBeNull();
    expect(table.groups[0].rows.map((r) => [r.user.user_id, r.bar.done, r.playtime_minutes])).toEqual([
      ["1", 44, 690 * 60],
      ["7", 31, 412 * 60],
      ["3", 31, 520 * 60],
    ]);
  });

  it("counts the members and says how they rank", () => {
    expect(libraryMembers(community()).count).toBe("3 members have played here · ranked by completed, then hours · press one to see theirs");
    expect(libraryMembers(community({ members: [member("1", "A", 1, 1)] })).count).toMatch(/^1 member has played here/);
    expect(libraryMembers(community({ members: [] })).count).toBe("Nobody has completed or played a game here yet");
  });
});

describe("wallMarks", () => {
  it("marks who completed each game, the viewer first and ringed, then leaderboard order", () => {
    const marks = wallMarks(community(), "7");
    expect(marks.get(10)).toEqual([]);
    expect(marks.get(11)?.map((m) => [m.user_id, m.name, m.you])).toEqual([
      ["7", "Mara", true],
      ["1", "Backlog Slayer", false],
      ["3", "user3", false],
    ]);
  });

  it("drops an id the leaderboard doesn't list", () => {
    expect(wallMarks(community(), "7").get(12)?.map((m) => m.user_id)).toEqual(["3"]);
  });

  it("pictures each member as the members table does", () => {
    const marks = wallMarks(community({ members: [member("1", "A", 1, 1, "abc")] }), "7");
    expect(marks.get(11)?.[0].src).toContain("abc");
  });
});
