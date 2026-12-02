import type { CSSProperties } from "react";
import type { TileMeter } from "@/lib/libraries/index";

// The notch shape both layers share: one cell per notch, 2px apart.
const NOTCHES =
  "bg-[linear-gradient(90deg,var(--meter-notch)_0_calc(100%-2px),transparent_0)] bg-size-[calc(100%/var(--notches))_100%]";

// The tile's notched meter (design pick: Name plate): as long as the
// Library against the biggest one in the index, one notch per step of
// games (the last one partial), the viewer's completed part filled
// continuously from the left, then their played-not-finished part (the
// Franchise legend's faint grey).
// Decorative: the line under it says the numbers. A Library with nothing
// counted keeps the meter's room empty, so the tiles' lines stay level.
export function LibraryMeter({ meter }: { meter: TileMeter | null }) {
  if (!meter) return <div aria-hidden className="mt-3 h-2.5" />;
  const style = { width: `${meter.width}%`, "--notches": meter.notches } as CSSProperties;
  return (
    <div
      aria-hidden
      data-slot="library-tile-meter"
      style={style}
      className={`relative mt-3 h-2.5 [--meter-notch:var(--color-border-strong)] ${NOTCHES}`}
    >
      {meter.played !== null && meter.played > 0 && (
        <i
          data-slot="library-tile-meter-played"
          style={{ "--fill": `${meter.fill ?? 0}%`, "--played": `${meter.played}%` } as CSSProperties}
          className={`absolute inset-0 [clip-path:inset(0_calc(100%-var(--fill)-var(--played))_0_var(--fill))] [--meter-notch:var(--color-faint-foreground)] ${NOTCHES}`}
        />
      )}
      {meter.fill !== null && meter.fill > 0 && (
        <i
          data-slot="library-tile-meter-fill"
          style={{ "--fill": `${meter.fill}%` } as CSSProperties}
          className={`absolute inset-0 [clip-path:inset(0_calc(100%-var(--fill))_0_0)] [--meter-notch:var(--color-highlight)] ${NOTCHES}`}
        />
      )}
    </div>
  );
}
