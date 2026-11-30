import { apiFetch } from "@/lib/api";
import { requireAuth } from "@/lib/session";
import { canUseTier, STAFF_DESK_BACK, staffSection } from "@/lib/staff";
import { specimenPage } from "@/lib/theme-preview";
import { releasedCount, releaseReachNote, THEMES_FEATURE, themesText, type ThemeReleaseEntry } from "@/lib/theme-releases";
import { DeskHeader } from "@/components/templates/desk-header";
import { ThemeSheet } from "@/components/admin/themes/theme-sheet";
import { ThemesFeatureBar } from "@/components/admin/themes/themes-feature-bar";
import { StaffOnly } from "@/components/staff-only";

const SECTION = staffSection("themes");

export const metadata = { title: "Themes" };

// Every Theme in the API's code list with its release and chosen count. Null
// when the list can't be read.
async function fetchThemeReleases(): Promise<ThemeReleaseEntry[] | null> {
  try {
    const res = await apiFetch("/api/v1/theme_releases", { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as { data: ThemeReleaseEntry[] };
    return Array.isArray(body.data) ? body.data : null;
  } catch {
    return null;
  }
}

// /admin/themes (spec api#530): Admins and Superadmins release and unrelease
// each Theme, seeing it as a specimen in its own look: a live window onto
// the page `?specimen=` picks (the dashboard without one). The Themes
// Feature's state comes from the session, which lists every Feature for staff.
export default async function ThemesDeskPage({ searchParams }: { searchParams: Promise<{ specimen?: string | string[] }> }) {
  const session = await requireAuth();
  if (!canUseTier(session.membership, SECTION.tier)) {
    return <StaffOnly title={SECTION.label} tier={SECTION.tier} />;
  }

  const page = specimenPage((await searchParams).specimen);
  const entries = await fetchThemeReleases();
  const feature = session.features?.find((f) => f.key === THEMES_FEATURE)?.state ?? null;

  return (
    <div>
      <DeskHeader
        back={STAFF_DESK_BACK}
        title={SECTION.label}
        side={
          <>
            {entries && (
              <>
                <span className="tabular-nums">
                  <b>{themesText(entries.length)}</b> · {releasedCount(entries)} released
                </span>
                <br />
              </>
            )}
            {releaseReachNote(feature)}
          </>
        }
      />
      <ThemesFeatureBar state={feature} />
      {entries === null ? (
        <p data-slot="staff-alert" role="alert" className="mt-5 text-destructive">
          {"Couldn't load the Themes. Refresh to try again."}
        </p>
      ) : (
        <ThemeSheet entries={entries} page={page} />
      )}
    </div>
  );
}
