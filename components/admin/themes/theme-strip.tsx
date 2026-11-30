import { EyeOff } from "lucide-react";
import { membersText, releaseDate, releaserName, unreleaseWarning, type ThemeReleaseEntry } from "@/lib/theme-releases";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface StripState {
  confirming: boolean;
  busy: boolean;
  // The state the control shows: the one being saved while a save is on.
  shown: boolean;
  error: string | null;
}

// "Released 30 Nov 2026 by Ana · chosen by 12 Members"; the default says
// what it is instead.
function ReleaseLine({ entry }: { entry: ThemeReleaseEntry }) {
  const chosen = <>chosen by <strong>{membersText(entry.chosen_count)}</strong></>;
  if (entry.default) return <>The club default · {chosen} · Visitors always see it</>;
  if (!entry.released) return <>Not released · {chosen}</>;
  const date = releaseDate(entry.released_at);
  const by = releaserName(entry);
  return (
    <>
      Released{date && <> <strong>{date}</strong></>}
      {by && <> by <strong>{by}</strong></>} · {chosen}
    </>
  );
}

// A specimen's desk strip, in the viewer's Theme: the Theme's name on the
// rule, its release line, and the Released / Unreleased control (a CLUB
// DEFAULT stamp on the default, which is always released). Unreleasing a
// Theme Members chose opens a signal-orange confirm inside the strip.
export function ThemeStrip({
  entry,
  state,
  defaultName,
  headingId,
  onPick,
  onConfirm,
  onCancel,
}: {
  entry: ThemeReleaseEntry;
  state: StripState;
  defaultName: string;
  headingId: string;
  onPick: (released: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const confirmId = `${headingId}-confirm`;
  return (
    <div data-slot="theme-strip" className="border-t-2 border-foreground px-4 py-4 sm:px-5.5">
      <div className="grid items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <h2 id={headingId} className="font-headline text-[1.7rem] leading-none sm:text-[2rem]">
          {entry.name}
        </h2>
        {entry.default ? (
          <span data-slot="desk-stamp" data-size="sm" className="inline-flex w-fit items-center whitespace-nowrap text-foreground max-sm:order-last max-sm:mt-1.5 sm:row-span-2">
            Club default
          </span>
        ) : (
          <ToggleGroup
            variant="state"
            value={[state.shown ? "released" : "unreleased"]}
            aria-label={`${entry.name} release`}
            aria-busy={state.busy}
            className="grid w-fit shrink-0 grid-cols-[repeat(2,auto)] gap-0 max-sm:order-last max-sm:mt-1.5 sm:row-span-2"
          >
            <ToggleGroupItem
              value="unreleased"
              aria-expanded={entry.released ? state.confirming : undefined}
              aria-controls={entry.released ? confirmId : undefined}
              disabled={state.busy && state.shown}
              onClick={() => onPick(false)}
              className="h-9 px-3 text-[0.82rem]"
            >
              Unreleased
            </ToggleGroupItem>
            <ToggleGroupItem
              value="released"
              tone="live"
              disabled={state.busy && !state.shown}
              onClick={() => onPick(true)}
              className="h-9 px-3 text-[0.82rem]"
            >
              Released
            </ToggleGroupItem>
          </ToggleGroup>
        )}
        <p className="text-[0.86rem] text-dim-foreground tabular-nums [&_strong]:font-semibold [&_strong]:text-foreground" aria-live="polite">
          {state.busy ? "Saving..." : <ReleaseLine entry={entry} />}
        </p>
      </div>
      {state.confirming && (
        <fieldset id={confirmId} className="mt-3.5 min-w-0 rounded-md border-[1.5px] border-dashed border-destructive bg-destructive/[0.04] px-3.5 pt-1 pb-3.5">
          <legend className="font-label flex items-center gap-1.5 px-1.5 text-[0.72rem] tracking-[0.08em] text-destructive">
            <EyeOff aria-hidden className="size-[13px]" />
            Unrelease {entry.name}?
          </legend>
          <p className="mt-0.5 mb-2.5 text-[0.84rem] text-dim-foreground">
            {unreleaseWarning(entry.chosen_count, defaultName)} Their choice is kept.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="destructive-solid" disabled={state.busy} onClick={onConfirm}>
              <EyeOff data-icon="inline-start" />
              {state.busy ? "Unreleasing..." : "Unrelease"}
            </Button>
            <Button type="button" variant="outline" disabled={state.busy} onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </fieldset>
      )}
      {state.error && (
        <p role="alert" className="mt-2.5 text-sm text-destructive">
          {state.error}
        </p>
      )}
    </div>
  );
}
