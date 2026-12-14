import type { Metadata } from "next";
import { SHARE_CARD_SIZE } from "@/lib/share-card/metadata";
import { siteOrigin } from "@/lib/site-origin";
import { gamesCount } from "./text";
import { memberName, type GameList, type GameListSort } from "./types";

// What a posted Game List link unfurls to (www#291): the page's per-list
// metadata and the plan for its claim card, mirroring the bot's `/list view`
// container by fields — the name, the byline (owner or club, the sort, the
// entry count, Private and the page), the description and the first page's
// games on the shelf. Pure and client-safe: the API already decided who
// may read the list, so a null list here is the unreadable one and draws
// only the generic card. No fetch: the caller hands in the readable list,
// as the signed-in member or as a Visitor with no cookie.

type Env = Readonly<Record<string, string | undefined>>;

const DESCRIPTION_CHARS = 200;
// Games on a shelf page, as the bot's /list view page size.
const SHELF_TILES = 10;
// The bot's sort labels (bot GameLists.ts), OG-local: the board keeps the
// site's SORT_LABEL.
const OG_SORT_LABEL: Record<GameListSort, string> = {
  ranked: "ranked",
  alphabetical: "A to Z",
  added: "by date added",
};

// The bot byline's parts (bot GameLists.ts): owner, sort and count, then
// Private and the page when they apply. A `<@id>` mention cannot render
// here, so the member goes by their display name.
export function gameListByline(list: GameList): string {
  const owner = list.club ? "The club's Game List" : `${memberName(list.owner)}'s Game List`;
  const parts = [owner, OG_SORT_LABEL[list.sort], gamesCount(list.entry_count)];
  if (list.visibility === "private") parts.push("Private");
  const pages = Math.ceil((list.entries?.length ?? list.entry_count) / SHELF_TILES);
  if (pages > 1) parts.push(`page 1 of ${pages}`);
  return parts.join(" · ");
}

function descriptionOf(list: GameList): string {
  return (list.description ?? "").trim().slice(0, DESCRIPTION_CHARS);
}

function metadataDescription(list: GameList): string {
  return descriptionOf(list) || gameListByline(list);
}

// One game on the card's shelf: a null coverUrl draws a title tile in its
// place, as the bot shelf does for a coverless game.
export interface GameListCardCover {
  title: string;
  coverUrl: string | null;
}

// Tiles per row: balanced rows of at most five, as the bot shelf draws them
// (10 as 5 and 5, 7 as 4 and 3, 6 as 3 and 3, up to five in one row).
export function shelfRows<T>(tiles: readonly T[]): T[][] {
  const rows = Math.ceil(tiles.length / 5);
  if (!rows) return [];
  const perRow = Math.ceil(tiles.length / rows);
  const result: T[][] = [];
  for (let at = 0; at < tiles.length; at += perRow) result.push(tiles.slice(at, at + perRow));
  return result;
}

// What the card draws: a readable list's name, byline, description and
// shelf, or the generic brand card for a list nobody may read.
export type GameListCardPlan =
  | { kind: "list"; name: string; byline: string; description: string; covers: GameListCardCover[] }
  | { kind: "generic" };

export function planGameListCard(list: GameList | null): GameListCardPlan {
  if (!list) return { kind: "generic" };
  // The first page in the API's order, coverless games included: their
  // tiles stand where a later game's cover would have stood.
  const covers = (list.entries ?? []).slice(0, SHELF_TILES).map((entry) => ({
    title: entry.game.title,
    coverUrl: entry.game.cover_url?.trim() || null,
  }));
  return {
    kind: "list",
    name: list.name,
    byline: gameListByline(list),
    description: descriptionOf(list),
    covers,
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
