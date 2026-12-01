import { monthYear, playedCount } from "@/lib/franchises/progress";
import type { FranchiseProgress } from "@/lib/franchises/types";
import { ConqueredStamp } from "@/components/franchises/progress/conquered-stamp";
import { ProgressDial } from "@/components/franchises/progress/progress-dial";

// The top of the Progress tab (pick 1E): the three dials, ruled apart. A
// Conquest presses the stamp onto the Mainline dial. (The "You · N Mainline
// to go · Playtime across the Franchise" side column was removed at the
// owner's call, 2026-12-01: each dial already carries its Playtime, and the
// Members table carries everyone's standing.)
export function ProgressDials({ progress }: { progress: FranchiseProgress }) {
  const { meters, conquered_at, games } = progress;
  const played = { mainline: playedCount(games.mainline), spin_offs: playedCount(games.spin_offs) };
  const dial = "border-r border-border";
  return (
    <div data-slot="progress-dials" className="grid grid-cols-3 items-end border-b border-border pb-5">
      <div className={dial}>
        <ProgressDial
          meter={meters.mainline}
          played={played.mainline}
          label="Mainline"
          empty={{ text: "No Mainline games yet", note: "A Regular marks them with Edit Franchise" }}
          stamp={
            conquered_at && (
              <span data-slot="conquered-pin" className="absolute -top-1.5 right-1 origin-top-right scale-[0.62] lg:scale-100">
                <ConqueredStamp date={monthYear(conquered_at)} />
              </span>
            )
          }
        />
      </div>
      <div className={dial}>
        <ProgressDial
          meter={meters.all}
          played={played.mainline + played.spin_offs}
          label="Mainline + spin-offs"
          shortLabel="Everything"
          empty={{ text: "No games yet", note: "None linked" }}
        />
      </div>
      <div>
        <ProgressDial meter={meters.spin_offs} played={played.spin_offs} label="Spin-offs" empty={{ text: "No spin-offs yet", note: "None linked" }} />
      </div>
    </div>
  );
}
