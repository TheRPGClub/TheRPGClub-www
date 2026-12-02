import { completedGamesHref, libraryWall, platformNudge } from "@/lib/libraries/progress";
import type { LibraryProgress } from "@/lib/libraries/types";
import { PreviewBadge } from "@/components/feature/preview-badge";
import { LibraryMeters } from "@/components/libraries/progress/library-meters";
import { ProgressLegend } from "@/components/progress/progress-legend";
import { ProgressWall } from "@/components/progress/progress-wall";

// A Platform's or Company's Progress tab (spec api#539, behind Library
// Progress): the viewer's Radial meters (www#280), then their covers on the
// Progress kit's wall, beaten-elsewhere ones chipped. Each part is its own
// section, so the club's half (www#281: the members leaderboard with the
// club row, and viewing a member) slots in after them.
export function LibraryProgressTab({ yours, preview }: { yours: LibraryProgress; preview: boolean }) {
  const text = platformNudge(yours.without_platform);
  return (
    <div data-slot="library-progress" className="flex flex-col gap-6">
      {preview && <PreviewBadge className="self-start" />}
      <LibraryMeters progress={yours} nudge={text ? { text, href: completedGamesHref(yours.user_id) } : null} />
      {yours.games.length > 0 && (
        <section data-slot="library-progress-wall" aria-label="Your games">
          <ProgressLegend />
          <ProgressWall key={yours.user_id} groups={libraryWall(yours)} />
        </section>
      )}
    </div>
  );
}
