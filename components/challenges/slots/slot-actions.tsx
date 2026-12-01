"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { RunMatrix } from "@/lib/challenges/slots";
import { eligibleYears } from "@/lib/challenges/year-fill";
import { usePastPlay } from "@/hooks/use-past-play";
import { MoveDialog, type ShownGame } from "@/components/challenges/slots/move-dialog";
import { PastPickDialog } from "@/components/challenges/slots/past-pick-dialog";
import { YearPicker } from "@/components/challenges/slots/year-picker";

// What a Run panel's tiles and buttons can open: the Move menu (for one game,
// or to choose the game first), the past-play picker (any open year, from
// the panel button) and the year picker (one open year, from its tile).
// `own` is the viewer's own Active Run; `pastPlay` is Counts past play.
// Other Runs are read-only: a Cleared tile links to the game instead.

interface SlotActions {
  own: boolean;
  pastPlay: boolean;
  openGame: (game: ShownGame) => void;
  openMove: () => void;
  openPick: () => void;
  // The year picker for one open year, and the open years a game can fill.
  openYear: (year: number) => void;
  eligible: Set<number>;
}

const SlotActionsContext = createContext<SlotActions>({
  own: false,
  pastPlay: false,
  openGame: () => {},
  openMove: () => {},
  openPick: () => {},
  openYear: () => {},
  eligible: new Set(),
});

export function useSlotActions() {
  return useContext(SlotActionsContext);
}

export function SlotActionsProvider({
  runId,
  matrix,
  own,
  pastPlay,
  children,
}: {
  runId: number;
  matrix: RunMatrix;
  own: boolean;
  pastPlay: boolean;
  children: React.ReactNode;
}) {
  const [move, setMove] = useState<{ game: ShownGame | null } | null>(null);
  const [picking, setPicking] = useState(false);
  // The year picker: open or not, and the year it shows (kept while it
  // animates closed).
  const [picker, setPicker] = useState<{ year: number; open: boolean } | null>(null);
  // Earlier play is read once for the whole Run (and again when its open
  // years change), so the tiles can say which years have a game for them.
  const history = usePastPlay(runId, own && pastPlay, matrix.openYears.join(","));
  const past = own && pastPlay ? history.items : null;
  const value = useMemo<SlotActions>(() => {
    const movable = own ? matrix.movable : [];
    return {
      own,
      pastPlay: own && pastPlay,
      openGame: (game) => setMove({ game }),
      openMove: () => setMove({ game: null }),
      openPick: () => setPicking(true),
      openYear: (year) => setPicker({ year, open: true }),
      eligible: eligibleYears(own && pastPlay ? (history.items ?? []) : [], movable),
    };
  }, [own, pastPlay, matrix.movable, history.items]);
  return (
    <SlotActionsContext.Provider value={value}>
      {children}
      {own && <MoveDialog runId={runId} state={move} games={matrix.movable} onState={setMove} />}
      {own && picker && (
        <YearPicker
          key={picker.year}
          runId={runId}
          year={picker.year}
          open={picker.open}
          past={past}
          movable={matrix.movable}
          pastPlay={pastPlay}
          onClose={() => setPicker({ ...picker, open: false })}
        />
      )}
      {own && pastPlay && <PastPickDialog runId={runId} year={null} open={picking} onClose={() => setPicking(false)} />}
    </SlotActionsContext.Provider>
  );
}
