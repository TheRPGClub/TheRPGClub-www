"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  sortLabel,
  sortValue,
  type BrowseSort as BrowseSortConfig,
} from "@/lib/browse/toolbar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

// The Sort key and its popover: the closed key always reads "Sort · value".
// A pick applies to the address and closes the popover.
export function BrowseSort({
  sort,
  params,
  onSelect,
}: {
  sort: BrowseSortConfig;
  params: URLSearchParams;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = sortValue(params, sort);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={<Button type="button" variant="outline" />}
        className="gap-2"
      >
        <span>Sort · {sortLabel(params, sort)}</span>
        <ChevronDown aria-hidden className="size-3.5" />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} className="w-[15rem] p-0">
        <div data-slot="browse-sort-panel">
          <PopoverTitle>Sort</PopoverTitle>
          {sort.options.map((option) => {
            const selected = option.value === current;
            return (
              <Button
                key={option.value}
                type="button"
                variant="filter-option"
                aria-pressed={selected}
                className="w-full justify-start"
                onClick={() => {
                  onSelect(option.value);
                  setOpen(false);
                }}
              >
                {option.label}
                {selected && <Check data-slot="browse-option-check" aria-hidden />}
              </Button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
