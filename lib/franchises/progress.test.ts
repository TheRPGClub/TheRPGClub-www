import { describe, expect, it } from "vitest";
import {
  franchiseDials,
  franchiseMembers,
  franchiseWall,
  memberGroups,
  monthYear,
  progressTabCount,
  rankMeter,
  standing,
} from "./progress";
import { memberGridColumns, rankGroups } from "@/lib/progress/kit";
import type { FranchiseProgress, FranchiseProgressMember, FranchiseProgressMeters } from "./types";

const meters = (main: [number, number], all: [number, number], spin: [number, number], minutes = 0): FranchiseProgressMeters => ({
  mainline: { done: main[0], total: main[1], playtime_minutes: minutes },
  all: { done: all[0], total: all[1], playtime_minutes: minutes },
  spin_offs: { done: spin[0], total: spin[1], playtime_minutes: 0 },
});

describe("progressTabCount and rankMeter", () => {
  it("counts Mainline", () => {
    expect(progressTabCount(meters([11, 16], [16, 31], [5, 15]))).toBe("11/16");
  });

  it("falls back to everything when there is no Mainline", () => {
    const m = meters([0, 0], [3, 19], [3, 19]);
    expect(progressTabCount(m)).toBe("3/19");
    expect(rankMeter(m)).toBe("all");
    expect(rankMeter(meters([1, 2], [1, 2], [0, 0]))).toBe("mainline");
  });
});

describe("memberGroups", () => {
  const member = (id: string, conquered_at: string | null): FranchiseProgressMember => ({
    user: { user_id: id, username: id, global_name: null, is_bot: false, role_admin: false, role_moderator: false, role_regular: false },
    meters: meters([1, 2], [1, 3], [0, 1]),
    conquered_at,
  });

  it("splits the API's order into Conquered and still going, keeping the ranks running", () => {
    const groups = memberGroups([member("a", "2024-01-02T12:00:00Z"), member("b", null), member("c", null)]);
    expect(groups.conquered.map((r) => [r.member.user.user_id, r.rank])).toEqual([["a", 1]]);
    expect(groups.going.map((r) => [r.member.user.user_id, r.rank])).toEqual([["b", 2], ["c", 3]]);
  });
});

describe("monthYear", () => {
  it("reads a Conquest's month in UTC", () => {
    expect(monthYear("2025-03-01T00:30:00Z")).toBe("Mar 2025");
  });
});

describe("standing", () => {
  it("names the Conquest, else the Mainline games left, else nothing", () => {
    expect(standing(meters([16, 16], [20, 31], [4, 15]), "2025-03-10T12:00:00Z")).toBe("Conquered Mar 2025");
    expect(standing(meters([11, 16], [16, 31], [5, 15]), null)).toBe("5 Mainline to go");
    expect(standing(meters([0, 0], [3, 19], [3, 19]), null)).toBeNull();
  });
});

// The Franchise's meter set as the shared Progress kit takes it (www#278).
describe("the Franchise's kit definitions", () => {
  const game = (id: number, done: boolean, playtime_minutes: number) => ({
    game_id: id,
    title: `Game ${id}`,
    cover_url: null,
    release_year: 2000 + id,
    done,
    completion_type: null,
    playtime_minutes,
  });
  const progress: FranchiseProgress = {
    user_id: "1",
    franchise_id: 7,
    conquered_at: null,
    meters: meters([1, 2], [2, 4], [1, 2]),
    games: { mainline: [game(1, true, 60), game(2, false, 30)], spin_offs: [game(3, true, 0), game(4, false, 45)] },
  };
  const member = (id: string, conquered_at: string | null, m = meters([1, 2], [1, 3], [0, 1], 120)): FranchiseProgressMember => ({
    user: { user_id: id, username: id, global_name: null, is_bot: false, role_admin: false, role_moderator: false, role_regular: false },
    meters: m,
    conquered_at,
  });

  it("orders the dials Mainline, everything, spin-offs, with their labels and played games", () => {
    const dials = franchiseDials(progress);
    expect(dials.map((d) => [d.key, d.label, d.shortLabel, d.played])).toEqual([
      ["mainline", "Mainline", undefined, 1],
      ["all", "Mainline + spin-offs", "Everything", 2],
      ["spin_offs", "Spin-offs", undefined, 1],
    ]);
    expect(dials[0].empty.text).toBe("No Mainline games yet");
  });

  it("puts the Mainline run big and numbered on the wall, spin-offs small", () => {
    const wall = franchiseWall(progress);
    expect(wall.map((g) => [g.title, g.size, g.numbered, g.phoneLimit, g.games.length])).toEqual([
      ["Mainline", "big", true, 9, 2],
      ["Spin-offs", "small", false, 6, 2],
    ]);
  });

  it("ranks Conquerors first with the stamp, then by Mainline, beside Everything and Spin-offs", () => {
    const table = franchiseMembers([member("a", "2024-01-02T12:00:00Z"), member("b", null)]);
    expect(table.barLabel).toBe("Mainline");
    expect(table.columns.map((c) => c.label)).toEqual(["Everything", "Spin-offs"]);
    expect(memberGridColumns(table)).toBe("34px minmax(0,1.3fr) 150px minmax(0,1.4fr) 90px 90px 90px");
    const groups = rankGroups(table.groups);
    expect(groups.map((g) => [g.head?.title, g.start, g.rows.map((r) => [r.row.user.user_id, r.rank, r.row.stamped])])).toEqual([
      ["Conquered by 1", 1, [["a", 1, true]]],
      ["Still going", 2, [["b", 2, false]]],
    ]);
    expect(groups[1].rows[0].row.line).toBe("1 Mainline to go");
    expect(groups[1].rows[0].row.playtime_minutes).toBe(120);
  });

  it("drops the group heads with nobody Conquered and ranks by everything without Mainline", () => {
    const table = franchiseMembers([member("b", null, meters([0, 0], [3, 19], [3, 19]))]);
    expect(table.barLabel).toBe("Mainline + spin-offs");
    expect(table.count).toBe("1 has played it · ranked by Mainline + spin-offs until a Regular marks Mainline games");
    expect(rankGroups(table.groups)).toEqual([{ head: null, start: 1, rows: [expect.objectContaining({ rank: 1 })] }]);
    expect(rankGroups(table.groups)[0].rows[0].row.bar).toEqual({ done: 3, total: 19, playtime_minutes: 0 });
  });

  it("says nobody has played it with no members", () => {
    const table = franchiseMembers([]);
    expect(table.count).toBe("Nobody has played it yet");
    expect(rankGroups(table.groups)).toEqual([]);
  });
});
