"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface IndexStop {
  key: string;
  label: string;
  count: number;
  done: number | null;
  played: number | null;
  upcoming: boolean;
}

// "The line" (from `xl`): the whole line in small at the page's right,
// sticky. Each row jumps to its year: the year, a little bar of its games
// with the viewer's completed part then their played-not-finished part,
// and the count. The years in view are
// marked as the page scrolls. The key closes the panel.
export function LineIndex({ stops, widest, keyNode }: { stops: IndexStop[]; widest: number; keyNode: React.ReactNode }) {
  const inView = useInView(stops.map((s) => `line-${s.key}`));
  return (
    <aside
      aria-label="The line: jump to a year"
      data-slot="library-index"
      style={{ "--widest": widest } as React.CSSProperties}
      className="sticky top-4 hidden max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[3px] bg-card px-3.5 pt-3.5 pb-4 ring-1 ring-border ring-inset xl:block"
    >
      <div data-slot="library-index-head" className="flex items-baseline justify-between gap-2 border-b-2 border-foreground pb-2">
        <h2 className="font-headline text-[1.25rem] leading-none">The line</h2>
        <span className="font-label text-[0.7rem] text-faint-foreground">Jump to a year</span>
      </div>
      <ol className="mt-2">
        {stops.map((s) => {
          const on = inView.has(`line-${s.key}`);
          return (
            <li key={s.key}>
              <a
                href={`#line-${s.key}`}
                data-slot="library-index-row"
                data-on={on || undefined}
                className={cn(
                  "relative grid h-6 grid-cols-[62px_minmax(0,1fr)_22px] items-center pl-2.5 text-faint-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-highlight",
                  on && "text-foreground before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-foreground",
                )}
              >
                <b className={s.upcoming ? "font-label text-[0.74rem]" : "font-headline text-[0.95rem] leading-none font-normal"}>{s.label}</b>
                <span
                  aria-hidden
                  data-slot="library-index-bar"
                  data-upcoming={s.upcoming || undefined}
                  style={{ "--n": s.count, "--d": s.done ?? 0, "--p": s.played ?? 0 } as React.CSSProperties}
                  className={cn(
                    "relative h-[9px] w-[calc(var(--n)*min(5.4px,100%_/_var(--widest)))]",
                    s.upcoming ? "outline-[1.5px] -outline-offset-[1.5px] outline-dim-foreground outline-dashed" : "bg-border-strong",
                  )}
                >
                  {!!s.played && (
                    <i
                      data-slot="library-index-played"
                      className="absolute inset-y-0 left-[calc(100%_*_var(--d)_/_var(--n))] w-[calc(100%_*_var(--p)_/_var(--n))] bg-faint-foreground"
                    />
                  )}
                  {!!s.done && (
                    <i data-slot="library-index-fill" className="absolute inset-y-0 left-0 w-[calc(100%_*_var(--d)_/_var(--n))] bg-highlight" />
                  )}
                </span>
                <small className="font-label text-right text-[0.74rem]">
                  {s.count}
                  <span className="sr-only"> games{s.done ? `, you completed ${s.done}` : ""}</span>
                </small>
              </a>
            </li>
          );
        })}
      </ol>
      {keyNode}
    </aside>
  );
}

// The ids of the sections now on screen.
function useInView(ids: string[]): Set<string> {
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const joined = ids.join(" ");
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      setSeen(new Set(visible));
    });
    for (const id of joined.split(" ")) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [joined]);
  return seen;
}
