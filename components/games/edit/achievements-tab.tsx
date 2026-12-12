"use client";

import type { AchievementSetRef, AchievementsStage } from "@/lib/games/game-edit/achievements";
import {
  achievementPicked,
  achievementsView,
  stageAchievementLink,
  stageAchievementUnlink,
  unstageAchievement,
} from "@/lib/games/game-edit/achievements";
import { EditSection } from "@/components/games/edit/edit-section";
import { AchievementLinkSearch } from "@/components/games/edit/achievement-link-search";
import { AchievementRow } from "@/components/games/edit/achievement-row";

// The Achievements tab: the game's linked Achievement Sets, each with
// Unlink, and a search at the right to link another by title. Links show
// as Added and unlinks struck through as Unlinking, each with an undo,
// until Save all. Admins only (the tab is gated in tabs.ts).
export function AchievementsTab({
  loaded,
  staged,
  error,
  onStage,
}: {
  loaded: AchievementSetRef[];
  staged: AchievementsStage | undefined;
  error?: string;
  onStage: (next: AchievementsStage | undefined) => void;
}) {
  const rows = achievementsView(loaded, staged);

  return (
    <EditSection
      title="Achievements"
      error={error}
      actions={
        <AchievementLinkSearch
          picked={(id) => achievementPicked(loaded, staged, id)}
          onPick={(set) => onStage(stageAchievementLink(loaded, staged, set))}
        />
      }
    >
      {rows.length === 0 ? (
        <p className="py-6 text-[0.95rem] text-faint-foreground">No Achievement Set is linked to this game.</p>
      ) : (
        <ul aria-label="Linked Achievement Sets">
          {rows.map((s) => (
            <AchievementRow
              key={s.id}
              set={s}
              state={s.mark === "added" ? "added" : s.mark === "unlinking" ? "unlinking" : "linked"}
              onUnlink={() => onStage(stageAchievementUnlink(loaded, staged, s.id))}
              onUndo={() => onStage(unstageAchievement(staged, s.id))}
            />
          ))}
        </ul>
      )}
    </EditSection>
  );
}
