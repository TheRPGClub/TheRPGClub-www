import { releaseDateLabel } from "@/lib/releases";
import { coverState } from "@/lib/progress/meter";
import type {
  LibraryAddOn,
  LibraryElsewhere,
  LibraryEntry,
  LibraryKind,
  LibraryOtherAddOn,
  LibraryPage,
  LibraryMeter,
  LibraryProgressGame,
  LibraryRole,
} from "./types";

// The Platform and Company pages (spec api#539, ticket www#279): their
// addresses and the Games view as The Down line (design pick www#277): one
// stop per year, the year's games under it in date order, the Upcoming group
// last. Client-safe.

export const LIBRARY_ROLES: { value: LibraryRole; label: string }[] = [
  { value: "all", label: "All" },
  { value: "developed", label: "Developed" },
  { value: "published", label: "Published" },
];

// A Company page opens on Developed.
export const DEFAULT_ROLE: LibraryRole = "developed";

export function parseRole(raw: string | undefined): LibraryRole {
  return LIBRARY_ROLES.some((r) => r.value === raw) ? (raw as LibraryRole) : DEFAULT_ROLE;
}

export const KIND_LABEL: Record<LibraryKind, string> = { platform: "Platform", company: "Company" };

export type LibraryViewKey = "games" | "progress";

// A Library page's address: the Company role kept (Developed, the default,
// left out), the view (Games, the default, left out), the genre or theme
// filter, and, on Progress, the member being viewed and the wall's sort
// (A–Z, the default, left out).
export function libraryHref(
  kind: LibraryKind,
  id: number,
  {
    role = null,
    view = "games",
    member = null,
    filter = null,
    sort = "az",
  }: {
    role?: LibraryRole | null;
    view?: LibraryViewKey;
    member?: string | null;
    filter?: { kind: "genre" | "theme"; id: number } | null;
    sort?: string;
  } = {},
): string {
  const params = new URLSearchParams();
  if (kind === "company" && role && role !== DEFAULT_ROLE) params.set("role", role);
  if (view !== "games") params.set("view", view);
  if (filter) params.set(filter.kind, String(filter.id));
  if (view === "progress" && sort !== "az") params.set("sort", sort);
  if (view === "progress" && member) params.set("member", member);
  const query = params.toString();
  return `/${kind === "platform" ? "platforms" : "companies"}/${id}${query ? `?${query}` : ""}`;
}

// The role a Company link on a game page opens in, from the roles the
// Company holds on that game (IGDB's "Developer" and "Publisher"): Published
// when it only published the game, All when it did both, else Developed.
export function companyRoleFor(roles: (string | null)[]): LibraryRole {
  const developed = roles.includes("Developer");
  const published = roles.includes("Publisher");
  if (developed && published) return "all";
  return published ? "published" : DEFAULT_ROLE;
}

// The Game Index filtered to this Library, where the index has the facet:
// a Platform. The index has no Company facet (api#541's decisions).
export function gameIndexHref(kind: LibraryKind, id: number): string | null {
  return kind === "platform" ? `/games?platform=${id}` : null;
}

// "PS5" (IGDB's short name) or the Platform's name.
export function elsewhereLabel(platform: LibraryElsewhere): string {
  return platform.abbreviation || platform.name;
}

export interface LineGame {
  game_id: number;
  title: string;
  cover_url: string | null;
  // The viewer completed it here (on this Platform; anywhere on a Company).
  done: boolean;
  // Where else the viewer completed it, when not here.
  elsewhere: LibraryElsewhere[];
  // An Upcoming game's date ("Dec 2026", "TBA").
  when: string | null;
  addOns: LibraryAddOn[];
}

export interface LineStop {
  // "2015", or "upcoming".
  key: string;
  label: string;
  upcoming: boolean;
  games: LineGame[];
  // The Add-ons hanging under this stop's games.
  addOns: number;
  // The viewer's completed games here, and those played but not finished
  // (Playtime, no Completion); null without Library Progress.
  done: number | null;
  played: number | null;
}

export interface OutsideGroup {
  parent: string | null;
  games: LibraryOtherAddOn[];
}

export interface DownLine {
  stops: LineStop[];
  // The most games any stop holds: the bars' scale.
  widest: number;
  outside: OutsideGroup[];
  // The viewer's completed games in the Library; null without Progress.
  done: number | null;
}

