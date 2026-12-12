import type { AchievementSet } from "@/lib/api/types";
import type { GameEditSection } from "./engine";

// Achievements: the Achievement Sets linked to the game. Admins stage links
// of sets found by title and unlinks of linked sets, like Game Threads;
// Save all links first, then unlinks (both PATCH the set's game_id).

export interface AchievementSetRef {
  id: number;
  provider: AchievementSet["provider"];
  title: string | null;
  platform_label: string | null;
  achievements_count: number;
}

export function achievementSetRef(
  set: Pick<AchievementSet, "id" | "provider" | "title" | "platform_label" | "achievements_count">,
): AchievementSetRef {
  return {
    id: set.id,
    provider: set.provider,
    title: set.title ?? null,
    platform_label: set.platform_label ?? null,
    achievements_count: set.achievements_count,
  };
}

export interface AchievementsStage {
  link: AchievementSetRef[];
  unlink: number[];
}

export type AchievementCall =
  | { kind: "achievement.link"; setId: number }
  | { kind: "achievement.unlink"; setId: number };

const isLinked = (loaded: AchievementSetRef[], id: number) => loaded.some((s) => s.id === id);

// The staged changes that would change the record.
function effective(loaded: AchievementSetRef[], staged: AchievementsStage): AchievementsStage {
  return {
    link: staged.link.filter((s) => !isLinked(loaded, s.id)),
    unlink: staged.unlink.filter((id) => isLinked(loaded, id)),
  };
}

export const achievementsSection: GameEditSection<AchievementSetRef[], AchievementsStage, AchievementCall> = {
  label: "Achievements",
  access: "admin",
  changes: (loaded, staged) => {
    const e = effective(loaded, staged);
    return e.link.length + e.unlink.length;
  },
  plan: (loaded, staged) => {
    const e = effective(loaded, staged);
    return [
      ...e.link.map((s) => ({ kind: "achievement.link" as const, setId: s.id })),
      ...e.unlink.map((setId) => ({ kind: "achievement.unlink" as const, setId })),
    ];
  },
  apply: (loaded, staged) => {
    const e = effective(loaded, staged);
    return [...loaded.filter((s) => !e.unlink.includes(s.id)), ...e.link];
  },
  remaining: (loaded, staged, saved) => {
    const done = new Set(saved.map((c) => (c.kind === "achievement.link" ? `l${c.setId}` : `u${c.setId}`)));
    const e = effective(loaded, staged);
    return {
      link: e.link.filter((s) => !done.has(`l${s.id}`)),
      unlink: e.unlink.filter((id) => !done.has(`u${id}`)),
    };
  },
};

// The stage, or undefined once nothing is left in it.
function tidy(stage: AchievementsStage): AchievementsStage | undefined {
  return stage.link.length + stage.unlink.length > 0 ? stage : undefined;
}

const EMPTY: AchievementsStage = { link: [], unlink: [] };

// Stages a link of `set`. Linking a set staged for unlink undoes the unlink;
// linking one already linked or staged does nothing.
export function stageAchievementLink(
  loaded: AchievementSetRef[],
  staged: AchievementsStage | undefined,
  set: AchievementSetRef,
): AchievementsStage | undefined {
  const s = staged ?? EMPTY;
  if (isLinked(loaded, set.id)) return tidy({ ...s, unlink: s.unlink.filter((id) => id !== set.id) });
  if (s.link.some((x) => x.id === set.id)) return staged;
  return { ...s, link: [...s.link, { ...set }] };
}

// Stages an unlink of the linked Achievement Set `setId`.
export function stageAchievementUnlink(
  loaded: AchievementSetRef[],
  staged: AchievementsStage | undefined,
  setId: number,
): AchievementsStage | undefined {
  const s = staged ?? EMPTY;
  if (!isLinked(loaded, setId) || s.unlink.includes(setId)) return staged;
  return { ...s, unlink: [...s.unlink, setId] };
}

// Drops whatever is staged for `setId` (the Undo, or the x on an Added row).
export function unstageAchievement(
  staged: AchievementsStage | undefined,
  setId: number,
): AchievementsStage | undefined {
  if (!staged) return undefined;
  return tidy({
    link: staged.link.filter((s) => s.id !== setId),
    unlink: staged.unlink.filter((id) => id !== setId),
  });
}

export type AchievementMark = "added" | "unlinking" | null;

// The section's list: the linked sets, marked when staged for unlink, then
// the sets staged for linking.
export function achievementsView(
  loaded: AchievementSetRef[],
  staged: AchievementsStage | undefined,
): (AchievementSetRef & { mark: AchievementMark })[] {
  const e = effective(loaded, staged ?? EMPTY);
  return [
    ...loaded.map((s) => ({ ...s, mark: e.unlink.includes(s.id) ? ("unlinking" as const) : null })),
    ...e.link.map((s) => ({ ...s, mark: "added" as const })),
  ];
}

// Whether a search result is on the game already, or staged to be.
export function achievementPicked(
  loaded: AchievementSetRef[],
  staged: AchievementsStage | undefined,
  setId: number,
): boolean {
  if (isLinked(loaded, setId)) return !staged?.unlink.includes(setId);
  return !!staged?.link.some((s) => s.id === setId);
}
