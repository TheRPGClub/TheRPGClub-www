import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { AchievementSetRef, AchievementsStage } from "@/lib/games/game-edit/achievements";

vi.mock("@/app/actions/achievement-links", () => ({
  searchUnlinkedAchievementSetsAction: async () => ({ ok: true, data: [] }),
}));

const { AchievementsTab } = await import("./achievements-tab");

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

const render = (loaded: AchievementSetRef[], staged: AchievementsStage | undefined) =>
  renderToStaticMarkup(<AchievementsTab loaded={loaded} staged={staged} onStage={() => {}} />);

describe("AchievementsTab", () => {
  it("shows each linked set's provider, title, platform and achievement count, with Unlink", () => {
    const html = render([steam, ra], undefined);
    expect(html).toContain("Achievements");
    expect(html).toContain("Link an Achievement Set by title");
    expect(html).toContain("Baldur&#x27;s Gate 3");
    expect(html).toContain("Steam");
    expect(html).toContain("RetroAchievements");
    expect(html).toContain("Windows");
    expect(html).toContain("41 achievements");
    expect(html).toContain("62 achievements");
    expect(html).toContain("Unlink");
    expect(html).not.toContain("No Achievement Set is linked to this game.");
  });

  it("says no set is linked when the game has none", () => {
    const html = render([], undefined);
    expect(html).toContain("No Achievement Set is linked to this game.");
    expect(html).not.toContain("Added");
  });

  it("marks a staged link Added and a staged unlink Unlinking, each with its undo", () => {
    const html = render([steam, ra], { link: [extra], unlink: [62] });
    expect(html).toContain("Digital Deluxe Edition");
    expect(html).toContain("Added");
    expect(html).toContain("Unlinking");
    expect(html).toContain("Undo");
  });
});
