"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  searchInput,
  searchPushed,
  searchTyped,
  searchUrlChanged,
} from "@/lib/franchises/search-input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

const DEBOUNCE_MS = 400;

// An index's search ("Find a Franchise", "Find a Platform"): searches as
// you type (debounced, replacing the history entry) and on Enter (a new
// one), from page one keeping `kept` (the sort, a Company index's role). A
// search looks through every name, so it lets go of anything else (the
// Franchises' letter). Its own searches landing late never overwrite what
// was typed since; anything else that changes the URL drops a pending
// search (lib/franchises/search-input). "/" anywhere on the page outside a
// field jumps to it.
export function IndexSearch({
  q,
  href,
  path,
  kept,
  label,
  id,
}: {
  q: string;
  // The page's URL, written as this field writes it: `path`, then `q`,
  // then the kept parts in order.
  href: string;
  path: string;
  kept: Record<string, string>;
  // "Find a Franchise".
  label: string;
  // The field's id.
  id: string;
}) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState(() => searchInput(href, q));
  // Bumped when another change to the URL drops the pending search.
  const [dropped, setDropped] = useState(0);
  if (state.seen !== href) {
    const { next, cancel } = searchUrlChanged(state, href, q);
    setState(next);
    if (cancel) setDropped((n) => n + 1);
  }
  const query = state.query;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const go = (value: string, replace: boolean) => {
    const to = searchHref(path, value, kept);
    setState((s) => searchPushed(s, to, value.trim()));
    if (replace) router.replace(to, { scroll: false });
    else router.push(to, { scroll: false });
  };

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, [dropped]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const at = e.target as HTMLElement | null;
      if (at?.closest("input, textarea, select, [contenteditable=true]"))
        return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <form
      role="search"
      className="flex min-w-0 flex-1 basis-72 sm:max-w-[26rem]"
      onSubmit={(e) => {
        e.preventDefault();
        if (timer.current) clearTimeout(timer.current);
        go(query, false);
      }}
    >
      <InputGroup
        variant="search"
        className="h-11.5 gap-2.5 px-3.5 has-[>[data-align=inline-start]]:[&>input]:pl-0"
      >
        <InputGroupAddon className="p-0">
          <Search aria-hidden className="size-4 shrink-0" />
        </InputGroupAddon>
        <Label htmlFor={id} variant="field" className="sr-only">
          {label}
        </Label>
        <InputGroupInput
          ref={input}
          id={id}
          type="search"
          name="q"
          placeholder={label}
          aria-keyshortcuts="/"
          value={query}
          onChange={(e) => {
            const value = e.target.value;
            setState((s) => searchTyped(s, value));
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => go(value, true), DEBOUNCE_MS);
          }}
          className="h-full p-0 text-[0.95rem] md:text-[0.95rem]"
        />
        <InputGroupAddon align="inline-end" className="p-0 max-sm:hidden">
          <kbd className="font-label rounded-xs px-1.5 py-0.5 text-[0.72rem] leading-none font-bold text-faint-foreground shadow-[inset_0_0_0_1px_var(--color-border-strong)]">
            /
          </kbd>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

function searchHref(path: string, q: string, kept: Record<string, string>): string {
  const ps = new URLSearchParams();
  if (q.trim()) ps.set("q", q.trim());
  for (const [key, value] of Object.entries(kept)) ps.set(key, value);
  return `${path}${ps.size ? `?${ps}` : ""}`;
}
