"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
import {
  filterValues,
  type BrowseFilterSection,
} from "@/lib/browse/toolbar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function isSelected(
  params: URLSearchParams,
  section: BrowseFilterSection,
  value: string,
): boolean {
  if (section.multiple) return filterValues(params, section).includes(value);
  return (
    params.get(section.param) === value ||
    (!params.has(section.param) && value === section.defaultValue)
  );
}

// The Filter key and its popover. Every pick applies to the address at once
// and leaves the popover open; the one clear key beside the trigger removes
// every filter but keeps the search and the sort.
export function BrowseFilter({
  sections,
  params,
  active,
  summary,
  onToggle,
  onClear,
}: {
  sections: BrowseFilterSection[];
  params: URLSearchParams;
  active: boolean;
  summary: string;
  onToggle: (section: BrowseFilterSection, value: string) => void;
  onClear: () => void;
}) {
  return (
    <Popover>
      <span data-slot="browse-filter-group" data-active={active} className="inline-flex">
        <PopoverTrigger
          render={<Button type="button" variant={active ? "selected" : "outline"} />}
          className="gap-2"
        >
          <span className="max-w-[9rem] truncate">{summary}</span>
          {!active && <ChevronDown aria-hidden className="size-3.5" />}
        </PopoverTrigger>
        {active && (
          <Button
            type="button"
            size="icon"
            variant="selected"
            data-slot="browse-filter-clear"
            aria-label="Clear filters"
            onClick={onClear}
          >
            <X />
          </Button>
        )}
      </span>
      <PopoverContent align="end" sideOffset={6} aria-label="Filter" className="w-[17rem] p-0">
        <div
          data-slot="browse-filter-panel"
          className="max-h-[min(70vh,28rem)] overflow-y-auto"
        >
          {sections.map((section) => (
            <div key={section.param} data-slot="browse-filter-section">
              <p data-slot="browse-filter-heading">{section.label}</p>
              {section.layout === "grid" ? (
                <div data-slot="browse-filter-grid">
                  {section.options.map((option) => {
                    const selected = isSelected(params, section, option.value);
                    return (
                      <Button
                        key={option.value}
                        type="button"
                        size="icon-sm"
                        variant={selected ? "selected" : "outline"}
                        aria-pressed={selected}
                        aria-label={option.ariaLabel ?? option.label}
                        onClick={() => onToggle(section, option.value)}
                      >
                        {option.label}
                      </Button>
                    );
                  })}
                </div>
              ) : (
                section.options.map((option) => {
                  const selected = isSelected(params, section, option.value);
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      variant="filter-option"
                      aria-pressed={selected}
                      aria-label={option.ariaLabel}
                      className="w-full justify-start"
                      onClick={() => onToggle(section, option.value)}
                    >
                      {option.label}
                      {selected && <Check data-slot="browse-option-check" aria-hidden />}
                    </Button>
                  );
                })
              )}
              {section.links?.map((link) => (
                <Link key={link.href} data-slot="browse-filter-link" href={link.href}>
                  {link.label}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