type Marks = Map<number, { done: boolean; played: boolean; elsewhere: LibraryElsewhere[] }>;

// What The Down line reads of a member's Library Progress: their marks.
export interface LineMarks {
  meters: { library: Pick<LibraryMeter, "done"> };
  games: Pick<LibraryProgressGame, "game_id" | "done" | "playtime_minutes" | "completed_elsewhere">[];
}

export function downLine(page: LibraryPage, progress: LineMarks | null): DownLine {
  const marks: Marks = new Map(
    (progress?.games ?? []).map((g) => [
      g.game_id,
      { done: g.done, played: coverState(g) === "played", elsewhere: g.done ? [] : g.completed_elsewhere },
    ]),
  );
  const mine = progress !== null;
  const stops: LineStop[] = [];
  for (const entry of page.games) {
    const key = entry.date ? entry.date.slice(0, 4) : "undated";
    let stop = stops.at(-1);
    if (stop?.key !== key) {
      stop = { key, label: key, upcoming: false, games: [], addOns: 0, done: mine ? 0 : null, played: mine ? 0 : null };
      stops.push(stop);
    }
    addGame(stop, entry, marks, false);
  }
  if (page.upcoming.length > 0) {
    const stop: LineStop = { key: "upcoming", label: "Upcoming", upcoming: true, games: [], addOns: 0, done: null, played: null };
    for (const entry of page.upcoming) addGame(stop, entry, marks, true);
    stops.push(stop);
  }
  return {
    stops,
    widest: Math.max(1, ...stops.map((s) => s.games.length)),
    outside: outsideGroups(page.other_add_ons),
    done: progress ? progress.meters.library.done : null,
  };
}

function addGame(stop: LineStop, entry: LibraryEntry, marks: Marks, upcoming: boolean) {
  const mark = upcoming ? undefined : marks.get(entry.game_id);
  stop.games.push({
    game_id: entry.game_id,
    title: entry.title,
    cover_url: entry.cover_url,
    done: mark?.done ?? false,
    elsewhere: mark?.elsewhere ?? [],
    when: upcoming ? (releaseDateLabel(entry.date, entry.date_precision) ?? "TBA") : null,
    addOns: entry.add_ons,
  });
  stop.addOns += entry.add_ons.length;
  if (stop.done !== null && mark?.done) stop.done += 1;
  if (stop.played !== null && mark?.played) stop.played += 1;
}

// The Add-ons of games outside the Library, by parent, in the order they
// come (each parent where its first Add-on falls).
function outsideGroups(addOns: LibraryOtherAddOn[]): OutsideGroup[] {
  const groups = new Map<string, OutsideGroup>();
  for (const addOn of addOns) {
    const key = addOn.parent_game_name ?? "";
    const group = groups.get(key) ?? { parent: addOn.parent_game_name, games: [] };
    group.games.push(addOn);
    groups.set(key, group);
  }
  return [...groups.values()];
}

// How many covers wide a game's Add-on names may run (1 to 3): over the
// next covers in its stop up to the next game with Add-ons of its own, whose
// names would meet them, and past the stop's last cover into the empty row.
// On the Upcoming stop each date sits under its cover, so the names keep to
// their own. A wrap only gives them more room; the line's edge clips them.
export function addOnRoom(stop: LineStop, index: number): number {
  if (stop.upcoming) return 1;
  for (let room = 1; room < 3; room += 1) {
    const next = stop.games[index + room];
    if (!next) return 3;
    if (next.addOns.length > 0) return room;
  }
  return 3;
}

// An Add-on's name under its parent: the parent's series name dropped when
// the Add-on repeats it ("Final Fantasy XIV: Heavensward" under "Final
// Fantasy XIV: A Realm Reborn" reads "Heavensward").
export function addOnName(title: string, parent: string): string {
  const colon = parent.indexOf(":");
  const series = (colon > 0 ? parent.slice(0, colon) : parent).trim();
  const lead = `${series}:`;
  if (!title.toLowerCase().startsWith(lead.toLowerCase())) return title;
  const rest = title.slice(lead.length).trim();
  return rest || title;
}

// The head's years: "2013–2026", one year alone, or null.
export function yearSpan(page: Pick<LibraryPage, "first_year" | "latest_year">): string | null {
  const { first_year: first, latest_year: latest } = page;
  if (first === null || latest === null) return null;
  return first === latest ? String(first) : `${first}–${latest}`;
}
