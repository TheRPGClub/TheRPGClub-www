import { libraryMembers, wallMarks } from "@/lib/libraries/community";
import { completedGamesHref, libraryWall, platformNudge } from "@/lib/libraries/progress";
import type { LibraryRouteProgress } from "@/lib/libraries/route";
import { viewingName } from "@/lib/progress/kit";
import { progressMemberAvatar, progressMemberName } from "@/lib/progress/meter";
import { PreviewBadge } from "@/components/feature/preview-badge";
import { LibraryMeters } from "@/components/libraries/progress/library-meters";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { ProgressMembers } from "@/components/progress/progress-members";
import { ProgressViewingBar } from "@/components/progress/progress-viewing-bar";
import { ProgressWall } from "@/components/progress/progress-wall";

// A Platform's or Company's Progress tab (spec api#539, behind Library
// Progress), a column of sections: the Radial meters (www#280), the club's
// leaderboard led by the club's row, then the cover wall with who completed
// each game marked under it (www#281). Pressing a member swaps the meters
// and the covers to theirs (`&member=`, under the Viewing bar); the
// leaderboard and the marks stay the club's.
export function LibraryProgressTab({ progress, baseHref }: { progress: LibraryRouteProgress; baseHref: string }) {
  const { yours, theirs, community, preview } = progress;
  const shown = theirs ?? yours;
  const users = community?.members.map((m) => m.user) ?? [];
  const who = viewingName(users, shown.user_id, Boolean(theirs), progressMemberName);
  const text = theirs ? null : platformNudge(yours.without_platform);
  const marks = community && wallMarks(community, yours.user_id);
  return (
    <div data-slot="library-progress" className="flex flex-col gap-6">
      {preview && <PreviewBadge className="self-start" />}
      {theirs && (
        <div data-slot="library-progress-viewing" className="-mb-2">
          <ProgressViewingBar name={who.name} avatar={who.user ? progressMemberAvatar(who.user) : null} backHref={baseHref} />
        </div>
      )}
      <LibraryMeters
        key={shown.user_id}
        progress={shown}
        owner={theirs ? `${who.real}'s` : "your"}
        nudge={text ? { text, href: completedGamesHref(yours.user_id) } : null}
      />
      {community && (
        <div data-slot="library-progress-members">
          <ProgressMembers
            table={libraryMembers(community)}
            baseHref={baseHref}
            viewerId={yours.user_id}
            selectedId={theirs?.user_id ?? null}
            className="mt-0"
          />
        </div>
      )}
      {shown.games.length > 0 && (
        <section data-slot="library-progress-wall" aria-label={theirs ? `${who.real}'s games` : "Your games"}>
          <ProgressLegend marks={Boolean(marks)} />
          <ProgressWall key={shown.user_id} groups={libraryWall(shown, marks)} />
        </section>
      )}
    </div>
  );
}
