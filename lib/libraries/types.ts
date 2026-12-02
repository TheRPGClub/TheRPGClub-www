import type { DatePrecision } from "@/lib/api/types";

// Platform and Company Libraries (spec api#539): the Games view's payload
// (GET /api/v1/platforms/:id/library and /companies/:id/library?role=,
// ticket api#541) and the parts of the viewer's Library Progress
// (GET .../progress, api#542) the Games view marks its covers with.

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
  total: number;
  playtime_minutes: number;
}

export interface LibraryElsewhere {
  platform_id: number;
  name: string;
  // IGDB's short name ("PS5"); may be null.
  abbreviation: string | null;
}

export interface LibraryProgressGame {
  game_id: number;
  done: boolean;
  // Other Platforms the member completed it on, only when not completed on
  // this one; always empty on a Company.
  completed_elsewhere: LibraryElsewhere[];
}

// The viewer's Library Progress, as far as the Games view reads it. The
// Progress tab (www#280) reads the rest of the payload.
export interface LibraryProgress {
  user_id: string;
  meters: { library: LibraryMeter };
  games: LibraryProgressGame[];
}
