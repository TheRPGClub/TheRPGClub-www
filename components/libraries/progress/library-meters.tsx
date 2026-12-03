"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { meterPanel, TERM_LABEL, termKind, theseWord, type TermKind } from "@/lib/libraries/progress";
import type { LibraryProgress } from "@/lib/libraries/types";
import { Button, ButtonLink } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";
import { MeterList } from "@/components/libraries/progress/meter-list";
import { RadialDial } from "@/components/libraries/progress/radial-dial";

// The top of a Library's Progress tab (www#280, design pick www#277: Radial):
// the dial at the left, at the right the Genres | Themes switch with "+N
// more", the list, the note that a game counts in each of its genres, and
// the no-platform nudge. Phones stack the switch, the dial, then the list.
// `owner` names whose meters they are ("your", or "Rowan's" when viewing a
// member).
export function LibraryMeters({
  progress,
  nudge,
  owner = "your",
}: {
  progress: LibraryProgress;
  nudge: { text: string; href: string } | null;
  owner?: string;
}) {
  const listId = useId();
  // Genres first, or Themes when the Library's games carry no genres; a
  // side with no meters gives way to the other when the member changes.
  // A theme filter opens it on Themes, and a pick past the first six with
  // its list open.
  const { current } = useLibraryFilter();
  const [chosen, setKind] = useState<TermKind | null>(current?.startsWith("theme") ? "themes" : null);
  const kind = termKind(progress, chosen);
  const [opened, setOpen] = useState<boolean | null>(null);
  const panel = meterPanel(progress, kind);
  const open = opened ?? panel.more.some((r) => r.key === current);
  // The arc, label and list row under the pointer, lit together.
  const [hovered, onHover] = useState<string | null>(null);
  const hover = { hovered, onHover };
  const words = TERM_LABEL[kind];
  const label = `${owner.charAt(0).toUpperCase()}${owner.slice(1)} meters`;
  const hasTerms = progress.meters.genres.length > 0 || progress.meters.themes.length > 0;

  if (panel.library.meter.total === 0) {
    return (
      <section data-slot="library-meters" aria-label={label}>
        <p data-slot="shelf-empty" className="rounded-sm border border-dashed border-border-strong px-4 py-6 text-dim-foreground">
          No games here count toward {owner} meters yet: Upcoming games and Add-ons stay out of them. An Upcoming game joins once it releases.
        </p>
      </section>
    );
  }

  return (
    <section
      data-slot="library-meters"
      aria-label={label}
      className="grid grid-cols-1 gap-y-5 lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-10"
    >
      {hasTerms && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-start-2 lg:row-start-1">
          <ToggleGroup
            aria-label="Meters by"
            variant="outline"
            spacing={0}
            value={[kind]}
            onValueChange={(next) => {
              const picked = next[0] as TermKind | undefined;
              if (picked) {
                setKind(picked);
                setOpen(false);
              }
            }}
          >
            <ToggleGroupItem value="genres" className="px-3.5">Genres</ToggleGroupItem>
            <ToggleGroupItem value="themes" className="px-3.5">Themes</ToggleGroupItem>
          </ToggleGroup>
          {panel.more.length > 0 && (
            <Button variant="rail-link" size="bare" className="ml-auto" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
              {open ? `Fewer ${words.many}` : `+${panel.more.length} more ${words.many}`}
            </Button>
          )}
        </div>
      )}
      <div className="lg:col-start-1 lg:row-span-4 lg:row-start-1">
        <RadialDial panel={panel} hover={hover} />
      </div>
      <div className="lg:col-start-2 lg:row-start-2">
        <MeterList id={listId} library={panel.library} rows={open ? [...panel.shown, ...panel.more] : panel.shown} hover={hover} />
      </div>
      {panel.places && (
        <p
          data-slot="meter-note"
          className="font-label text-[0.78rem] leading-[1.35] font-bold tracking-[0.07em] text-balance text-faint-foreground lg:col-start-2 lg:row-start-3"
        >
          A game counts in each of its {words.many}, so {theseWord(panel.places.shown)} hold{panel.places.shown === 1 ? "s" : ""}{" "}
          <b className="font-extrabold text-dim-foreground">{panel.places.count}</b> places for the Library&rsquo;s{" "}
          <b className="font-extrabold text-dim-foreground">{panel.places.total}</b> games
        </p>
      )}
      {nudge && (
        <p
          data-slot="platform-nudge"
          className="relative self-end pl-[17px] text-[0.92rem] leading-[1.4] text-dim-foreground before:absolute before:top-[0.5em] before:left-0 before:size-2 before:bg-highlight lg:col-start-2 lg:row-start-4"
        >
          {nudge.text}{" "}
          <ButtonLink render={<Link href={nudge.href} />} variant="rail-link" size="bare" className="ml-1.5 inline">
            Set it
          </ButtonLink>
        </p>
      )}
    </section>
  );
}
