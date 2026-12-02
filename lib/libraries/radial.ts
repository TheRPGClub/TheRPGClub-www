import type { LibraryMeter } from "./types";

// The Radial meters (design pick www#277, "Meters"): one dial of nested
// notched arcs on one scale, every notch the same angle (270deg over the
// Library's size). The Library is the outer arc, one notch per game; each
// of the six biggest genres (or themes) an inner arc as long as its game
// count. Every arc starts at a zero line at 12 o'clock and runs
// counterclockwise, the member's completed notches first from the zero
// line, then those played but not finished, then the rest; each ends at the zero line in its label (top-right quarter), scale
// numbers between the Library arc and the genre arcs. Client-safe.

// The drawing's own units: the sketch's 540 x 536 desktop dial. It scales
// to its box, so the phone draws the same thing smaller.
export const RADIAL = { width: 540, height: 536, cx: 270, cy: 268 } as const;

const SWEEP = 270;
const LIBRARY_RING = { outer: 256, thickness: 20 };
const TERM_RING = { outer: 217, thickness: 14, pitch: 25 };
// The scale numbers sit between the Library arc and the first genre arc.
const SCALE_RADIUS = (LIBRARY_RING.outer - LIBRARY_RING.thickness + TERM_RING.outer) / 2;
// A notch is this share of its step at the ring's outer edge. When that is
// wider than the Library arc is deep (under ~34 games), every arc's notches
// are drawn as arc blocks with a fixed gap instead, so a small Library
// reads as a segmented ring rather than scattered squares.
const NOTCH_SHARE = 0.56;
const SECTOR_GAP = 5;
// Below this width (drawing units) notches merge into a solid band.
const MIN_NOTCH = 1.2;

export const RADIAL_TERMS = 6;
// The centre's hub (a Theme may draw it) holds the total, no wider.
const HUB_MAX = 72;

// A notch's game: completed, played but not finished (Playtime, no
// Completion), or neither.
export type NotchState = "done" | "played" | "rest";

export const NOTCH_STATES: NotchState[] = ["done", "played", "rest"];

// What a ring counts: `played` is optional (none when absent).
type RingMeter = Pick<LibraryMeter, "done" | "total"> & { played?: number };

export interface RadialNotch {
  // Degrees clockwise from 12 o'clock (negative: counterclockwise).
  angle: number;
  // Completed (the same as `state === "done"`).
  on: boolean;
  state: NotchState;
  // The arc block's outline, for a ring of `sector` notches.
  d: string | null;
}

export interface RadialRing {
  key: string;
  outer: number;
  thickness: number;
  // Ticks (a rect rotated into place) or arc blocks (their own outline).
  shape: "tick" | "sector";
  // The tick's rect in its unrotated place, straight up from the centre.
  notch: { x: number; y: number; width: number; height: number };
  // One per game, or null when they are too fine to draw apart: then the
  // ring is up to three arcs (`band`): the completed part, the played
  // part and the rest.
  notches: RadialNotch[] | null;
  band: Record<NotchState, string | null> | null;
  // The label's row: its vertical centre in drawing units.
  labelY: number;
}

