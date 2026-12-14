import { NextResponse, type NextRequest } from "next/server";
import { RETURN_TO_HEADER, SESSION_COOKIE, discordSignInUrl } from "@/lib/sign-in";
import { THEME_PREVIEW_HEADER, THEME_PREVIEW_PARAM } from "@/lib/theme-preview";

// Deny by default: every path is for Members unless it is listed here. This
// is an optimistic check on the session cookie only and never calls the API;
// the protected layout's session read stays the authority on who is signed in.

// The files in public/ and the app's metadata files never reach the proxy
// (see the matcher below).
const PUBLIC_PATHS = new Set([
  "/",
  "/join",
  // The join page's Continue (restarts sign-in with the return-to).
  "/join/continue",
  // Club History, the public part of the Club Codex (www#126): the page
  // itself decides who reads it (Visitors only while the Feature is Live).
  // Writing it stays for Members (/codex/history/new and edit).
  "/codex/history",
  // Patch Notes (www#236): the index and each Patch's page. As with Club
  // History, the page decides: Visitors read only while the Feature is Live.
  "/patch-notes",
  // About (spec api#535): a plain public page, never a Feature.
  "/about",
  // Its service status, refreshed by the page once a minute (a Visitor's
  // too).
  "/api/about/status",
  // The Share Card (spec api#518): the link-preview image, and the API's
  // revalidate call, which checks its own shared secret.
  "/share-card",
  "/api/revalidate",
]);
const PUBLIC_PREFIXES = ["/auth/", "/patch-notes/"];

// A Game List's own page (and its per-list card image), never the index or
// the new-list form under (protected): only a numeric list segment is
// public, the page itself deciding who may read that list.
const PUBLIC_GAME_LIST = /^\/lists\/\d+(?:\/|$)/;

function isPublic(pathname: string) {
  return (
    PUBLIC_PATHS.has(pathname) ||
    PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    PUBLIC_GAME_LIST.test(pathname)
  );
}

function returnTo(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  return `${pathname}${search}`;
}

// The request's headers as the route sees them. The Theme preview header
// (lib/theme-preview.ts) comes only from the `?theme-preview=` param, never
// from the browser: any copy it sent is dropped, on every path. The root
// layout still checks the viewer is staff before wearing it.
function forwardedHeaders(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete(THEME_PREVIEW_HEADER);
  const preview = request.nextUrl.searchParams.get(THEME_PREVIEW_PARAM);
  if (preview) headers.set(THEME_PREVIEW_HEADER, preview);
  return headers;
}

// Lets a Member's request through, telling the protected layout which page
// it was (the layout sends an expired session back through sign-in to it).
function signedIn(request: NextRequest) {
  const headers = forwardedHeaders(request);
  headers.set(RETURN_TO_HEADER, returnTo(request));
  return NextResponse.next({ request: { headers } });
}

export function proxy(request: NextRequest) {
  if (isPublic(request.nextUrl.pathname)) {
    return NextResponse.next({ request: { headers: forwardedHeaders(request) } });
  }
  if (request.cookies.get(SESSION_COOKIE)?.value) return signedIn(request);

  // The website's own route handlers (the pickers' searches) are fetched by
  // client code, which wants a status it can show, not a sign-in page.
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  return NextResponse.redirect(discordSignInUrl(returnTo(request)));
}

// Skips Next's internals, the app's metadata files (favicon, icons, the
// manifest, robots.txt) and each file in public/, by name: any other path
// runs the proxy, whatever its extension. A new public file is added here
// (proxy.test.ts reads public/ and app/ and fails until it is). Must stay a
// literal: Next reads it at build time.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|(?:favicon\\.ico|icon\\.svg|icon1\\.png|apple-icon\\.png|manifest\\.webmanifest|robots\\.txt|logo\\.png|(?:file|globe|next|vercel|window)\\.svg|web-app-manifest-(?:maskable-)?(?:192x192|512x512)\\.png|templates/collection-import-template\\.csv)$).*)",
  ],
};
