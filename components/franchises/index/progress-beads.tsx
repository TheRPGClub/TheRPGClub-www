import { clampDone } from "@/lib/franchises/progress";

const MAX_BEADS = 20;

// A box set's Mainline progress as a bead per game (www#264), for a Theme
// that shows it in place of the bar beside it (the bar keeps the accessible
// value; this is aria-hidden). Hidden unless a Theme turns it on; past 20
// games, or with none, the bar stays.
export function ProgressBeads({ done, total }: { done: number; total: number }) {
  if (total <= 0 || total > MAX_BEADS) return null;
  const lit = clampDone(done, total);
  return (
    <span aria-hidden data-slot="progress-beads" className="hidden">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} data-slot="progress-bead" data-on={i < lit || undefined} />
      ))}
    </span>
  );
}
