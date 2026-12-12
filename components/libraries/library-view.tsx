import { filterPage } from "@/lib/libraries/filter";
import { downLine, libraryHref, type LibraryViewKey } from "@/lib/libraries/page";
import type { LibraryRouteProps } from "@/lib/libraries/route";
import { FranchiseSwitch } from "@/components/franchises/franchise-switch";
import { LibraryHeader } from "@/components/libraries/library-header";
import { RoleSwitch } from "@/components/libraries/role-switch";
import { DownLine } from "@/components/libraries/down-line/down-line";
import { LibraryProgressTab } from "@/components/libraries/progress/library-progress-tab";
import { FilterPending, LibraryFilterProvider } from "@/components/libraries/filter/filter-context";
import { LibraryWallToolbar } from "@/components/libraries/filter/library-wall-toolbar";

// /platforms/:id and /companies/:id (spec api#539, ticket www#279): the
// Franchise page's head and Games / Progress switch over the Library. Games
// is The Down line (design pick www#277). Progress, for everyone the
// `library_progress` Feature is open to, also marks the line's covers; its
// own view is the viewer's meters and covers (www#280) with the club's
// leaderboard and who completed what (www#281). A Company page carries the
// All / Developed / Published switch at the switch's right, kept in the
// address (`?role=`) with the member being viewed. A genre or theme filter
// (the toolbar over the games, or the Radial) follows both views: The Down
// line drops the games and years outside it.
export function LibraryView({ page, view, abbreviation, progress, terms, filter, sort }: LibraryRouteProps) {
  const shown = filterPage(page, filter);
  const line = downLine(shown, progress?.yours ?? null);
  const href = (key: LibraryViewKey) => libraryHref(page.kind, page.id, { role: page.role, view: key, filter, sort });
  const meter = progress?.yours.meters.library;
  return (
    <div className="pb-10">
      <LibraryHeader page={page} />
      <FranchiseSwitch
        franchiseId={page.id}
        current={view}
        href={(key) => href(key === "progress" ? "progress" : "games")}
        views={[
          { key: "games", label: "Games", count: page.games_count },
          ...(meter ? [{ key: "progress" as const, label: "Progress", count: `${meter.done}/${meter.total}` }] : []),
        ]}
        action={page.kind === "company" && page.role && <RoleSwitch companyId={page.id} role={page.role} view={view} member={progress?.theirs?.user_id ?? null} />}
      />
      <LibraryFilterProvider current={filter?.key ?? null}>
        {view === "progress" && progress ? (
          <LibraryProgressTab progress={progress} baseHref={href("progress")} page={page} terms={terms} filter={filter} />
        ) : (
          <div className="flex flex-col gap-5">
            <LibraryWallToolbar terms={terms} shown={shown.games.length} total={page.games.length} />
            <FilterPending>
              <DownLine line={line} kind={page.kind} here={abbreviation ?? page.name} marked={progress !== null} />
            </FilterPending>
          </div>
        )}
      </LibraryFilterProvider>
    </div>
  );
}
