import { cache } from "react";
import { cookies, headers } from "next/headers";

import { getSession } from "@/lib/session";
import { SESSION_COOKIE } from "@/lib/sign-in";
import { isAdminOrAbove } from "@/lib/staff";
import { THEME_PREVIEW_HEADER } from "@/lib/theme-preview";

import { THEME_FONTS } from "./fonts";
import { resolveTheme, shipsTheme, type Theme } from "./registry";

export { DEFAULT_THEME } from "./registry";

// The signed-in Member's Theme key, from the request's one session read, on
// every page they open, public ones included: data-theme and theme-color both
// follow the session, so they change only at sign-in or sign-out, a full
// load (spec api#523). A Visitor has no session cookie and wears the default
// with no API call; a failed read falls back to it too.
async function memberTheme(): Promise<string | null> {
  if (!(await cookies()).get(SESSION_COOKIE)?.value) return null;
  return (await getSession())?.theme ?? null;
}

// The Theme a Themes desk specimen frame asks for (lib/theme-preview.ts):
// worn only by an Admin or Superadmin, and only when it is a shipped Theme
// (a development-only or unknown key is ignored). The proxy sets the header
// from the query param alone, so the browser can't send its own.
async function previewTheme(): Promise<string | null> {
  const key = (await headers()).get(THEME_PREVIEW_HEADER);
  if (!key || !shipsTheme(key)) return null;
  if (!(await cookies()).get(SESSION_COOKIE)?.value) return null;
  return isAdminOrAbove((await getSession())?.membership) ? key : null;
}

// The Theme the root layout puts on <html> (and its theme-color), decided on
// the server. Once per request: the layout and generateViewport share it.
export const rootTheme = cache(async (): Promise<{ theme: Theme; fontClassName: string }> => {
  const theme = resolveTheme(process.env, (await previewTheme()) ?? (await memberTheme()));
  return { theme, fontClassName: THEME_FONTS[theme.name] ?? "" };
});
