import { memberPictureSrc } from "@/lib/members/avatar";

// The Progress kit's maths (design pick 1E with 1E1, spec api#457; made
// shared for Library Progress, spec api#539): meters, dials, covers and
// members, whatever page owns them. Client-safe.

// A meter counts games done (any Game Completion, a game once) of `total`,
// with the member's Playtime on them; `total` 0 is an empty meter.
export interface ProgressMeter {
  done: number;
  total: number;
  playtime_minutes: number;
}

export type CompletionType = "Completionist" | "Main Story + Side Content" | "Main Story";

// A game on a Progress tab, with one member's standing on it.
export interface ProgressGame {
  game_id: number;
  title: string;
  cover_url: string | null;
  release_year: number | null;
  done: boolean;
  // The most thorough of the member's Completions; null when not done.
  completion_type: CompletionType | null;
  playtime_minutes: number;
  // A faint chip on the cover when the page counts the game as beaten
  // somewhere else (a Library game completed on another Platform: "PS5").
  // It never makes the game done here.
  elsewhere?: { label: string; names: string } | null;
  // The members who completed it, marked under the cover (a Library's
  // wall: who completed what); left out on a page that shows none. An
  // empty list reads "No one yet".
  completedBy?: ProgressMark[];
}

// A member's mark under a wall cover: their picture, named on hover and
// ringed when it is the viewer's.
export interface ProgressMark {
  user_id: string;
  name: string;
  src: string;
  you: boolean;
}

// The marks a cover shows (the first three) and how many more hide behind
// "+N".
export function markStack(marks: ProgressMark[], max = 3): { shown: ProgressMark[]; more: number } {
  return { shown: marks.slice(0, max), more: Math.max(marks.length - max, 0) };
}

// A member as a Progress tab names and pictures them.
export interface ProgressUser {
  user_id: string;
  username: string | null;
  global_name: string | null;
  discord_avatar?: string | null;
}

export interface DialSegment {
  // An SVG path: one arc of the upward semicircle.
  d: string;
  // A game done (paper) or still to do.
  on: boolean;
}

export interface Dial {
  width: number;
  height: number;
  cx: number;
  cy: number;
  r: number;
  // No games in the meter: one dashed arc instead of segments.
  empty: boolean;
  segments: DialSegment[];
}

