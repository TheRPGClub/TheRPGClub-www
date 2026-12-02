// What a Progress wall's greys mean, and its member marks when the wall
// shows who completed what. Desktop only; the phone has no room for it.
export function ProgressLegend({ marks = false }: { marks?: boolean }) {
  const item = (swatch: string, text: string, state: string) => (
    <span className="inline-flex items-center gap-1.5">
      <i aria-hidden data-slot="progress-legend-swatch" data-state={state} className={`inline-block h-[18px] w-3.5 rounded-xs ${swatch}`} />
      {text}
    </span>
  );
  return (
    <p className="font-label mt-[18px] hidden gap-4 text-[0.74rem] leading-none font-bold tracking-[0.07em] text-faint-foreground sm:flex">
      {item("bg-foreground", "Game Completion", "done")}
      {item("bg-faint-foreground", "Played, not finished", "played")}
      {item("bg-muted shadow-[inset_0_0_0_1px_var(--color-border-strong)]", "Not played", "unplayed")}
      {marks && (
        <span className="inline-flex items-center gap-1.5">
          <i aria-hidden data-slot="progress-legend-mark" className="inline-block size-3.5 rounded-full bg-dim-foreground shadow-[0_0_0_1.5px_var(--color-background),0_0_0_3px_var(--color-highlight)]" />
          Members who completed it, yours ringed
        </span>
      )}
    </p>
  );
}
