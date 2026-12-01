// Theme preview (spec api#530, owner pick 2026-11-30): each Theme's specimen
// on the Themes desk is a live window onto a real page of the site, opened
// with `?theme-preview=<key>`. The proxy turns that query param into a
// request header, always dropping any copy the browser sent, and the root
// layout (themes/index.ts rootTheme) wears that Theme instead of the
// viewer's own, but only for Admins and Superadmins and only for a shipped
// Theme. Client-safe: no server imports here.

// The query param a specimen frame's URL carries.
export const THEME_PREVIEW_PARAM = "theme-preview";

// The request header the proxy sets from it. Never trusted from the browser.
export const THEME_PREVIEW_HEADER = "x-rpgclub-theme-preview";

// The pages a specimen can show, picked above the sheet with `?specimen=`.
export const SPECIMEN_PAGES = {
  dashboard: { label: "Dashboard", path: "/dashboard" },
  settings: { label: "Settings", path: "/settings" },
  gotm: { label: "GOTM history", path: "/gotm" },
} as const;

export type SpecimenPage = keyof typeof SPECIMEN_PAGES;

export const SPECIMEN_PAGE_KEYS = Object.keys(SPECIMEN_PAGES) as SpecimenPage[];

export const DEFAULT_SPECIMEN_PAGE: SpecimenPage = "dashboard";

// The `?specimen=` value as a page; anything else is the dashboard.
export function specimenPage(value: unknown): SpecimenPage {
  return typeof value === "string" && Object.hasOwn(SPECIMEN_PAGES, value)
    ? (value as SpecimenPage)
    : DEFAULT_SPECIMEN_PAGE;
}

// A specimen frame's URL: the page, worn in the Theme with this key.
export function specimenSrc(page: SpecimenPage, theme: string): string {
  const params = new URLSearchParams({ [THEME_PREVIEW_PARAM]: theme });
  return `${SPECIMEN_PAGES[page].path}?${params}`;
}

// The desk's own URL with this specimen page open (the default drops the
// param).
export function specimenHref(page: SpecimenPage): string {
  return page === DEFAULT_SPECIMEN_PAGE ? "/admin/themes" : `/admin/themes?specimen=${page}`;
}
