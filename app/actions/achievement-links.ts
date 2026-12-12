"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import { readApiError } from "@/lib/api/errors";
import type { AchievementSet } from "@/lib/api/types";

export interface AchievementLinkResult {
  ok: boolean;
  error?: string;
}

type LinkAction = "link" | "unlink" | "search";

// A refusal in the member's words, by HTTP status (the game-links pattern).
function achievementLinkErrorMessage(
  action: LinkAction,
  status: number,
  message?: string,
): string {
  if (status === 401) return "Your session has ended. Sign in again.";
  if (status === 403) {
    if (action === "link") return "Only Admins and Superadmins can link an Achievement Set to a GameDB game.";
    if (action === "unlink") return "Only Admins and Superadmins can unlink an Achievement Set from its GameDB game.";
    return "Only Admins and Superadmins can search for an unlinked Achievement Set.";
  }
  if (action === "search") return message ?? `Request failed (HTTP ${status}).`;
  if (status === 404) return "That Achievement Set no longer exists.";
  if (status === 422 && action === "link") return "That GameDB game no longer exists.";
  return message ?? `Request failed (HTTP ${status}).`;
}

function validId(id: number): boolean {
  return Number.isInteger(id) && id > 0;
}

// The set page this link shows on, built by the page from the member and set
// ids; checked against the set being linked so a stray path can't be
// revalidated instead.
function validSetPagePath(path: string, setId: number): boolean {
  return typeof path === "string" && new RegExp(`^/members/[^/\\s]+/achievements/${setId}$`).test(path);
}

async function send(
  action: LinkAction,
  setId: number,
  gameId: number | null,
  revalidate: string,
): Promise<AchievementLinkResult> {
  let res: Response;
  try {
    res = await apiFetch(`/api/v1/achievement_sets/${setId}`, {
      method: "PATCH",
      body: JSON.stringify({ data: { game_id: gameId } }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "Couldn't reach the club's server. Try again." };
  }
  if (!res.ok) {
    const err = await readApiError(res);
    return {
      ok: false,
      error: achievementLinkErrorMessage(action, res.status, err.message ?? err.code),
    };
  }
  revalidatePath(revalidate);
  return { ok: true };
}

// Links the Achievement Set to a GameDB game (Admins and Superadmins).
export async function linkAchievementSetGameAction(
  setId: number,
  gameId: number,
  setPagePath: string,
): Promise<AchievementLinkResult> {
  if (!validId(setId) || !validId(gameId)) {
    return { ok: false, error: "Pick a GameDB game to link." };
  }
  if (!validSetPagePath(setPagePath, setId)) {
    return { ok: false, error: "Invalid request." };
  }
  return send("link", setId, gameId, setPagePath);
}

// Unlinks the Achievement Set from its GameDB game (Admins and Superadmins).
export async function unlinkAchievementSetGameAction(
  setId: number,
  setPagePath: string,
): Promise<AchievementLinkResult> {
  if (!validId(setId)) {
    return { ok: false, error: "That Achievement Set no longer exists." };
  }
  if (!validSetPagePath(setPagePath, setId)) {
    return { ok: false, error: "Invalid request." };
  }
  return send("unlink", setId, null, setPagePath);
}

// Links the Achievement Set to a GameDB game from the game's edit page
// (Admins and Superadmins). The save there stages the link, so this runs as
// one of its steps, not on pick.
export async function linkAchievementSetToGameAction(
  setId: number,
  gameId: number,
): Promise<AchievementLinkResult> {
  if (!validId(setId) || !validId(gameId)) {
    return { ok: false, error: "Pick a GameDB game to link." };
  }
  return send("link", setId, gameId, `/games/${gameId}/edit`);
}

// Unlinks the Achievement Set from `gameId`, from the game's edit page
// (Admins and Superadmins). The game id is the page the save revalidates.
export async function unlinkAchievementSetAction(
  setId: number,
  gameId: number,
): Promise<AchievementLinkResult> {
  if (!validId(setId)) {
    return { ok: false, error: "That Achievement Set no longer exists." };
  }
  if (!validId(gameId)) {
    return { ok: false, error: "Invalid request." };
  }
  return send("unlink", setId, null, `/games/${gameId}/edit`);
}

export type AchievementSetSearchResult =
  | { ok: true; data: AchievementSet[] }
  | { ok: false; error: string };

// Unlinked Achievement Sets whose title holds `q`, for the game edit page's
// Achievements search (Admins and Superadmins). A blank title searches
// nothing.
export async function searchUnlinkedAchievementSetsAction(
  q: string,
): Promise<AchievementSetSearchResult> {
  const query = typeof q === "string" ? q.trim() : "";
  if (!query) return { ok: true, data: [] };
  let res: Response;
  try {
    res = await apiFetch(`/api/v1/achievement_sets/search?q=${encodeURIComponent(query)}`, {
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: "Couldn't reach the club's server. Try again." };
  }
  if (!res.ok) {
    const err = await readApiError(res);
    return {
      ok: false,
      error: achievementLinkErrorMessage("search", res.status, err.message ?? err.code),
    };
  }
  const body: { data?: AchievementSet[] } = await res.json().catch(() => ({}));
  return { ok: true, data: body.data ?? [] };
}
