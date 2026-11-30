import type { FeatureState } from "@/lib/features";

// The Staff desk's Themes tool (spec api#530, /admin/themes): `GET
// /api/v1/theme_releases` lists every Theme the API knows with its release
// and how many Members chose it; `PATCH /api/v1/theme_releases/:key` releases
// or unreleases one. Admins and Superadmins only; the API decides.
// Client-safe: no server imports here.

export interface ThemeReleaseEntry {
  key: string;
  name: string;
  // The club default (Monthly Issue): always released, its control locked.
  default: boolean;
  released: boolean;
  // Discord user id, "system" for the seed; null when never released.
  released_by: string | null;
  released_by_name: string | null;
  released_at: string | null;
  // Members whose stored Theme is this one, whether or not they can use it.
  chosen_count: number;
}

// The Themes Feature's key in the session's `features`.
export const THEMES_FEATURE = "themes";

// A Theme key as the API spells one. The API owns the list and 404s an
// unknown key, so the action checks only the shape.
export function isThemeKey(key: unknown): key is string {
  return typeof key === "string" && /^[a-z0-9-]{1,64}$/.test(key);
}

// What a pick on a Theme's Released / Unreleased control does: nothing (the
// default is locked, or it already has that state), save at once, or ask
// first. Unreleasing asks only when Members have chosen the Theme; releasing
// never asks.
export type ReleaseStep = "none" | "save" | "confirm";

export function releaseStep(entry: ThemeReleaseEntry, released: boolean): ReleaseStep {
  if (entry.default || entry.released === released) return "none";
  if (!released && entry.chosen_count > 0) return "confirm";
  return "save";
}

export function releasedCount(entries: readonly ThemeReleaseEntry[]): number {
  return entries.filter((e) => e.released).length;
}

// "1 Theme", "2 Themes".
export function themesText(count: number): string {
  return `${count} ${count === 1 ? "Theme" : "Themes"}`;
}

// The desk header's note on when a release reaches Members: on their next
// page only while the Themes Feature is Live.
export function releaseReachNote(state: FeatureState | null): string {
  if (state === "live") return "Changes reach Members on their next page";
  if (state === null) return "Releases reach Members only while Themes is Live";
  return "Releases reach Members once Themes is Live";
}

// "1 Member", "12 Members".
export function membersText(count: number): string {
  return `${count} ${count === 1 ? "Member" : "Members"}`;
}

// The unrelease confirm's sentence.
export function unreleaseWarning(count: number, defaultName: string): string {
  return `Chosen by ${membersText(count)}. They'll see ${defaultName} until it's released again.`;
}

// Whether the seed released a Theme (`released_by` "system"): the desk says
// "Released at launch" and names no one.
export function releasedAtLaunch(entry: Pick<ThemeReleaseEntry, "released_by">): boolean {
  return entry.released_by === "system";
}

// Who released a Theme: the member's name; null for the seed (released at
// launch) or when it was never released.
export function releaserName(entry: Pick<ThemeReleaseEntry, "released_by" | "released_by_name">): string | null {
  if (!entry.released_by || releasedAtLaunch(entry)) return null;
  return entry.released_by_name ?? entry.released_by;
}

// A release date as the desk prints it ("30 Nov 2026"), read in UTC so the
// server and the browser agree.
export function releaseDate(iso: string | null): string | null {
  if (!iso) return null;
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return null;
  return at.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// The Themes Feature bar's sentence for its state; null when unread.
export function themesFeatureLine(state: FeatureState | null): string {
  switch (state) {
    case "live":
      return "The Themes Feature is Live: every Member can choose a released Theme.";
    case "preview":
      return "The Themes Feature is in Preview: only staff can choose a Theme. Releases reach Members once it's Live.";
    case "off":
      return "The Themes Feature is Off: everyone wears the club default. Releases reach Members once it's Live.";
    default:
      return "Couldn't read the Themes Feature's state. Releases reach Members only while it's Live.";
  }
}
