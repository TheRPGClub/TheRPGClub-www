import { franchiseDials, franchiseMembers, franchiseWall, monthYear } from "@/lib/franchises/progress";
import { viewingName } from "@/lib/progress/kit";
import { progressMemberAvatar, progressMemberName } from "@/lib/progress/meter";
import type { FranchiseProgressView } from "@/lib/franchises/types";
import { PreviewBadge } from "@/components/feature/preview-badge";
import { ConqueredStamp } from "@/components/franchises/progress/conquered-stamp";
import { ProgressDials } from "@/components/progress/progress-dials";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { ProgressMembers } from "@/components/progress/progress-members";
import { ProgressViewingBar } from "@/components/progress/progress-viewing-bar";
import { ProgressWall } from "@/components/progress/progress-wall";

// The Progress tab (design pick 1E with 1E1, spec api#457), on the shared
// Progress kit (www#278): the dials, the cover wall, then the Members table.
// Pressing a member swaps the dials and the wall to theirs (`&member=`),
// under a "Viewing Rowan's progress · Back to yours" bar; the table stays
// and rings their row. A Conquest presses the stamp onto the Mainline dial.
export function FranchiseProgressTab({ franchiseId, progress }: { franchiseId: number; progress: FranchiseProgressView }) {
  const { yours, theirs, members, preview } = progress;
  const shown = theirs ?? yours;
  const base = `/franchises/${franchiseId}?view=progress`;
  const who = viewingName(members.map((m) => m.user), shown.user_id, Boolean(theirs), progressMemberName);

  return (
    <div data-slot="franchise-progress">
      {preview && <PreviewBadge className="mb-3" />}
      {theirs && (
        <ProgressViewingBar
          name={who.name}
          avatar={who.user ? progressMemberAvatar(who.user) : null}
          note={theirs.conquered_at && `Conquered ${monthYear(theirs.conquered_at)}`}
          backHref={base}
        />
      )}
      <ProgressDials
        dials={franchiseDials(shown)}
        stamps={{
          mainline: shown.conquered_at && (
            <span data-slot="conquered-pin" className="absolute -top-1.5 right-1 origin-top-right scale-[0.62] lg:scale-100">
              <ConqueredStamp date={monthYear(shown.conquered_at)} />
            </span>
          ),
        }}
      />
      <ProgressLegend />
      <ProgressWall key={shown.user_id} groups={franchiseWall(shown)} />
      <ProgressMembers
        table={franchiseMembers(members)}
        baseHref={base}
        viewerId={yours.user_id}
        selectedId={theirs?.user_id ?? null}
        stamp={<ConqueredStamp size="sm" />}
      />
    </div>
  );
}
