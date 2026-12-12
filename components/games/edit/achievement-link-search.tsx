"use client";

import { useEffect, useState } from "react";
import { Check, Plus, Search, Trophy } from "lucide-react";
import { searchUnlinkedAchievementSetsAction } from "@/app/actions/achievement-links";
import type { AchievementSet } from "@/lib/api/types";
import { PROVIDER_LABEL, setTitle } from "@/lib/achievements";
import { achievementSetRef, type AchievementSetRef } from "@/lib/games/game-edit/achievements";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// The Achievements section's search: find an unlinked Achievement Set by
// title (debounced) and stage linking it to the game. A set staged to link
// already reads "Linked".
export function AchievementLinkSearch({
  picked,
  onPick,
}: {
  picked: (setId: number) => boolean;
  onPick: (set: AchievementSetRef) => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AchievementSet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmed = query.trim();
  const hasQuery = trimmed.length > 0;

  useEffect(() => {
    if (!hasQuery) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      const result = await searchUnlinkedAchievementSetsAction(trimmed);
      if (cancelled) return;
      if (result.ok) {
        setResults(result.data);
        setError(null);
      } else {
        setResults([]);
        setError(result.error);
      }
      setLoading(false);
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmed, hasQuery]);

  return (
    <div className="relative w-full sm:w-88">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-faint-foreground" />
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Link an Achievement Set by title"
        aria-label="Link an Achievement Set by title"
        className="pl-8"
      />
      {hasQuery && (
        <div className="absolute top-full right-0 left-0 z-20 mt-1 max-h-72 overflow-y-auto rounded-sm border border-border-strong bg-muted shadow-[0_12px_30px_rgb(0_0_0/0.45)]">
          {error ? (
            <div className="p-3">
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            </div>
          ) : (
            <ul aria-label="Matching unlinked Achievement Sets">
              {loading && results.length === 0 && <li className="px-3 py-2.5 text-xs text-faint-foreground">Searching…</li>}
              {!loading && results.length === 0 && (
                <li className="px-3 py-2.5 text-xs text-faint-foreground">No unlinked Achievement Set has that in its title.</li>
              )}
              {results.map((set) => {
                const title = setTitle(set);
                const meta = [
                  PROVIDER_LABEL[set.provider],
                  set.platform_label,
                  `${set.achievements_count} ${set.achievements_count === 1 ? "achievement" : "achievements"}`,
                ]
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <li
                    key={set.id}
                    className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-3 border-t border-border px-3 py-2 text-sm first:border-t-0"
                  >
                    <Trophy aria-hidden className="size-4 text-faint-foreground" />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{title}</span>
                      <span className="block truncate text-xs text-faint-foreground">{meta}</span>
                    </span>
                    {picked(set.id) ? (
                      <span className="font-label flex items-center gap-1 px-2 text-[0.75rem] font-extrabold tracking-[0.08em] text-faint-foreground">
                        <Check aria-hidden className="size-3.5" />
                        Linked
                      </span>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => {
                          onPick(achievementSetRef(set));
                          setQuery("");
                        }}
                        aria-label={`Link ${title}`}
                      >
                        <Plus data-icon="inline-start" />
                        Link
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
