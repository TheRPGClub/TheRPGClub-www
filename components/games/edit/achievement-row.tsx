"use client";

import { Trophy, Undo2, Unlink, X } from "lucide-react";
import { setTitle } from "@/lib/achievements";
import type { AchievementSetRef } from "@/lib/games/game-edit/achievements";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProviderBadge } from "@/components/achievements/provider-badge";
import { StagedMark } from "@/components/games/edit/edit-section";

// One Achievement Set on the Achievements tab: its title, Provider chip,
// platform and achievement count, then Unlink. A staged unlink strikes the
// row through with Unlinking and an Undo; a staged link is marked Added
// with an X that drops it.
export function AchievementRow({
  set,
  state,
  onUnlink,
  onUndo,
}: {
  set: AchievementSetRef;
  state: "linked" | "added" | "unlinking";
  onUnlink: () => void;
  onUndo: () => void;
}) {
  const removing = state === "unlinking";
  const title = setTitle(set);
  const count = `${set.achievements_count} ${set.achievements_count === 1 ? "achievement" : "achievements"}`;
  return (
    <li className="grid grid-cols-[20px_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 border-b border-border py-2.5 sm:grid-cols-[20px_minmax(0,1fr)_auto]">
      <Trophy aria-hidden className={cn("size-4.5 text-faint-foreground", removing && "opacity-50")} />
      <div className="min-w-0">
        <span
          className={cn(
            "block truncate font-semibold",
            removing && "text-faint-foreground line-through decoration-destructive decoration-[1.5px]",
          )}
        >
          {title}
        </span>
        <span className={cn("mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] text-faint-foreground", removing && "opacity-50")}>
          <ProviderBadge provider={set.provider} />
          {set.platform_label && <span>{set.platform_label}</span>}
          <span>{count}</span>
        </span>
      </div>
      <div className="col-start-2 flex items-center gap-2.5 sm:col-start-3">
        {state === "linked" && (
          <Button variant="ghost" size="sm" aria-label={`Unlink ${title}`} onClick={onUnlink}>
            <Unlink data-icon="inline-start" />
            Unlink
          </Button>
        )}
        {state === "unlinking" && (
          <>
            <StagedMark kind="removing">Unlinking</StagedMark>
            <Button
              variant="inline-link"
              size="inline"
              aria-label={`Keep ${title} linked`}
              onClick={onUndo}
              className="gap-1 text-[0.8rem]"
            >
              <Undo2 aria-hidden className="mr-1 inline size-3.5" />
              Undo
            </Button>
          </>
        )}
        {state === "added" && (
          <>
            <StagedMark kind="added">Added</StagedMark>
            <Button variant="ghost" size="icon-xs" onClick={onUndo} aria-label={`Don't link ${title}`}>
              <X />
            </Button>
          </>
        )}
      </div>
    </li>
  );
}
