import { beforeEach, describe, expect, it, vi } from "vitest";

import type { LibraryCommunity, LibraryPage, LibraryProgress } from "./types";

// Each read is held until every read the route starts in its first round
// has gone out, so a read made only after another resolves never starts.
let open = true;
let started: string[] = [];
let release: () => void = () => {};
let gate: Promise<void> = Promise.resolve();
let yoursAnswer: LibraryProgress | null = null;

function held<T>(name: string, value: T): Promise<T> {
  started.push(name);
  return gate.then(() => value);
}

const mine = { user_id: "7" } as LibraryProgress;
const rowans = { user_id: "42" } as LibraryProgress;
const club = { members: [] } as unknown as LibraryCommunity;

vi.mock("@/lib/session", () => ({
  getFeatures: async () => ({ canOpen: () => open, preview: () => false }),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));
vi.mock("./fetch", () => ({
  fetchLibrary: () => held("library", { status: "ok", page: { id: 24, games: [] } as unknown as LibraryPage }),
  fetchLibraryProgress: (_k: string, _id: number, _role: string, userId?: string) =>
    userId ? held(`progress:${userId}`, userId === "7" ? mine : rowans) : held("progress", yoursAnswer),
  fetchLibraryHolder: () => held("holder", { name: "PlayStation 4", abbreviation: "PS4" }),
  fetchLibraryCommunity: () => held("community", club),
}));

const { loadLibraryRoute } = await import("./route");

// Runs the route and lets the held reads go only after the first round:
// whatever the route asked for by then is what it asked for together.
async function load(query: Record<string, string>) {
  const run = loadLibraryRoute("platform", "24", Promise.resolve(query));
  await new Promise((resolve) => setTimeout(resolve, 0));
  const firstRound = [...started];
  release();
  return { props: await run, firstRound };
}

beforeEach(() => {
  open = true;
  started = [];
  yoursAnswer = mine;
  gate = new Promise((resolve) => {
    release = resolve;
  });
});

describe("loadLibraryRoute", () => {
  it("reads the club and the member being viewed with the rest, on Progress", async () => {
    const { props, firstRound } = await load({ view: "progress", member: "42" });
    expect(firstRound).toEqual(expect.arrayContaining(["library", "progress", "holder", "community", "progress:42"]));
    expect(props.view).toBe("progress");
    expect(props.progress).toMatchObject({ yours: mine, theirs: rowans, community: club });
  });

  it("reads neither on the Games view", async () => {
    const { props, firstRound } = await load({ member: "42" });
    expect(firstRound).toEqual(["library", "progress", "holder"]);
    expect(props.view).toBe("games");
    expect(props.progress).toMatchObject({ yours: mine, theirs: null, community: null });
  });

  it("drops them when the viewer's own Progress is missing", async () => {
    yoursAnswer = null;
    const { props } = await load({ view: "progress", member: "42" });
    expect(props.view).toBe("games");
    expect(props.progress).toBeNull();
  });

  it("shows the viewer's own meters when the member is the viewer", async () => {
    const { props } = await load({ view: "progress", member: "7" });
    expect(props.progress).toMatchObject({ yours: mine, theirs: null, community: club });
  });

  it("asks for nothing of Progress when the Feature is closed", async () => {
    open = false;
    const { props, firstRound } = await load({ view: "progress", member: "42" });
    expect(firstRound).toEqual(["library", "holder"]);
    expect(props.view).toBe("games");
    expect(props.progress).toBeNull();
  });
});
