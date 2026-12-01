// The About page's fixed facts (spec api#535): the three repos and the two
// developers. Written by hand: the dependency files hold far more than a
// reader wants. Client-safe.

import type { UserSummary } from "@/lib/api/types";
import { memberPictureSrc } from "@/lib/members/avatar";
import type { VersionRepo } from "@/lib/patch-notes/versions";

export const ABOUT_PATH = "/about";

export const ABOUT_INTRO =
  "The RPG Club's website and its GameDB bot are built by members, in the open. Here is what's running right now, where the code lives, and what it's made with.";

export const GITHUB = "https://github.com";
export const GITHUB_ORG = `${GITHUB}/TheRPGClub`;

export interface AboutRepo {
  key: VersionRepo;
  // The band that repo builds (Site, API, Bot).
  name: string;
  slug: string;
  // What it is, shown on hover beside its name.
  role: string;
  license: string;
}

export const REPOS: readonly AboutRepo[] = [
  { key: "www", name: "Site", slug: "TheRPGClub-www", role: "The club's website", license: "MIT" },
  { key: "api", name: "API", slug: "TheRPGClub-api", role: "The club's data, and the work behind the site and the bot", license: "MIT" },
  { key: "bot", name: "Bot", slug: "TheRPGClub-bot", role: "The GameDB bot in Discord", license: "MIT" },
];

export const repoUrl = (repo: AboutRepo) => `${GITHUB_ORG}/${repo.slug}`;

// One label for every repo's licence ("MIT License"); two licences would read
// "MIT / Apache-2.0 License".
export function licenseLabel(repos: readonly AboutRepo[] = REPOS): string {
  return `${[...new Set(repos.map((r) => r.license))].join(" / ")} License`;
}

export interface Developer {
  name: string;
  github: string;
  discordId: string;
  role: string;
}

// In this order: the bot's developer first, then the website's and API's.
export const DEVELOPERS: readonly Developer[] = [
  { name: "merph518", github: "mfagerstrom", discordId: "191938640413327360", role: "Bot Developer" },
  { name: "Xer", github: "xergg", discordId: "317765099165057026", role: "Web and API Developer" },
];

// A developer as the page draws them: where their name goes and whose
// picture sits beside it.
export interface DeveloperLink {
  name: string;
  role: string;
  href: string;
  avatar: string;
}

export const githubAvatar = (login: string) => `${GITHUB}/${login}.png?size=144`;

// Signed in, each developer opens their member page with their Discord
// avatar (from the member directory rows read by Discord id; a missing row
// falls back to their stored avatar). A Visitor, who can't open member
// pages, gets their GitHub profile and GitHub avatar. The Discord avatar is
// asked at MEMBER_PICTURE_SIZE: Discord's CDN refuses sizes that aren't a
// power of two (144 broke the image).
export function developerLinks(signedIn: boolean, members: readonly UserSummary[] | null = null): DeveloperLink[] {
  return DEVELOPERS.map((dev) => {
    if (!signedIn) {
      return { name: dev.name, role: dev.role, href: `${GITHUB}/${dev.github}`, avatar: githubAvatar(dev.github) };
    }
    const row = members?.find((m) => m.user_id === dev.discordId);
    return {
      name: dev.name,
      role: dev.role,
      href: `/members/${dev.discordId}`,
      avatar: memberPictureSrc(row ?? { user_id: dev.discordId }),
    };
  });
}

// A version's GitHub Release (each repo tags its versions `vX.Y.Z`, api ADR
// 0016).
export const releaseUrl = (repo: AboutRepo, version: string) => `${repoUrl(repo)}/releases/tag/v${version}`;

// One tool in a band: its name, its own site, its brand mark (a key in
// components/about/tech-icon) and what it does for the club, shown on hover
// beside its name and read as its accessible name. `scale` lifts a wide,
// short mark so it reads the same size as the square ones in the 64px box.
export interface Tool {
  name: string;
  url: string;
  mark: string;
  purpose: string;
  scale?: number;
}

