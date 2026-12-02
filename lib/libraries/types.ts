import type { DatePrecision } from "@/lib/api/types";
import type { ProgressGame, ProgressUser } from "@/lib/progress/meter";

// Platform and Company Libraries (spec api#539): the Games view's payload
// (GET /api/v1/platforms/:id/library and /companies/:id/library?role=,
// ticket api#541) and a member's Library Progress (GET .../progress,
// api#542): the Progress tab's meters and covers, and the Games view's marks.

export type LibraryKind = "platform" | "company";

// A Company page's role switch. Developed is the default.
export type LibraryRole = "all" | "developed" | "published";

export interface LibraryTerm {
  name: string;
}

// One game of the Library: its date is its earliest Release on the Platform
// (else its first release anywhere), the first day of a vague period, null
// for TBA.
export interface LibraryGame {
  game_id: number;
  title: string;
  cover_url: string | null;
  date: string | null;
  date_precision: DatePrecision;
  genres: (LibraryTerm & { genre_id: number })[];
  themes: (LibraryTerm & { theme_id: number })[];
}

// An Add-on carries its own date and whether it is still to come.
export interface LibraryAddOn extends LibraryGame {
  upcoming: boolean;
}

export interface LibraryEntry extends LibraryGame {
  add_ons: LibraryAddOn[];
}

// An Add-on whose parent game isn't in this Library.
export interface LibraryOtherAddOn extends LibraryAddOn {
  parent_game_name: string | null;
}

export interface LibraryPage {
  kind: LibraryKind;
  id: number;
  name: string;
  // Null on a Platform.
  role: LibraryRole | null;
  // The games counted: out already and not Add-ons.
  games_count: number;
  upcoming_count: number;
  add_ons_count: number;
  // Over the counted games; null when there are none.
  first_year: number | null;
  latest_year: number | null;
  // Oldest first.
  games: LibraryEntry[];
  // Dated ones first, TBA last.
  upcoming: LibraryEntry[];
  other_add_ons: LibraryOtherAddOn[];
}

export interface LibraryMeter {
  done: number;
  // Played, not finished: Playtime counted here, no counted Completion.
  played: number;
  total: number;
  playtime_minutes: number;
}

export interface LibraryElsewhere {
  platform_id: number;
  name: string;
  // IGDB's short name ("PS5"); may be null.
  abbreviation: string | null;
}

// One counted game (out already, not an Add-on) with the member's standing
// on it, in the Games view's order: the Progress kit's game plus the
// Platforms they beat it on instead.
export interface LibraryProgressGame extends ProgressGame {
  // Other Platforms the member completed it on, only when not completed on
  // this one; always empty on a Company.
  completed_elsewhere: LibraryElsewhere[];
}

// One genre's or theme's meter, over the Library's counted games.
export type LibraryTermMeter = LibraryMeter & { name: string } & ({ genre_id: number } | { theme_id: number });

// A member's Library Progress (GET .../progress, api#542): the Library
// meter, every genre and theme present (biggest by game count first), the
// count of their Completions here with no platform (null on a Company,
// where platform is ignored) and the counted games.
export interface LibraryProgress {
  user_id: string;
  kind: LibraryKind;
  id: number;
  role: LibraryRole | null;
  meters: { library: LibraryMeter; genres: LibraryTermMeter[]; themes: LibraryTermMeter[] };
  without_platform: number | null;
  games: LibraryProgressGame[];
}

// A member on the community side: their UserSummary with their picture,
// as the Franchise members table has them.
export interface LibraryCommunityUser extends ProgressUser {
  avatar_url?: string | null;
}

// One counted game on the wall of who completed what, in the Games view's
// order: the ids of the current members who completed it, in leaderboard
// order (every one is a leaderboard row).
export interface LibraryCommunityGame {
  game_id: number;
  title: string;
  cover_url: string | null;
  date: string | null;
  date_precision: DatePrecision;
  completed_by: string[];
}

// The club's side of a Library's Progress (GET .../progress/members,
// api#543): the games at least one current member completed, every member
// with a completion or Playtime counted here (ranked by completed, then
// Playtime, then id), and the wall. A member's meter has no `played`: the
// leaderboard bars show completed only, as the Franchise members table.
export interface LibraryCommunity {
  club: { done: number; total: number };
  members: { user: LibraryCommunityUser; meter: Omit<LibraryMeter, "played"> }[];
  games: LibraryCommunityGame[];
}
