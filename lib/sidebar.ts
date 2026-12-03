// The sidebar's map of the site (spec api#416): Dashboard, the member's
// Pinned Pages, then the Browse groups. The API owns which pages can be
// pinned and who may see each (ADR 0012); the website owns where each key
// goes, its group, label and one-line note. Client-safe: no server imports.
import { featureView, type FeatureKey, type SessionFeature } from "@/lib/features";
import { CODEX_PATH } from "@/lib/codex/paths";
import { PATCH_NOTES_PATH } from "@/lib/patch-notes/paths";
import { RELEASES_PATH } from "@/lib/release-calendar";
import { ROADMAP_PATH } from "@/lib/roadmap/tree";
import { staffSectionsFor, type StaffSectionKey } from "@/lib/staff";
import type { SessionMembership } from "@/lib/auth-types";

export type SidebarGroupKey = "play" | "games" | "club" | "staff";

// The Pinned Page keys the website has a place for (the API's
// PinnedPages::PAGES).
export type PinnedPageKey =
  | "voting"
  | "gotm_history"
  | "goty"
  | "challenges"
  | "games"
  | "franchises"
  | "platforms"
  | "companies"
  | "lists"
  | "reviews"
  | "releases"
  | "achievements"
  | "journals"
  | "members"
  | "news"
  | "codex"
  | "giveaways"
  | "feedback"
  | "roadmap"
  | "patch_notes"
  | "staff_desk"
  | "voting_console"
  | "synonyms"
  | "live_events"
  | "public_reminders"
  | "feedback_review";

// Every page the sidebar lists: each is a Pinned Page.
export type SidebarPageKey = PinnedPageKey;

export interface SidebarPage {
  // The Pinned Page key the API knows it by.
  key: SidebarPageKey;
  href: string;
  label: string;
  note: string;
  group: SidebarGroupKey;
  // The Feature it belongs to; none for pages every member has.
  feature?: FeatureKey;
  // Matched only on its own path, not the pages below it (the staff desk,
  // whose tools sit under /admin).
  exact?: boolean;
  // Additional paths that identify this page as the current parent without
  // adding sidebar rows (the Games row owns the GameDB's sibling indexes).
  aliases?: readonly string[];
}

export interface SidebarGroup {
  key: SidebarGroupKey;
  label: string;
  pages: SidebarPage[];
}

export const GROUP_LABEL: Record<SidebarGroupKey, string> = {
  play: "Play",
  games: "Games",
  club: "Club",
  staff: "Staff",
};

export const CLUB_PAGES: readonly SidebarPage[] = [
  { key: "voting", href: "/voting", label: "Voting", note: "This round's picks and the vote", group: "play", feature: "voting_gotm" },
  { key: "gotm_history", href: "/gotm", label: "GOTM history", note: "Every round's winners", group: "play", feature: "voting_gotm" },
  { key: "goty", href: "/goty", label: "GOTY Vote", note: "The year's three Awards", group: "play", feature: "goty_vote" },
  { key: "challenges", href: "/challenges", label: "Challenges", note: "Years Alive, Seasonal, Secret Santa", group: "play", feature: "challenges" },
  { key: "games", href: "/games", label: "Games", note: "The club's GameDB catalogue", group: "games", feature: "game_index", aliases: ["/franchises", "/platforms", "/companies"] },
  { key: "lists", href: "/lists", label: "Lists", note: "Members' and the club's Game Lists", group: "games", feature: "game_lists" },
  { key: "reviews", href: "/reviews", label: "Reviews", note: "Every member's reviews, newest first", group: "games", feature: "reviews" },
  { key: "releases", href: RELEASES_PATH, label: "Releases", note: "What's coming out, by region", group: "games", feature: "release_calendar" },
  { key: "achievements", href: "/achievements", label: "Achievements", note: "RA, Steam and PSN unlocks", group: "games", feature: "achievement_hub" },
  { key: "journals", href: "/journals", label: "Game Journals", note: "Members' play diaries", group: "games", feature: "journals" },
  { key: "members", href: "/members", label: "Members", note: "Everyone in the club", group: "club" },
  { key: "news", href: "/news", label: "News", note: "Gaming news, by category", group: "club", feature: "news_hub" },
  { key: "codex", href: CODEX_PATH, label: "Codex", note: "Club lore and history", group: "club", feature: "club_codex" },
  { key: "giveaways", href: "/giveaways", label: "Giveaways", note: "Free keys from members", group: "club", feature: "giveaways" },
  { key: "feedback", href: "/feedback", label: "Feedback Board", note: "Ideas and bugs for the club", group: "club", feature: "feedback" },
  { key: "roadmap", href: ROADMAP_PATH, label: "Roadmap", note: "What's coming to the bot and site", group: "club", feature: "roadmap" },
  { key: "patch_notes", href: PATCH_NOTES_PATH, label: "Patch Notes", note: "What changed on the site and bot", group: "club", feature: "patch_notes" },
];