export interface RadialDial {
  // No games in the Library: nothing to draw arcs against.
  empty: boolean;
  rings: RadialRing[];
  scale: { value: number; x: number; y: number }[];
  // The zero line, from above the Library arc to just under the last label.
  zero: { y1: number; y2: number };
  // The centre's hub radius, inside the innermost arc.
  hub: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

function point(r: number, deg: number): { x: number; y: number } {
  return { x: RADIAL.cx + r * Math.sin(rad(deg)), y: RADIAL.cy - r * Math.cos(rad(deg)) };
}

const fix = (n: number) => Math.round(n * 100) / 100;

// An arc along radius `r` from `a0` to `a1` degrees, counterclockwise.
function arcPath(r: number, a0: number, a1: number): string {
  const p0 = point(r, a0);
  const p1 = point(r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M ${fix(p0.x)} ${fix(p0.y)} A ${r} ${r} 0 ${large} 0 ${fix(p1.x)} ${fix(p1.y)}`;
}

// The scale's step: 1, 2 or 5 times a power of ten, the one that numbers
// the arc closest to ten times (91 games: every 10).
export function scaleStep(total: number): number {
  const rough = Math.max(total / 10, 1);
  const pow = 10 ** Math.floor(Math.log10(rough));
  const steps = [1, 2, 5, 10].map((m) => m * pow);
  const off = (s: number) => Math.abs(total / s - 10);
  return steps.reduce((best, s) => (off(s) < off(best) ? s : best));
}

// An arc block between radii `inner` and `outer`, from `a0` to `a1`.
function sectorPath(inner: number, outer: number, a0: number, a1: number): string {
  const o0 = point(outer, a0);
  const o1 = point(outer, a1);
  const i0 = point(inner, a0);
  const i1 = point(inner, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M ${fix(o0.x)} ${fix(o0.y)} A ${outer} ${outer} 0 ${large} 0 ${fix(o1.x)} ${fix(o1.y)} L ${fix(i1.x)} ${fix(i1.y)} A ${inner} ${inner} 0 ${large} 1 ${fix(i0.x)} ${fix(i0.y)} Z`;
}

function ring(
  key: string,
  outer: number,
  thickness: number,
  meter: RingMeter,
  step: number,
  shape: RadialRing["shape"],
): RadialRing {
  const width = Math.min(NOTCH_SHARE * outer * rad(step), thickness);
  const notch = { x: fix(RADIAL.cx - width / 2), y: RADIAL.cy - outer, width: fix(width), height: thickness };
  const done = Math.min(Math.max(meter.done, 0), meter.total);
  const reach = done + Math.min(Math.max(meter.played ?? 0, 0), meter.total - done);
  const stateAt = (i: number): NotchState => (i < done ? "done" : i < reach ? "played" : "rest");
  const fine = shape === "tick" && width < MIN_NOTCH;
  const mid = outer - thickness / 2;
  // The sector's gap, in degrees at the ring's middle.
  const gap = Math.min((SECTOR_GAP / mid) * (180 / Math.PI), step * 0.44);
  return {
    key,
    outer,
    thickness,
    shape,
    notch,
    notches: fine
      ? null
      : Array.from({ length: meter.total }, (_, i) => ({
          angle: fix(-(i + 0.5) * step),
          on: i < done,
          state: stateAt(i),
          d: shape === "sector" ? sectorPath(outer - thickness, outer, -i * step - gap / 2, -(i + 1) * step + gap / 2) : null,
        })),
    band: fine
      ? {
          done: done > 0 ? arcPath(mid, 0, -done * step) : null,
          played: reach > done ? arcPath(mid, -done * step, -reach * step) : null,
          rest: reach < meter.total ? arcPath(mid, -reach * step, -meter.total * step) : null,
        }
      : null,
    labelY: RADIAL.cy - outer + thickness / 2,
  };
}

// The dial for the Library meter and up to six term meters, biggest first.
export function radialDial(library: RingMeter, terms: RingMeter[]): RadialDial {
  const total = Math.max(library.total, 0);
  const step = total > 0 ? SWEEP / total : SWEEP;
  const shown = total > 0 ? terms.slice(0, RADIAL_TERMS) : [];
  const shape = NOTCH_SHARE * LIBRARY_RING.outer * rad(step) > LIBRARY_RING.thickness ? "sector" : "tick";
  const rings = [
    ring("library", LIBRARY_RING.outer, LIBRARY_RING.thickness, { done: library.done, played: library.played, total }, step, shape),
    ...shown.map((t, i) =>
      ring(
        `term-${i}`,
        TERM_RING.outer - i * TERM_RING.pitch,
        TERM_RING.thickness,
        { done: t.done, played: t.played, total: Math.min(t.total, total) },
        step,
        shape,
      ),
    ),
  ];
  const inner = rings[rings.length - 1];
  const every = scaleStep(total);
  const scale =
    total > 0
      ? Array.from({ length: Math.floor(total / every) }, (_, i) => {
          const value = (i + 1) * every;
          const p = point(SCALE_RADIUS, -value * step);
          return { value, x: fix(p.x), y: fix(p.y) };
        })
      : [];
  return {
    empty: total === 0,
    rings,
    scale,
    zero: { y1: RADIAL.cy - LIBRARY_RING.outer - 4, y2: RADIAL.cy - inner.outer + inner.thickness + 8 },
    hub: Math.min(inner.outer - inner.thickness - 6, HUB_MAX),
  };
}

// A share of the drawing, for placing the HTML labels over it.
export function radialPercent(value: number, of: "x" | "y"): string {
  return `${fix((value / (of === "x" ? RADIAL.width : RADIAL.height)) * 100)}%`;
}
