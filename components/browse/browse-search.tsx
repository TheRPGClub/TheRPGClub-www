"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { BrowseSearchConfig } from "@/lib/browse/toolbar";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

const DEBOUNCE_MS = 500;

// The shared GameDB browse field: searches as you type (debounced) and on
// Enter. It reads and writes the current address, so a filter or a sort
// survives a new search, and the URL's query re-syncs the field.
export function BrowseSearch({
  config,
  onQueryChange,
}: {
  config: BrowseSearchConfig;
  onQueryChange: (value: string) => void;
}) {
  const [query, setQuery] = useState(config.defaultValue);
  // Re-sync the input when the URL's query changes (back/forward, a link),
  // adjusting state during render rather than in an effect.
  const [syncedQuery, setSyncedQuery] = useState(config.defaultValue);
  if (syncedQuery !== config.defaultValue) {
    setSyncedQuery(config.defaultValue);
    setQuery(config.defaultValue);
  }
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onQueryChange(value), DEBOUNCE_MS);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onQueryChange(query);
  }

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <form onSubmit={handleSubmit} role="search" className="w-full min-w-0 sm:w-[28rem]">
      {/* The group pads its field after an addon; here the gap spaces them. */}
      <InputGroup
        variant="search"
        className="h-11.5 gap-2.5 px-3.5 has-[>[data-align=inline-start]]:[&>input]:pl-0"
      >
        <InputGroupAddon className="p-0">
          <Search aria-hidden className="size-4 shrink-0" />
        </InputGroupAddon>
        <Label htmlFor={config.id} variant="field" className="sr-only">
          {config.label}
        </Label>
        <InputGroupInput
          id={config.id}
          type="search"
          name={config.param ?? "q"}
          placeholder={config.placeholder}
          value={query}
          onChange={handleChange}
          className="h-full p-0 text-[0.95rem] md:text-[0.95rem]"
        />
      </InputGroup>
    </form>
  );
}
