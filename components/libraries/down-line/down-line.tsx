import { elsewhereLabel, type DownLine as Line } from "@/lib/libraries/page";
import type { LibraryKind } from "@/lib/libraries/types";
import { LineStop } from "@/components/libraries/down-line/line-stop";
import { LineIndex } from "@/components/libraries/down-line/line-index";
import { LineKey } from "@/components/libraries/down-line/line-key";
import { OutsideAddOns } from "@/components/libraries/down-line/outside-add-ons";

// The Games view as The Down line (design pick www#277): a rail down the
// left with one stop per year, the year big beside it; from the stop a bar
// runs right, one cell per game, the viewer's completed part filled from the
// rail side, with the year's tally at its end; the year's covers flow under
// the bar in date order, Add-ons hanging under their game. Upcoming is the
// last, dashed stop, out of every total. Bars share one scale (`--u`, a
// game's cell), shrunk so the widest year still fits its row. The view is a
// container (`line`): under its first step it takes the phone's measures.
// From `xl` "The line" panel at the right jumps to a year; under it the key
// sits above the line. Reading order is date order; the panel comes last.
export function DownLine({ line, kind, here, marked }: { line: Line; kind: LibraryKind; here: string; marked: boolean }) {
  if (line.stops.length === 0 && line.outside.length === 0) {
    return (
      <p data-slot="shelf-empty" className="rounded-sm border border-dashed border-border-strong px-4 py-6 text-dim-foreground">
        No games here in GameDB yet.
      </p>
    );
  }
  const sample = line.stops.flatMap((s) => s.games).find((g) => g.elsewhere.length > 0)?.elsewhere[0];
  const key = { kind, here, done: line.done, elsewhere: sample ? elsewhereLabel(sample) : null, addOns: line.stops.some((s) => s.addOns > 0), upcoming: line.stops.some((s) => s.upcoming) };
  return (
    <div className="grid items-start gap-9 xl:grid-cols-[minmax(0,1fr)_13.25rem]">
      <div data-slot="library-line" className="@container/line min-w-0">
        <LineKey {...key} className="mb-3 xl:hidden" />
        {line.stops.length > 0 && (
          <div
            style={{ "--widest": line.widest } as React.CSSProperties}
            className="[--gap:min(2px,calc(var(--u)_/_5))] [--u:min(9px,calc((100cqw_-_98px_-_8.5rem)_/_var(--widest)))] @xl/line:[--u:min(34px,calc((100cqw_-_140px_-_15rem)_/_var(--widest)))]"
          >
            {line.stops.map((stop, i) => (
              <LineStop key={stop.key} stop={stop} first={i === 0} marked={marked} />
            ))}
          </div>
        )}
        {line.outside.length > 0 && <OutsideAddOns groups={line.outside} />}
      </div>
      {line.stops.length > 0 && (
        <LineIndex
          stops={line.stops.map((s) => ({ key: s.key, label: s.label, count: s.games.length, done: s.done, played: s.played, upcoming: s.upcoming }))}
          widest={line.widest}
          keyNode={<LineKey {...key} stacked />}
        />
      )}
    </div>
  );
}
