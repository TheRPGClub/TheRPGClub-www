"use client";

import { useState } from "react";
import type { ThemeReleaseEntry } from "@/lib/theme-releases";
import { ThemeSpecimenCard } from "./theme-specimen-card";

// The specimen sheet (design pick 2026-11-30, www#261): every Theme as a
// specimen card, two across from lg, one across below. A saved release
// replaces its Theme's entry.
export function ThemeSheet({ entries }: { entries: ThemeReleaseEntry[] }) {
  const [rows, setRows] = useState(entries);
  const defaultName = rows.find((row) => row.default)?.name ?? "the club default";

  const onSaved = (entry: ThemeReleaseEntry) => {
    setRows((current) => current.map((row) => (row.key === entry.key ? entry : row)));
  };

  if (rows.length === 0) {
    return (
      <p className="mt-6 rounded-md border border-dashed border-border-strong px-4 py-8 text-center text-sm text-dim-foreground">
        The club&apos;s server lists no Themes.
      </p>
    );
  }

  return (
    <div data-slot="theme-sheet" className="mt-6 grid items-start gap-7 lg:grid-cols-2">
      {rows.map((entry) => (
        <ThemeSpecimenCard key={entry.key} entry={entry} defaultName={defaultName} onSaved={onSaved} />
      ))}
    </div>
  );
}
