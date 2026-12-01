import type { MovableGame } from "@/lib/challenges/slots";
import type { PastPlay } from "@/lib/challenges/slot-requests";

// Filling one open year of your Slots Run (surface brief challenges-slots,
// the year drawer): the games that can go there, from two sources.

// One entry per game: a game Cleared more than once before the Run offers
// its latest dated Game Completion (an undated one only when it has none).
export function onePerGame(past: PastPlay[]): PastPlay[] {
  const byGame = new Map<number, PastPlay>();
  for (const p of past) {
    const kept = byGame.get(p.game_id);
    if (!kept || later(p, kept)) byGame.set(p.game_id, p);
  }
  return [...byGame.values()];
}

function later(a: PastPlay, b: PastPlay): boolean {
  if (!a.completed_at) return false;
  return !b.completed_at || a.completed_at > b.completed_at;
}

// The games that fit `year`: `onRun`, games Cleared on the Run that move
// here; `past`, earlier Game Completions that are picked (one per game).
export function yearChoices(year: number, past: PastPlay[], movable: MovableGame[]) {
  return {
    onRun: movable.filter((g) => g.moveYears.includes(year)),
    past: onePerGame(past.filter((p) => p.open_years.includes(year))),
  };
}

// The open years some game could fill now: the tiles that say so.
export function eligibleYears(past: PastPlay[], movable: MovableGame[]): Set<number> {
  return new Set([...past.flatMap((p) => p.open_years), ...movable.flatMap((g) => g.moveYears)]);
}