// The staff sections lib/staff.ts marks `nav`, under their Pinned Page keys.
export const STAFF_PAGE: Partial<Record<StaffSectionKey, { key: PinnedPageKey; note: string }>> = {
  overview: { key: "staff_desk", note: "What's waiting, every tool" },
  voting: { key: "voting_console", note: "Run the round" },
  synonyms: { key: "synonyms", note: "Search aliases" },
  "live-events": { key: "live_events", note: "Streams and watch parties" },
  reminders: { key: "public_reminders", note: "The bot's timed announcements" },
  feedback: { key: "feedback_review", note: "Triage the board" },
};

// The groups this viewer is shown, in order: pages for Features they aren't
// shown are left out, a group with none left is dropped, Staff by role.
export function sidebarGroups(
  features: readonly SessionFeature[] | null | undefined,
  membership: SessionMembership | null | undefined,
): SidebarGroup[] {
  const view = featureView(features);
  const club = CLUB_PAGES.filter((p) => !p.feature || view.shown(p.feature));
  const staff: SidebarPage[] = staffSectionsFor(membership).flatMap((s) => {
    const page = s.nav ? STAFF_PAGE[s.key] : undefined;
    if (!page) return [];
    return [{ ...page, href: s.href, label: s.label, group: "staff" as const, exact: s.key === "overview" }];
  });
  const pages = [...club, ...staff];
  return (Object.keys(GROUP_LABEL) as SidebarGroupKey[])
    .map((key) => ({ key, label: GROUP_LABEL[key], pages: pages.filter((p) => p.group === key) }))
    .filter((g) => g.pages.length > 0);
}

// The Pinned Pages the viewer can see, in the member's order; keys for pages
// they can't see are skipped, not lost.
export function pinnedPages(groups: readonly SidebarGroup[], keys: readonly string[]): SidebarPage[] {
  const byKey = new Map<string, SidebarPage>(
    groups.flatMap((g) => g.pages).map((p) => [p.key, p] as const),
  );
  return keys.flatMap((k) => byKey.get(k) ?? []);
}

// The path is this page's or one below it.
export function isCurrent(pathname: string, href: string, exact = false): boolean {
  return pathname === href || (!exact && pathname.startsWith(href + "/"));
}

// The page the viewer is on, by its longest matching path; null on a page
// with a fixed place (Dashboard, Settings, a profile) or one not listed.
// The Games row is the shell parent of the Franchise, Platform and Company
// indexes: its aliases keep it lit on those pages and the pages below them.
export function currentPage(groups: readonly SidebarGroup[], pathname: string): SidebarPage | null {
  let best: SidebarPage | null = null;
  let bestLength = 0;
  for (const page of groups.flatMap((g) => g.pages)) {
    for (const href of [page.href, ...(page.aliases ?? [])]) {
      if (isCurrent(pathname, href, page.exact) && (!best || href.length > bestLength)) {
        best = page;
        bestLength = href.length;
      }
    }
  }
  return best;
}