// An upward semicircle with one segment per game, left to right, the done
// ones first. Segments sit a small gap apart (narrower as games grow); the
// ends meet the baseline. `stroke` is the widest stroke the dial is drawn
// with, so the arc and its stroke always fit the box.
export function dialArcs(done: number, total: number, geo: { width: number; stroke: number }): Dial {
  const { width, stroke } = geo;
  const r = (width - stroke) / 2 - 2;
  const cx = width / 2;
  const cy = r + stroke / 2 + 2;
  const height = Math.ceil(cy + 2);
  const pt = (a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy - r * Math.sin(a)).toFixed(2)}`;
  const arc = (a0: number, a1: number) => `M ${pt(a0)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${pt(a1)}`;
  const base = { width, height, cx, cy, r };
  if (!(total > 0)) return { ...base, empty: true, segments: [{ d: arc(Math.PI, 0), on: false }] };

  const lit = clampDone(done, total);
  const step = Math.PI / total;
  const gap = total > 1 ? Math.min(0.05, 0.45 / total) : 0;
  const segments = Array.from({ length: total }, (_, i) => {
    const a0 = Math.PI - i * step - (i > 0 ? gap / 2 : 0);
    const a1 = Math.PI - (i + 1) * step + (i < total - 1 ? gap / 2 : 0);
    return { d: arc(a0, a1), on: i < lit };
  });
  return { ...base, empty: false, segments };
}

// The dial drawn as glass for a Theme that wants it (Aero, www#264): a bead
// per game along the same arc while they stay big enough to read, else a
// rail (the whole arc) with a band to the share done and a thin gloss line
// just inside the band's outer edge. Null for an empty meter.
export interface DialGlass {
  // Each bead: done (a Completion), played (Playtime but not done) or not
  // played yet. Done ones come first, then played, then the rest.
  beads: { cx: number; cy: number; r: number; on: boolean; state: BeadState }[] | null;
  rail: { track: string; band: string | null; gloss: string | null } | null;
}

export const DIAL_MAX_BEADS = 24;

export type BeadState = "done" | "played" | "unplayed";

// Games played but not finished: Playtime logged, no Completion.
export function playedCount(games: Pick<ProgressGame, "done" | "playtime_minutes">[]): number {
  return games.filter((g) => coverState(g) === "played").length;
}

export function dialGlass(
  done: number,
  total: number,
  geo: { width: number; stroke: number },
  played = 0,
): DialGlass | null {
  if (!(total > 0)) return null;
  const { width, stroke } = geo;
  const r = (width - stroke) / 2 - 2;
  const cx = width / 2;
  const cy = r + stroke / 2 + 2;
  const lit = clampDone(done, total);
  const playing = Math.min(Math.max(played, 0), total - lit);
  const step = Math.PI / total;
  if (total <= DIAL_MAX_BEADS) {
    const chord = 2 * r * Math.sin(step / 2);
    const br = Math.min(stroke / 2 - 1, chord / 2 - 1.2);
    const beads = Array.from({ length: total }, (_, i) => {
      const a = Math.PI - (i + 0.5) * step;
      const state: BeadState = i < lit ? "done" : i < lit + playing ? "played" : "unplayed";
      return { cx: round(cx + r * Math.cos(a)), cy: round(cy - r * Math.sin(a)), r: round(br), on: i < lit, state };
    });
    return { beads, rail: null };
  }
  const arcAt = (radius: number, a0: number, a1: number) => {
    const pt = (a: number) => `${(cx + radius * Math.cos(a)).toFixed(2)} ${(cy - radius * Math.sin(a)).toFixed(2)}`;
    return `M ${pt(a0)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 0 1 ${pt(a1)}`;
  };
  const end = Math.PI - lit * step;
  return {
    beads: null,
    rail: {
      track: arcAt(r, Math.PI, 0),
      band: lit > 0 ? arcAt(r, Math.PI, end) : null,
      gloss: lit > 0 ? arcAt(r + stroke / 4, Math.PI - 0.04, Math.min(end + 0.04, Math.PI - 0.04)) : null,
    },
  };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

// Games done, kept within 0 and the meter's total (a count that runs past it
// fills the meter, never more).
export function clampDone(done: number, total: number): number {
  return Math.min(Math.max(done, 0), Math.max(total, 0));
}

// A whole percent, or null for an empty meter. It reads 100 only when every
// game is done, and at least 1 once one is.
export function dialPercent(rawDone: number, total: number): number | null {
  if (!(total > 0)) return null;
  const done = clampDone(rawDone, total);
  const pct = Math.round((done / total) * 100);
  if (done < total && pct >= 100) return 99;
  if (done > 0 && pct === 0) return 1;
  return pct;
}

const hours = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

// Playtime in whole hours ("1,640 h"); a few minutes read "<1 h".
export function formatPlaytime(minutes: number): string {
  if (minutes > 0 && minutes < 30) return "<1 h";
  return `${hours.format(Math.round(Math.max(minutes, 0) / 60))} h`;
}

export type CoverState = "done" | "played" | "unplayed";

// A cover on the wall: full colour with a Game Completion, grey with
// Playtime but none, darker grey never played.
export function coverState(game: Pick<ProgressGame, "done" | "playtime_minutes">): CoverState {
  if (game.done) return "done";
  return game.playtime_minutes > 0 ? "played" : "unplayed";
}

// The Playtime tag on a cover's foot. `quiet` tags are label caps.
export function playtimeTag(game: Pick<ProgressGame, "done" | "playtime_minutes">): { text: string; quiet: boolean } {
  if (game.playtime_minutes > 0) return { text: formatPlaytime(game.playtime_minutes), quiet: false };
  return { text: game.done ? "No Playtime" : "Not played", quiet: true };
}

// A member as the table and the swap bar name them: global_name, then
// username, then the Discord id (the API's rule).
export function progressMemberName(user: { user_id: string; global_name: string | null; username: string | null }): string {
  return user.global_name || user.username || user.user_id;
}

// A member's picture in the table and the dials, as the sidebar draws it
// (memberPictureSrc): Discord's image server, else the API's endpoint.
export function progressMemberAvatar(user: { user_id: string; discord_avatar?: string | null }): string {
  return memberPictureSrc(user);
}
