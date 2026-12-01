import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TOOL_GROUPS, developerLinks } from "@/lib/about";
import type { UserSummary } from "@/lib/api/types";
import type { Statuses } from "@/lib/service-status";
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

const STATUSES: Statuses = {
  www: { state: "online", detail: "Serving this page right now" },
  api: { state: "online", detail: "Answered in 40 ms" },
  bot: { state: "online", detail: "Last checked 12s ago" },
};

const CHECKED_AT = "2026-12-01T20:40:00.000Z";

const render = (
  { statuses = STATUSES, ...props }: Partial<Omit<Parameters<typeof AboutPage>[0], "status">> & { statuses?: Statuses } = {},
) =>
  renderToStaticMarkup(
    <AboutPage
      latestPatch={null}
      versions={null}
      status={{ statuses, checkedAt: CHECKED_AT }}
      developers={developerLinks(false)}
      canOpenFeedback={false}
      {...props}
    />,
  );

// Each status chip's opening tag, in page order.
const chips = (html: string) => html.match(/<span[^>]*data-slot="service-status"[^>]*>/g) ?? [];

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

  it("runs the Site, API, Bot, Hosting and Original Data from bands between the repos and Developers", () => {
    const html = render();
    const titles = [...html.matchAll(/data-slot="section-heading-title"[^>]*>([^<]+)</g)].map((m) => m[1]);
    expect(titles).toEqual(["Open source repositories", "Site", "API", "Bot", "Hosting", "Original Data from", "Developers"]);
  });

  it("links every mark to its tool's site, named with what it does for the club", () => {
    const html = render().replace(/&#x27;/g, "'");
    const marks = TOOL_GROUPS.flatMap((g) => g.tools);
    expect(html.match(/data-slot="brand-mark"/g)).toHaveLength(marks.length);
    for (const tool of marks) {
      expect(html).toContain(`href="${tool.url}"`);
      expect(html).toContain(`aria-label="${tool.name}: ${tool.purpose}"`);
    }
    expect(html).toContain('aria-label="Next.js: The framework the website runs on"');
    expect(html).toContain('aria-label="IGDB: Game details, covers and release dates"');
  });

  it("carries each mark's colours for a dark and a light ground, a black mark leaving dark to the type colour", () => {
    const html = render();
    const mark = (name: string) => html.match(new RegExp(`<a[^>]*aria-label="${name}:[^>]*>`))?.[0] ?? "";
    expect(mark("React")).toContain("--mark-dark:#61DAFB");
    expect(mark("React")).toMatch(/--mark-light:#[0-9a-f]{6}/);
    expect(mark("Next.js")).not.toContain("--mark-dark");
    expect(mark("Next.js")).toContain("--mark-light:#000000");
  });

  it("puts each band's version at its heading's right, linking to that GitHub Release", () => {
    const html = render({ versions: { www: "1.4.2", api: "1.12.0", bot: "2.5.1" } });
    for (const [slug, version] of [["www", "1.4.2"], ["api", "1.12.0"], ["bot", "2.5.1"]]) {
      expect(html).toContain(`href="https://github.com/TheRPGClub/TheRPGClub-${slug}/releases/tag/v${version}"`);
      expect(text(html)).toContain(`ver. ${version}`);
    }
    expect(html.match(/data-slot="about-version"/g)).toHaveLength(3);
  });

  it("shows no version for a repo without one", () => {
    const html = render({ versions: { www: "1.4.2", api: null, bot: null } });
    expect(html.match(/data-slot="about-version"/g)).toHaveLength(1);
    expect(html).not.toContain("TheRPGClub-api/releases");
    expect(render().match(/ver\./g)).toBeNull();
  });

  it("puts a status chip after the Site, API and Bot titles only", () => {
    const html = render();
    expect(chips(html)).toHaveLength(3);
    const withChip = html
      .split('data-slot="about-band"')
      .filter((band) => band.includes('data-slot="service-status"'))
      .map((band) => band.match(/data-slot="section-heading-title"[^>]*>([^<]+)</)?.[1]);
    expect(withChip).toEqual(["Site", "API", "Bot"]);
  });

  it("names each chip with its state's word and detail: Online, Offline and Unknown", () => {
    const html = render({
      statuses: {
        www: { state: "online", detail: "Serving this page right now" },
        api: { state: "offline", detail: "Didn't answer its health check" },
        bot: { state: "unknown", detail: "Can't tell while the API is down" },
      },
    }).replace(/&#x27;/g, "'");
    const [www, api, bot] = chips(html);
    expect(www).toContain('data-state="online"');
    expect(www).toContain('aria-label="Online: Serving this page right now"');
    expect(api).toContain('data-state="offline"');
    expect(api).toContain('aria-label="Offline: Didn\'t answer its health check"');
    expect(bot).toContain('data-state="unknown"');
    expect(bot).toContain('aria-label="Unknown: Can\'t tell while the API is down"');
    for (const chip of [www, api, bot]) expect(chip).toContain('tabindex="0"');
    expect(text(html)).toMatch(/Site Online .*API Offline .*Bot Unknown/);
  });

  it("credits merph518 then Xer, linking a Visitor to GitHub with GitHub avatars", () => {
    const html = render();
    expect(text(html)).toMatch(/Made by merph518 & Xer/);
    expect(html).toContain('aria-label="merph518, Bot Developer"');
    expect(html).toContain('aria-label="Xer, Web and API Developer"');
    expect(html.indexOf('href="https://github.com/mfagerstrom"')).toBeLessThan(html.indexOf('href="https://github.com/xergg"'));
    expect(html).toContain('src="https://github.com/mfagerstrom.png?size=144"');
    expect(html).not.toContain('href="/members/');
    for (const login of ["mfagerstrom", "xergg"]) {
      expect(html).toMatch(new RegExp(`<a[^>]*href="https://github.com/${login}"[^>]*target="_blank"[^>]*rel="noreferrer"`));
    }
  });

  it("links a signed-in reader to the developers' member pages with their Discord avatars", () => {
    const members = [member("317765099165057026", "xerhash"), member("191938640413327360", "merphhash")];
    const html = render({ developers: developerLinks(true, members) });
    expect(html.indexOf('href="/members/191938640413327360"')).toBeLessThan(html.indexOf('href="/members/317765099165057026"'));
    // 256: Discord's CDN only serves power-of-two sizes (144 broke the image).
    expect(html).toContain("https://cdn.discordapp.com/avatars/191938640413327360/merphhash.png?size=256");
    expect(html).toContain("https://cdn.discordapp.com/avatars/317765099165057026/xerhash.png?size=256");
    expect(html).not.toContain('href="https://github.com/mfagerstrom"');
    expect(html).not.toMatch(/<a[^>]*href="\/members\/[^"]*"[^>]*target=/);
  });

  it("still links a signed-in reader to member pages when the directory can't be read", () => {
    const html = render({ developers: developerLinks(true, null) });
    expect(html).toContain('href="/members/191938640413327360"');
    expect(html).toContain('src="/api/members/191938640413327360/avatar"');
  });

  it("points to the Feedback Board when the reader can open it", () => {
    const html = render({ canOpenFeedback: true });
    expect(text(html)).toContain("Want to help, or found a bug? Tell us on the Feedback Board");
    expect(html).toContain('href="/feedback"');
  });

  it("leaves the Feedback Board line out when the reader can't open it", () => {
    const html = render({ canOpenFeedback: false });
    expect(text(html)).not.toContain("Want to help");
    expect(html).not.toContain('href="/feedback"');
  });
});
