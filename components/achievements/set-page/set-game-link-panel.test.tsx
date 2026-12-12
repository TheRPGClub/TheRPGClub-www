import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => {} }) }));
vi.mock("@/app/actions/achievement-links", () => ({
  linkAchievementSetGameAction: async () => ({ ok: true }),
  unlinkAchievementSetGameAction: async () => ({ ok: true }),
}));

const { SetGameLinkPanel } = await import("./set-game-link-panel");

const SET_PAGE = "/members/111/achievements/42";
const linkedGame = {
  game_id: 7,
  title: "Baldur's Gate 3",
  cover_url: null,
  initial_release_date: "2023-08-03",
};

const render = (game: typeof linkedGame | null) =>
  renderToStaticMarkup(
    <SetGameLinkPanel setId={42} game={game} setPagePath={SET_PAGE} />,
  );

describe("SetGameLinkPanel", () => {
  it("says the set is not linked when it has no GameDB game", () => {
    const html = render(null);
    expect(html).toContain("Not linked to a GameDB game");
    expect(html).toContain("Search GameDB");
    expect(html).not.toContain("/games/");
  });

  it("shows the linked GameDB game, linking to its page", () => {
    const html = render(linkedGame);
    expect(html).toContain("Baldur");
    expect(html).toContain('href="/games/7"');
    expect(html).toContain("2023");
    expect(html).toContain("Unlink from");
    expect(html).not.toContain("Not linked to a GameDB game");
  });
});
