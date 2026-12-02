import { describe, expect, it } from "vitest";
import {
  memberGridColumns,
  memberHref,
  rankGroups,
  viewingName,
  wallCounts,
  type ProgressMemberRow,
  type ProgressMembersTable,
  type ProgressWallGroup,
} from "./kit";
import { progressMemberName, type ProgressGame, type ProgressUser } from "./meter";

// A non-Franchise meter set, as a Platform Library's Progress tab would
// hand the kit one (www#280/281): no Mainline, no Conquered.
const meter = (done: number, total: number, playtime_minutes = 0) => ({ done, total, playtime_minutes });
const user = (id: string, global_name: string | null = null): ProgressUser => ({ user_id: id, username: `user${id}`, global_name });
const game = (id: number): ProgressGame => ({
  game_id: id,
  title: `Game ${id}`,
  cover_url: null,
  release_year: 2000,
  done: false,
  completion_type: null,
  playtime_minutes: 0,
});
const row = (id: string, done: number, minutes: number): ProgressMemberRow => ({
  user: user(id),
  bar: meter(done, 40, minutes),
  counts: [meter(done, 12), meter(0, 9)],
  playtime_minutes: minutes,
  line: null,
  stamped: false,
});

const library: ProgressMembersTable = {
  count: "3 have completed something here",
  barLabel: "Library",
  columns: [
    { key: "genre:rpg", label: "Role-playing (RPG)" },
    { key: "genre:platform", label: "Platform" },
  ],
  stampColumn: false,
  groups: [{ head: null, rows: [row("1", 30, 900), row("2", 12, 4000), row("3", 12, 60)] }],
};

describe("memberGridColumns", () => {
  it("lays a column per meter with no stamp column for a page without one", () => {
    expect(memberGridColumns(library)).toBe("34px minmax(0,1.3fr) minmax(0,1.4fr) 90px 90px 90px");
  });

  it("keeps only rank, member, bar and Playtime with no extra meters", () => {
    expect(memberGridColumns({ columns: [], stampColumn: false })).toBe("34px minmax(0,1.3fr) minmax(0,1.4fr) 90px");
  });
});

describe("rankGroups", () => {
  it("ranks one headless group straight through", () => {
    const [group] = rankGroups(library.groups);
    expect(group.head).toBeNull();
    expect(group.start).toBe(1);
    expect(group.rows.map((r) => [r.row.user.user_id, r.rank])).toEqual([["1", 1], ["2", 2], ["3", 3]]);
  });

  it("carries ranks across groups and drops empty ones", () => {
    const groups = rankGroups([
      { head: { title: "Top", note: "" }, rows: [row("1", 30, 0)] },
      { head: { title: "Nobody", note: "" }, rows: [] },
      { head: null, rows: [row("2", 1, 0), row("3", 0, 5)] },
    ]);
    expect(groups.map((g) => [g.head?.title ?? null, g.start, g.rows.map((r) => r.rank)])).toEqual([
      ["Top", 1, [1]],
      [null, 2, [2, 3]],
    ]);
  });

  it("is empty for a table with nobody in it", () => {
    expect(rankGroups([{ head: null, rows: [] }])).toEqual([]);
  });
});

describe("memberHref", () => {
  it("adds the member to the page's Progress view, keeping its other params", () => {
    expect(memberHref("/companies/9?view=progress&role=published", "123")).toBe("/companies/9?view=progress&role=published&member=123");
    expect(memberHref("/platforms/4", "a b")).toBe("/platforms/4?member=a%20b");
  });

  it("goes back to the viewer's own without a member", () => {
    expect(memberHref("/platforms/4?view=progress", null)).toBe("/platforms/4?view=progress");
  });
});

describe("wallCounts", () => {
  it("counts the covers a phone hides across the page's groups", () => {
    const group = (key: string, n: number, phoneLimit: number): ProgressWallGroup => ({
      key,
      title: key,
      meter: meter(0, n),
      games: Array.from({ length: n }, (_, i) => game(i)),
      size: "small",
      numbered: false,
      phoneLimit,
    });
    expect(wallCounts([group("2001", 14, 12), group("2002", 3, 12), group("Upcoming", 0, 12)])).toEqual({ hidden: 2, total: 17 });
    expect(wallCounts([])).toEqual({ hidden: 0, total: 0 });
  });
});

describe("viewingName", () => {
  const users = [user("1", "Rowan"), user("2")];

  it("names the member shown from the table", () => {
    expect(viewingName(users, "2", true, progressMemberName)).toEqual({ user: users[1], real: "user2", name: "user2" });
  });

  it("falls back to This member for one the table doesn't list", () => {
    expect(viewingName(users, "9", true, progressMemberName)).toEqual({ user: null, real: "This member", name: "This member" });
  });

  it("calls the viewer You", () => {
    expect(viewingName(users, "1", false, progressMemberName)).toMatchObject({ real: "Rowan", name: "You" });
  });
});
