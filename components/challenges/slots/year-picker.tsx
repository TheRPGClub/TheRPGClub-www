"use client";

import { useTransition } from "react";
import { moveSlotAction, pastPickAction } from "@/app/actions/challenge-slots";
import { formatFullDay } from "@/lib/challenges/dates";
import type { MovableGame } from "@/lib/challenges/slots";
import type { PastPlay } from "@/lib/challenges/slot-requests";
import { yearChoices } from "@/lib/challenges/year-fill";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useRunNotice } from "@/components/challenges/run-notice";
import { FillCover } from "@/components/challenges/slots/fill-cover";
import { YearShelf } from "@/components/challenges/slots/year-shelf";

// The year picker (the B+C mix the owner chose, as a dialog, 2026-12-01):
// fills one open year from two carousels: games Cleared on this Run that
// also fit it (a slot move) and earlier Game Completions (a past-play pick,
// one per game). Choosing a cover does it; a refusal goes to the panel's
// notice slip. `year` stays drawn while the dialog animates closed.
export function YearPicker({
  runId,
  year,
  open,
  past,
  movable,
  pastPlay,
  onClose,
}: {
  runId: number;
  year: number;
  open: boolean;
  past: PastPlay[] | null;
  movable: MovableGame[];
  pastPlay: boolean;
  onClose: () => void;
}) {
  const setNotice = useRunNotice();
  const [pending, startTransition] = useTransition();
  const choices = yearChoices(year, past ?? [], movable);
  const run = (refusal: string, call: () => Promise<{ ok: boolean; error?: string }>) =>
    startTransition(async () => {
      setNotice(null);
      const result = await call();
      onClose();
      if (!result.ok) setNotice({ title: refusal, message: result.error ?? "That didn't work." });
    });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="gap-6 sm:max-w-4xl">
        <DialogHeader className="flex-row flex-wrap items-end gap-x-5 gap-y-3">
          <span aria-hidden className="font-headline text-[3.5rem] leading-[0.8] text-(--challenge-tint-hi) sm:text-[4.5rem]">
            {year}
          </span>
          <div className="min-w-0 pb-0.5">
            <DialogTitle className="text-[1.5rem] leading-none">
              Fill this year<span className="sr-only"> ({year})</span>
            </DialogTitle>
            <DialogDescription>Choose one of your Cleared games released in {year}.</DialogDescription>
          </div>
        </DialogHeader>
        <div aria-live="polite" className="-mx-1 max-h-[62vh] space-y-7 overflow-y-auto px-1">
          {(choices.onRun.length > 0 || !pastPlay) && (
            <YearShelf title="On this Run" note="Moves here from the year it fills now." count={choices.onRun.length} empty={`No game on your Run fits ${year}.`}>
              {choices.onRun.map((g) => (
                <FillCover key={g.game_id} title={g.title} cover={g.cover_url} line={g.year ? `Now in ${g.year}` : "Waiting for a year"} action={`Move to ${year}`} moves pending={pending} onChoose={() => run("Not moved", () => moveSlotAction(runId, g.game_id, year))} />
              ))}
            </YearShelf>
          )}
          {pastPlay && (
            <YearShelf title="Before your Run" note="Games you Cleared before this Run started." count={choices.past.length} empty={past === null ? "Reading your games…" : `None of your earlier games was released in ${year}.`}>
              {choices.past.map((p) => (
                <FillCover key={p.completion_id} title={p.title} cover={p.cover_url ?? null} line={p.completed_at ? `Cleared ${formatFullDay(p.completed_at)}` : "Cleared, no date"} action={`Add to ${year}`} moves={false} pending={pending} onChoose={() => run("Not added", () => pastPickAction(runId, p.completion_id, year))} />
              ))}
            </YearShelf>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
