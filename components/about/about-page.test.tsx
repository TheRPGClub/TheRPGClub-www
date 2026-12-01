import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { developerLinks } from "@/lib/about";
import type { UserSummary } from "@/lib/api/types";
import { AboutPage } from "./about-page";

const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");

const member = (user_id: string, discord_avatar: string): UserSummary => ({
  user_id,
  username: null,
  global_name: null,
  discord_avatar,
  is_bot: false,
  role_admin: false,
  role_moderator: false,
  role_regular: false,
});

const render = (props: Partial<Parameters<typeof AboutPage>[0]> = {}) =>
  renderToStaticMarkup(<AboutPage latestPatch={null} developers={developerLinks(false)} {...props} />);

describe("AboutPage", () => {
  it("names the newest Patch in the header and runs the intro full width", () => {
    const html = render({ latestPatch: { number: 7, href: "/patch-notes/7" } });
    expect(text(html)).toContain("Latest: Patch 7");
    expect(html).toContain('href="/patch-notes/7"');
    const intro = html.split('data-slot="page-header-description"')[1].split(">")[0];
    expect(intro).not.toContain("max-w-[65ch]");
  });

  it("leaves the Patch out when there is none to read", () => {
    expect(text(render())).not.toContain("Latest:");
  });

  it("opens with the three repos, each a GitHub link named with what it is, and one MIT License", () => {
    const html = render();
    expect(html.indexOf("Open source repositories")).toBeLessThan(html.indexOf("Developers"));
    for (const [slug, role] of [
      ["TheRPGClub-www", "The club's website"],
      ["TheRPGClub-api", "The club's data, and the work behind the site and the bot"],
      ["TheRPGClub-bot", "The GameDB bot in Discord"],
    ]) {
      expect(html).toContain(`href="https://github.com/TheRPGClub/${slug}"`);
      expect(text(html)).toContain(slug);
      expect(html.replace(/&#x27;/g, "'")).toContain(`aria-label="${slug}: ${role}"`);
    }
    expect(html.match(/MIT License/g)).toHaveLength(1);
  });

  it("credits merph518 then Xer, linking a Visitor to GitHub with GitHub avatars", () => {
    const html = render();
    expect(text(html)).toMatch(/Made by merph518 & Xer/);
    expect(html).toContain('aria-label="merph518, Bot Developer"');
    expect(html).toContain('aria-label="Xer, Web and API Developer"');
    expect(html.indexOf('href="https://github.com/mfagerstrom"')).toBeLessThan(html.indexOf('href="https://github.com/xergg"'));
    expect(html).toContain('src="https://github.com/mfagerstrom.png?size=144"');
    expect(html).not.toContain('href="/members/');
  });

  it("links a signed-in reader to the developers' member pages with their Discord avatars", () => {
    const members = [member("317765099165057026", "xerhash"), member("191938640413327360", "merphhash")];
    const html = render({ developers: developerLinks(true, members) });
    expect(html.indexOf('href="/members/191938640413327360"')).toBeLessThan(html.indexOf('href="/members/317765099165057026"'));
    expect(html).toContain("https://cdn.discordapp.com/avatars/191938640413327360/merphhash.png?size=144");
    expect(html).toContain("https://cdn.discordapp.com/avatars/317765099165057026/xerhash.png?size=144");
    expect(html).not.toContain('href="https://github.com/mfagerstrom"');
  });

  it("still links a signed-in reader to member pages when the directory can't be read", () => {
    const html = render({ developers: developerLinks(true, null) });
    expect(html).toContain('href="/members/191938640413327360"');
    expect(html).toContain('src="/api/members/191938640413327360/avatar"');
  });

  it("points to the Feedback Board", () => {
    const html = render();
    expect(text(html)).toContain("Want to help, or found a bug? Tell us on the Feedback Board");
    expect(html).toContain('href="/feedback"');
  });
});
