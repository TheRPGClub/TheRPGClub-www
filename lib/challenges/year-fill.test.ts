import { describe, expect, it } from "vitest";
import type { MovableGame } from "@/lib/challenges/slots";
import type { PastPlay } from "@/lib/challenges/slot-requests";
import { eligibleYears, onePerGame, yearChoices } from "@/lib/challenges/year-fill";

const past = (completion_id: number, game_id: number, completed_at: string | null, open_years: number[], title = `Game ${game_id}`): PastPlay => ({
  completion_id,
  game_id,
  title,
  cover_url: null,
  completed_at,
  open_years,
});

const movable = (game_id: number, year: number | null, moveYears: number[], title = `Game ${game_id}`): MovableGame => ({
  game_id,
  title,
  cover_url: null,
  year,
  moveYears,
});

describe("onePerGame", () => {
  it("keeps the latest dated Game Completion of a game Cleared twice", () => {
    const kept = onePerGame([past(1, 10, "2019-03-01", [2001]), past(2, 10, "2023-05-02", [2001]), past(3, 11, null, [2001])]);
    expect(kept.map((p) => p.completion_id)).toEqual([2, 3]);
  });

  it("prefers a dated Game Completion over an undated one", () => {
    expect(onePerGame([past(1, 10, null, [2001]), past(2, 10, "2010-01-01", [2001])]).map((p) => p.completion_id)).toEqual([2]);
    expect(onePerGame([past(2, 10, "2010-01-01", [2001]), past(1, 10, null, [2001])]).map((p) => p.completion_id)).toEqual([2]);
  });
});

describe("yearChoices", () => {
  const history = [past(1, 10, "2019-03-01", [2001, 2014], "Final Fantasy X"), past(2, 10, "2022-03-01", [2001, 2014], "Final Fantasy X"), past(3, 11, "2020-01-01", [1998])];
  const onRun = [movable(20, 1999, [2014], "Kingdom Hearts"), movable(21, 2003, [2005])];

  it("lists what fits the year from both sources, one entry per game", () => {
    const choices = yearChoices(2014, history, onRun);
    expect(choices.onRun.map((g) => g.game_id)).toEqual([20]);
    expect(choices.past.map((p) => p.completion_id)).toEqual([2]);
  });
});

describe("eligibleYears", () => {
  it("is every open year some game could fill", () => {
    expect([...eligibleYears([past(1, 10, null, [2001, 2014])], [movable(20, 1999, [2005])])].sort()).toEqual([2001, 2005, 2014]);
  });
});
