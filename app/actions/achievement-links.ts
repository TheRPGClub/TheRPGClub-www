"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import { readApiError } from "@/lib/api/errors";

export interface AchievementLinkResult {
  ok: boolean;
  error?: string;
}

type LinkAction = "link" | "unlink";

// A refusal in the member's words, by HTTP status (the game-links pattern).
function achievementLinkErrorMessage(
  action: LinkAction,
  status: number,
  message?: string,
): string {
  if (status === 401) return "Your session has ended. Sign in again.";
  if (status === 403) {
    return action === "link"
      ? "Only Admins and Superadmins can link an Achievement Set to a GameDB game."
      : "Only Admins and Superadmins can unlink an Achievement Set from its GameDB game.";
  }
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
  setPagePath: string,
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
  revalidatePath(setPagePath);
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
