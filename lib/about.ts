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
// pages, gets their GitHub profile and GitHub avatar.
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
      avatar: memberPictureSrc(row ?? { user_id: dev.discordId }, 144),
    };
  });
}
