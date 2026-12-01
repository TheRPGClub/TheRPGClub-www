import { useId } from "react";
import { dialGlass } from "@/lib/franchises/progress";

// The dial drawn as glass (www#264), for a Theme that shows it: a bead per
// game along the arc (gel when done, a second gel when played but not
// finished, faded glass when not played), or past the bead
// limit a glass rail with a gel band to the share done. Hidden unless a
// Theme turns it on (`dial-glass`); the plain arc segments stay for the
// rest. Colours come from the Theme by `data-slot`; the dial is aria-hidden.
export function DialGlass({
  done,
  total,
  geo,
  played = 0,
}: {
  done: number;
  total: number;
  geo: { width: number; stroke: number };
  // Games played but not finished: their beads follow the done ones.
  played?: number;
}) {
  const id = useId().replace(/:/g, "");
  const glass = dialGlass(done, total, geo, played);
  if (!glass) return null;
  return (
    <g data-slot="dial-glass" className="hidden">
      <defs>
        <linearGradient id={`${id}-on`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" data-slot="dial-stop" data-at="on-top" />
          <stop offset="0.6" data-slot="dial-stop" data-at="on-mid" />
          <stop offset="1" data-slot="dial-stop" data-at="on-foot" />
        </linearGradient>
        <linearGradient id={`${id}-played`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" data-slot="dial-stop" data-at="played-top" />
          <stop offset="0.6" data-slot="dial-stop" data-at="played-mid" />
          <stop offset="1" data-slot="dial-stop" data-at="played-foot" />
        </linearGradient>
        <linearGradient id={`${id}-off`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" data-slot="dial-stop" data-at="off-top" />
          <stop offset="1" data-slot="dial-stop" data-at="off-foot" />
        </linearGradient>
      </defs>
      {glass.beads?.map((b, i) => (
        <g key={i} data-slot="dial-bead" data-on={b.on || undefined} data-state={b.state}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={`url(#${id}-${b.state === "done" ? "on" : b.state === "played" ? "played" : "off"})`} />
          <ellipse data-slot="dial-bead-shine" cx={b.cx} cy={b.cy - b.r * 0.42} rx={b.r * 0.62} ry={b.r * 0.36} />
        </g>
      ))}
      {glass.rail && (
        <>
          <path data-slot="dial-rail" d={glass.rail.track} fill="none" />
          {glass.rail.band && <path data-slot="dial-band" d={glass.rail.band} fill="none" />}
          {glass.rail.gloss && <path data-slot="dial-band-gloss" d={glass.rail.gloss} fill="none" />}
        </>
      )}
    </g>
  );
}
