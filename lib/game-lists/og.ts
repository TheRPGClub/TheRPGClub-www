import type { Metadata } from "next";
import { SHARE_CARD_SIZE } from "@/lib/share-card/metadata";
import { siteOrigin } from "@/lib/site-origin";
import { gamesCount } from "./text";
import { SORT_LABEL, memberName, type GameList } from "./types";

// What a posted Game List link unfurls to (www#291): the page's per-list
// metadata and the plan for its claim card, mirroring the bot's `/list view`
// container by fields — the name, the byline (owner or club, the sort and
// the entry count), the description and the first games' covers. Pure and
// client-safe: the API already decided who may read the list, so a null
// list here is the unreadable one and draws only the generic card. No
// fetch: the caller hands in the readable list, as the signed-in member
// or as a Visitor with no cookie.

type Env = Readonly<Record<string, string | undefined>>;

const DESCRIPTION_CHARS = 200;
const SHELF_COVERS = 5;

// The bot byline's parts (bot GameLists.ts), in the site's own words.
export function gameListByline(list: GameList): string {
  const owner = list.club ? "The club's Game List" : `${memberName(list.owner)}'s Game List`;
  return [owner, SORT_LABEL[list.sort], gamesCount(list.entry_count)].join(" · ");
}

function descriptionOf(list: GameList): string {
  return (list.description ?? "").trim().slice(0, DESCRIPTION_CHARS);
}

function metadataDescription(list: GameList): string {
  return descriptionOf(list) || gameListByline(list);
}

// One covered game on the card's shelf.
export interface GameListCardCover {
  title: string;
  coverUrl: string;
}

// What the card draws: a readable list's name, byline, description and
// cover shelf, or the generic brand card for a list nobody may read.
export type GameListCardPlan =
  | { kind: "list"; name: string; byline: string; description: string; covers: GameListCardCover[] }
  | { kind: "generic" };

export function planGameListCard(list: GameList | null): GameListCardPlan {
  if (!list) return { kind: "generic" };
  const covers = (list.entries ?? []).flatMap((entry) => {
    const coverUrl = entry.game.cover_url?.trim();
    return coverUrl ? [{ title: entry.game.title, coverUrl }] : [];
  });
  return {
    kind: "list",
    name: list.name,
    byline: gameListByline(list),
    description: descriptionOf(list),
    covers: covers.slice(0, SHELF_COVERS),
  };
}

// The page's metadata for a readable list, its card image named absolute
// against the site origin (Next falls back to its own origin when none is
// configured, as the Share Card's). An unreadable list gets the generic
// title only, inheriting the root layout's card and leaking nothing.
export function gameListMetadata(list: GameList | null, env: Env): Metadata {
  if (!list) return { title: "Game List" };
  const origin = siteOrigin(env, null);
  const path = `/lists/${list.id}/opengraph-image`;
  const description = metadataDescription(list);
  return {
    ...(origin ? { metadataBase: new URL(origin) } : {}),
    title: list.name,
    description,
    openGraph: {
      type: "website",
      title: list.name,
      description,
      images: [{ url: origin ? `${origin}${path}` : path, ...SHARE_CARD_SIZE }],
    },
  };
}
