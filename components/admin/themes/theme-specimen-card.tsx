"use client";

import { useId } from "react";
import type { ThemeReleaseEntry } from "@/lib/theme-releases";
import { useThemeRelease } from "@/hooks/use-theme-release";
import { THEMES } from "@/themes/registry";
import { ThemeSpecimen } from "./theme-specimen";
import { ThemeStrip } from "./theme-strip";

// One Theme on the specimen sheet: its specimen on top, in its own look, and
// the desk strip under it. An unreleased Theme's specimen sits behind a
// faint veil with a small "Staff only" chip on it, both in the viewer's
// Theme (themes/*/areas/staff.css). A Theme the API lists that this
// website has no stylesheet for gets a note in place of a specimen.
export function ThemeSpecimenCard({
  entry,
  defaultName,
  onSaved,
}: {
  entry: ThemeReleaseEntry;
  defaultName: string;
  onSaved: (entry: ThemeReleaseEntry) => void;
}) {
  const headingId = useId();
  const row = useThemeRelease(entry, onSaved);
  const theme = THEMES.find((t) => t.name === entry.key && !t.devOnly);

  return (
    <article data-slot="theme-sheet-card" aria-labelledby={headingId} className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card">
      <div className="relative">
        {theme ? (
          <ThemeSpecimen theme={theme.name} mode={theme.mode} />
        ) : (
          <p className="grid h-[21.5rem] place-items-center sm:h-[19rem] px-6 text-center text-sm text-dim-foreground lg:h-[23.75rem]">
            This website can&apos;t draw {entry.name} yet.
          </p>
        )}
        {!entry.released && <span aria-hidden data-slot="theme-specimen-veil" className="absolute inset-0" />}
        {!entry.released && (
          <span
            data-slot="flag-preview-chip"
            className="font-label absolute top-3 right-3 z-10 inline-flex h-[24px] items-center bg-background px-2 text-[0.72rem] font-extrabold tracking-[0.08em] text-highlight"
          >
            Staff only
          </span>
        )}
      </div>
      <ThemeStrip
        entry={entry}
        state={row}
        defaultName={defaultName}
        headingId={headingId}
        onPick={row.pick}
        onConfirm={() => row.save(false)}
        onCancel={row.cancel}
      />
    </article>
  );
}
