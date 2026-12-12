"use client";

import { ChevronDown } from "lucide-react";
import type { FilterTerm } from "@/lib/libraries/filter";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";

// The toolbar's chips: the whole Library, the biggest genres (or themes),
// the picked one when it isn't among them, and "+N" for the rest. Pressing
// the picked chip again goes back to the whole Library. On a phone the row
// scrolls sideways; wider screens wrap it.
const CHIPS = 6;

export function TermChips({ terms, label }: { terms: FilterTerm[]; label: string }) {
  const { current, toggle } = useLibraryFilter();
  const top = terms.slice(0, CHIPS);
  const picked = terms.find((t) => t.key === current);
  const chips = picked && !top.includes(picked) ? [...top, picked] : top;
  const rest = terms.slice(CHIPS).filter((t) => t !== picked);

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5 max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-1">
      <ToggleGroup
        aria-label={label}
        variant="outline"
        size="sm"
        spacing={1}
        value={[current ?? "all"]}
        onValueChange={(next) => {
          const key = next[0];
          if (!key || key === current) return toggle(null);
          if (key === "all") return current && toggle(null);
          const term = terms.find((t) => t.key === key);
          if (term) toggle(term);
        }}
        className="max-sm:shrink-0 sm:contents"
      >
        <ToggleGroupItem value="all" className="px-3">
          All
        </ToggleGroupItem>
        {chips.map((t) => (
          <ToggleGroupItem key={t.key} value={t.key} title={t.full ?? undefined} className="px-3">
            {t.name}
            <span data-slot="term-chip-count" className="ml-1.5 tabular-nums opacity-60">
              {t.count}
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {rest.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="shrink-0 gap-1 px-2.5" />}>
            +{rest.length}
            <ChevronDown aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="max-h-80 min-w-52">
            {rest.map((t) => (
              <DropdownMenuItem key={t.key} onClick={() => toggle(t)} className="justify-between gap-4">
                <span title={t.full ?? undefined}>{t.name}</span>
                <span className="tabular-nums opacity-60">{t.count}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
