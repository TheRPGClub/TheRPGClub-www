"use server";

import { refresh } from "next/cache";
import { apiFetch } from "@/lib/api";
import { apiErrorMessage, readApiError } from "@/lib/api/errors";
import { getSession } from "@/lib/session";
import { isAdminOrAbove } from "@/lib/staff";
import { isThemeKey, type ThemeReleaseEntry } from "@/lib/theme-releases";

export interface ThemeReleaseResult {
  ok: boolean;
  // The Theme's entry after the change, to replace its card's strip.
  entry?: ThemeReleaseEntry;
  // False when it already had that state.
  changed?: boolean;
  error?: string;
}

const UNREACHABLE = "Couldn't reach the club's server. Nothing changed.";

async function errorMessage(res: Response): Promise<string> {
  if (res.status === 401) return "Sign in again to release Themes.";
  if (res.status === 403) return "Only Admins and Superadmins can release Themes.";
  if (res.status === 404) return "The club has no Theme by that name. Refresh the page.";
  if (res.status === 422) return "The club default is always released.";
  return apiErrorMessage(await readApiError(res));
}

// Release or unrelease one Theme (spec api#530). The API keeps only the
// latest release (who and when) and leaves Members' stored choices alone. A
// release reaches Members on their next page load; this admin's router only
// needs a refresh. No Pending Change, no bot job.
export async function setThemeReleaseAction(key: string, released: boolean): Promise<ThemeReleaseResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "Sign in again to release Themes." };
  if (!isAdminOrAbove(session.membership)) {
    return { ok: false, error: "Only Admins and Superadmins can release Themes." };
  }
  if (!isThemeKey(key)) return { ok: false, error: "That isn't a Theme." };
  if (typeof released !== "boolean") return { ok: false, error: "Pick Released or Unreleased." };

  let res: Response;
  try {
    res = await apiFetch(`/api/v1/theme_releases/${encodeURIComponent(key)}`, {
      method: "PATCH",
      body: JSON.stringify({ data: { released } }),
    });
  } catch {
    return { ok: false, error: UNREACHABLE };
  }
  if (!res.ok) return { ok: false, error: await errorMessage(res) };

  const body = (await res.json()) as { data: ThemeReleaseEntry; meta?: { changed?: boolean } };
  const changed = body.meta?.changed !== false;
  if (changed) refresh();
  return { ok: true, entry: body.data, changed };
}