export interface ToolGroup {
  // The Site, API and Bot bands share their repo's key (their version).
  key: VersionRepo | "hosting" | "data";
  title: string;
  tools: readonly Tool[];
}

const TYPESCRIPT = { name: "TypeScript", url: "https://www.typescriptlang.org", mark: "typescript" } as const;

export const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    key: "www",
    title: "Site",
    tools: [
      { name: "Next.js", url: "https://nextjs.org", mark: "nextdotjs", purpose: "The framework the website runs on" },
      { name: "React", url: "https://react.dev", mark: "react", purpose: "Builds every page and control on the site" },
      { ...TYPESCRIPT, purpose: "The language the website is written in" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com", mark: "tailwindcss", purpose: "Styles every page" },
      { name: "shadcn/ui", url: "https://ui.shadcn.com", mark: "shadcnui", purpose: "The site's buttons, menus and dialogs" },
      { name: "Base UI", url: "https://base-ui.com", mark: "baseui", purpose: "The accessible parts under those controls" },
      { name: "Plate", url: "https://platejs.org", mark: "plate", purpose: "The rich-text editor for reviews and Patch Notes", scale: 0.85 },
    ],
  },
  {
    key: "api",
    title: "API",
    tools: [
      { name: "Ruby on Rails", url: "https://rubyonrails.org", mark: "rubyonrails", purpose: "The framework behind the club's API", scale: 1.15 },
      { name: "Ruby", url: "https://www.ruby-lang.org", mark: "ruby", purpose: "The language the API is written in" },
      { name: "PostgreSQL", url: "https://www.postgresql.org", mark: "postgresql", purpose: "The club's database" },
      { name: "SQLite", url: "https://sqlite.org", mark: "sqlite", purpose: "Keeps the API's job queue and cache on its own machine" },
      { name: "Solid Queue", url: "https://github.com/rails/solid_queue", mark: "solidqueue", purpose: "Runs the API's background jobs" },
    ],
  },
  {
    key: "bot",
    title: "Bot",
    tools: [
      { name: "Node.js", url: "https://nodejs.org", mark: "nodedotjs", purpose: "Runs the bot" },
      { ...TYPESCRIPT, purpose: "The language the bot is written in" },
      { name: "discord.js", url: "https://discord.js.org", mark: "discorddotjs", purpose: "How the bot talks to Discord", scale: 1.1 },
      { name: "discordx", url: "https://discordx.js.org", mark: "discordx", purpose: "The bot's slash commands and events" },
    ],
  },
  {
    key: "hosting",
    title: "Hosting",
    tools: [
      { name: "Vercel", url: "https://vercel.com", mark: "vercel", purpose: "Hosts the website", scale: 0.9 },
      { name: "Fly.io", url: "https://fly.io", mark: "flydotio", purpose: "Runs the API" },
      { name: "Neon", url: "https://neon.com", mark: "neon", purpose: "Hosts the club's database" },
      { name: "Backblaze B2", url: "https://www.backblaze.com/cloud-storage", mark: "backblaze", purpose: "Stores the site's images" },
    ],
  },
  {
    key: "data",
    title: "Original Data from",
    tools: [
      { name: "IGDB", url: "https://www.igdb.com", mark: "igdb", purpose: "Game details, covers and release dates", scale: 1.3 },
      { name: "HowLongToBeat", url: "https://howlongtobeat.com", mark: "hltb", purpose: "How long each game takes to beat" },
      { name: "RetroAchievements", url: "https://retroachievements.org", mark: "retroachievements", purpose: "Achievements for retro games", scale: 1.15 },
      { name: "Steam", url: "https://store.steampowered.com", mark: "steam", purpose: "Steam achievements and library imports" },
      { name: "PlayStation", url: "https://www.playstation.com", mark: "playstation", purpose: "PlayStation trophies" },
    ],
  },
];

// A band's repo (Site, API, Bot), for its version; none for Hosting and
// Original Data from.
export const groupRepo = (group: ToolGroup) => REPOS.find((repo) => repo.key === group.key);
