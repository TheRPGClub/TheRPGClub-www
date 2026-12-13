// Steam moved Achievement and app art off the
// `steamcommunity/public/images/apps/` path (on `media.steampowered.com`,
// `steamcdn-a.akamaihd.net` and friends) to `community_assets/images/apps/`
// on `shared.*.steamstatic.com`, file for file. The old path still serves
// many files but not all — Queen's Domain's icons 404 there — and the API
// now stores the live form, with a migration for rows stored before. This
// rewrites any legacy URL that still reaches the site (a row stored before
// the migration, an older cached API response) onto the live host, so the
// icon and the tint sampled from it load either way. Any other URL —
// another Provider's, GameDB's, an already-live Steam one — passes through
// unchanged. Pure and client-safe, like the rest of `lib/achievements`.

const LEGACY_STEAM_ICON =
  /^https?:\/\/[^/]+\/steamcommunity\/public\/images\/apps\/(\d+)\/([^/]+)$/;

export function liveIconUrl(url: string | null | undefined): string | null {
  const trimmed = url?.trim() ?? "";
  if (!trimmed) return null;
  const legacy = LEGACY_STEAM_ICON.exec(trimmed);
  if (!legacy) return trimmed;
  return `https://shared.akamai.steamstatic.com/community_assets/images/apps/${legacy[1]}/${legacy[2]}`;
}
