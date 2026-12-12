import { describe, expect, it } from "vitest";

import type { AchievementSet } from "@/lib/api/types";
import { createGameEditSave, type StepResult } from "./engine";
import {
  achievementPicked,
  achievementSetRef,
  achievementsSection,
  achievementsView,
  stageAchievementLink,
  stageAchievementUnlink,
  unstageAchievement,
  type AchievementCall,
  type AchievementSetRef,
  type AchievementsStage,
} from "./achievements";

// Achievements through the save engine, with fake steps that record each
// call and fail on demand (the Versions pattern).
const save = createGameEditSave<{
  achievements: { loaded: AchievementSetRef[]; staged: AchievementsStage; call: AchievementCall };
}>({ achievements: achievementsSection }, ["achievements"]);

function steps(failOn?: number) {
  const calls: AchievementCall[] = [];
  const step = async (call: AchievementCall): Promise<StepResult> => {
    calls.push(call);
    return call.setId === failOn ? { ok: false, error: `Set ${call.setId} broke.` } : { ok: true };
  };
  return { calls, run: { "achievement.link": step, "achievement.unlink": step } };
}

const steam: AchievementSetRef = {
  id: 41,
  provider: "steam",
  title: "Baldur's Gate 3",
  platform_label: "Windows",
  achievements_count: 41,
};
const ra: AchievementSetRef = {
  id: 62,
  provider: "retroachievements",
  title: "Baldur's Gate 3",
  platform_label: null,
  achievements_count: 62,
};
const extra: AchievementSetRef = {
  id: 43,
  provider: "steam",
  title: "Baldur's Gate 3: Digital Deluxe Edition",
  platform_label: "Windows",
  achievements_count: 43,
};
const record = { achievements: [steam, ra] };
const admin = { admin: true, threads: true };
const regular = { admin: false, threads: true };

describe("Achievements", () => {
  it("links a staged set and unlinks a staged one, links first", async () => {
    const { calls, run } = steps();
    const outcome = await save.run(record, { achievements: { link: [extra], unlink: [62] } }, admin, run);
    expect(calls).toEqual([
      { kind: "achievement.link", setId: 43 },
      { kind: "achievement.unlink", setId: 62 },
    ]);
    expect(outcome.sections).toEqual([{ key: "achievements", label: "Achievements", status: "saved" }]);
    expect(outcome.record.achievements.map((s) => s.id)).toEqual([41, 43]);
    expect(outcome.staged).toEqual({});
  });

  it("counts one change per staged link and unlink, ignoring ones that change nothing", () => {
    const stage = { achievements: { link: [extra, steam], unlink: [41, 999] } };
    expect(save.changes(record, stage, admin)).toEqual({ total: 2, bySection: { achievements: 2 } });
    expect(save.plan(record, stage, admin)[0].calls).toEqual([
      { kind: "achievement.link", setId: 43 },
      { kind: "achievement.unlink", setId: 41 },
    ]);
  });

  it("keeps only the calls that didn't go through staged when one fails", async () => {
    const { calls, run } = steps(62);
    const outcome = await save.run(record, { achievements: { link: [extra], unlink: [62, 41] } }, admin, run);
    expect(calls).toHaveLength(2);
    expect(outcome.sections).toEqual([
      { key: "achievements", label: "Achievements", status: "failed", error: "Set 62 broke." },
    ]);
    expect(outcome.staged).toEqual({ achievements: { link: [], unlink: [62, 41] } });
  });

  it("never plans a link or unlink for a Regular", async () => {
    const { calls, run } = steps();
    const stage = { achievements: { link: [extra], unlink: [41] } };
    expect(save.plan(record, stage, regular)).toEqual([]);
    await save.run(record, stage, regular, run);
    expect(calls).toEqual([]);
  });
});

describe("staging Achievements", () => {
  const loaded = [steam, ra];

  it("stages a link once, and a link of a set staged for unlink undoes the unlink", () => {
    let staged = stageAchievementLink(loaded, undefined, extra);
    staged = stageAchievementLink(loaded, staged, extra);
    expect(staged).toEqual({ link: [extra], unlink: [] });
    staged = stageAchievementUnlink(loaded, staged, 41);
    expect(staged).toEqual({ link: [extra], unlink: [41] });
    expect(stageAchievementLink(loaded, staged, steam)).toEqual({ link: [extra], unlink: [] });
  });

  it("drops the stage when the last staged change is undone", () => {
    const staged = stageAchievementLink(loaded, undefined, extra);
    expect(unstageAchievement(staged, 43)).toBeUndefined();
    expect(unstageAchievement(stageAchievementUnlink(loaded, undefined, 62), 62)).toBeUndefined();
  });

  it("lists the linked sets with their staged marks, then the staged links", () => {
    const staged = { link: [extra], unlink: [62] };
    expect(achievementsView(loaded, staged)).toEqual([
      { ...steam, mark: null },
      { ...ra, mark: "unlinking" },
      { ...extra, mark: "added" },
    ]);
  });

  it("reads a search result as picked when it is linked (and not unlinking) or staged to link", () => {
    expect(achievementPicked(loaded, undefined, 41)).toBe(true);
    expect(achievementPicked(loaded, { link: [], unlink: [41] }, 41)).toBe(false);
    expect(achievementPicked(loaded, { link: [extra], unlink: [] }, 43)).toBe(true);
    expect(achievementPicked(loaded, undefined, 43)).toBe(false);
  });
});

describe("achievementSetRef", () => {
  it("keeps the row's provider, title, platform and count from an Achievement Set", () => {
    const set = {
      id: 43,
      provider: "steam",
      external_id: "228980",
      title: "Baldur's Gate 3: Digital Deluxe Edition",
      platform_label: "Windows",
      icon_url: null,
      game_id: null,
      achievements_count: 43,
      points_total: 0,
    } as AchievementSet;
    expect(achievementSetRef(set)).toEqual(extra);
  });
});
