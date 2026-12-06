import { libraryMembers, wallMarks } from "@/lib/libraries/community";
import { filterGameIds, type FilterTerm, type FilterTerms } from "@/lib/libraries/filter";
import { completedGamesHref, libraryWall, platformNudge } from "@/lib/libraries/progress";
import type { LibraryRouteProgress } from "@/lib/libraries/route";
import type { LibraryPage } from "@/lib/libraries/types";
import { viewingName } from "@/lib/progress/kit";
import { progressMemberAvatar, progressMemberName } from "@/lib/progress/meter";
import { PreviewBadge } from "@/components/feature/preview-badge";
import { LibraryMeters } from "@/components/libraries/progress/library-meters";
import { ProgressMembers } from "@/components/progress/progress-members";
import { ProgressViewingBar } from "@/components/progress/progress-viewing-bar";
import { FilterPending } from "@/components/libraries/filter/filter-context";
import { LibraryWallSection } from "@/components/libraries/filter/library-wall-section";
import { LibraryWallToolbar } from "@/components/libraries/filter/library-wall-toolbar";

// A Platform's or Company's Progress tab (spec api#539, behind Library
// Progress), a column of sections: the Radial meters (www#280), the club's
// leaderboard led by the club's row, then the cover wall with who completed
// each game marked under it (www#281). Pressing a member swaps the meters
// and the covers to theirs (`&member=`, under the Viewing bar); the
// leaderboard and the marks stay the club's. A genre or theme filter (an
// arc, a list row, the toolbar over the wall) narrows the leaderboard and
// the wall to its games; the toolbar also sorts the wall.
export function LibraryProgressTab({
  progress,
  baseHref,
  page,
  terms,
  filter,
}: {
  progress: LibraryRouteProgress;
  baseHref: string;
  page: Pick<LibraryPage, "games">;
  terms: FilterTerms;
  filter: FilterTerm | null;
}) {
  const { yours, theirs, community, preview } = progress;
  const shown = theirs ?? yours;
  const users = community?.members.map((m) => m.user) ?? [];
  const who = viewingName(users, shown.user_id, Boolean(theirs), progressMemberName);
  const text = theirs ? null : platformNudge(yours.without_platform);
  const marks = community && wallMarks(community, yours.user_id);
  const [wall] = libraryWall(shown, marks, filter && { only: filterGameIds(page, filter), name: filter.name });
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
        <FilterPending slot="library-progress-members">
          <ProgressMembers
            table={libraryMembers(community, filter?.name ?? null)}
            baseHref={baseHref}
            viewerId={yours.user_id}
            selectedId={theirs?.user_id ?? null}
            className="mt-0"
          />
        </FilterPending>
      )}
      {shown.games.length > 0 && (
        <section data-slot="library-progress-wall" aria-label={theirs ? `${who.real}'s games` : "Your games"}>
          <LibraryWallToolbar terms={terms} shown={wall.games.length} total={shown.games.length} sorting />
          <FilterPending>
            <LibraryWallSection key={shown.user_id} group={wall} marks={Boolean(marks)} />
          </FilterPending>
        </section>
      )}
    </div>
  );
}
