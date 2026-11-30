---
version: 1
slug: "app-protected-admin-themes-page-tsx"
primary_target: "app/(protected)/admin/themes/page.tsx"
related_targets: []
---

# Surface: /admin/themes (staff desk, Themes)

Mode: Operate. Scope: a whole surface inside the established Production desk (DESIGN.md), worn in every Theme. Audience/job: Admins and Superadmins releasing or unreleasing a Theme, seeing at a glance what each Theme looks like, who has chosen it and whether Members can reach it (spec TheRPGClub/TheRPGClub-api#530, www#261, www#262).

## Direction contract

THESIS: A specimen sheet: each Theme is shown as itself, a small page printed in its own look, with the desk's release strip under it. Refuses a settings list of names and toggles, where the thing being released is invisible.

OWN-WORLD: The viewer's Theme dresses the desk (DeskHeader, the paper rule, label-voice notes, the strip's segmented control in done-green state ink, the stamp). Each specimen's top is drawn in its own Theme's tokens regardless of the viewer's Theme: Monthly Issue's ink, Anton, red/violet/yellow; Aero's sky glass, round gel buttons, blue/green.

STORY: Staff see every Theme as it looks, its state, who released it and when, and how many Members chose it. They release in one click, are asked before unreleasing a Theme someone has chosen, and know whether the Themes Feature lets Members reach it at all.

FIRST VIEWPORT: DeskHeader THEMES with the note "N Themes · N released · changes reach members on their next page". Under it a one-line Themes Feature bar (state stamp in its ink, one sentence, "Feature Flags →" at right). Then the specimen switcher, chip tabs Dashboard / Settings / GOTM history (`?specimen=`, dashboard by default), switching every specimen at once. Then the specimens two across from lg (one across below): each a card whose top is the specimen, a live window onto that real page of the site worn in that Theme (an iframe drawn at 1440x900 and scaled to the card's width, desktop's shape, a muted box until it loads), and whose foot is the strip: name in Anton on the 2px rule, "Released <date> by <name> · chosen by N Members" ("Released at launch, <date>" for the seed), and the Released/Unreleased control right. Monthly Issue's strip carries a tilted CLUB DEFAULT stamp in place of the control.

FORM: the specimen sheet (locked decision sketch "specimen-sheet", .impeccable/mocks/decision/theme-releases/specimen-sheet.html; option 2 of the dealt three, owner pick 2026-11-30; seed:37b7b1498f646c56) with its specimens reworked as live windows plus a page switcher (owner pick 2026-11-30 after rejecting richer hand-drawn specimens; prototype proto/live-specimen 55c9431, shots specs/theme-releases/sketch-shots/live-*.png). Signature interaction: the switcher flips every live window to the same real page, so staff compare Themes on the page Members will actually see; unreleasing a chosen Theme opens a signal-orange confirm inside its strip ("Chosen by N Members. They'll see Monthly Issue until it's released again."); a release dims nothing and needs no confirm; the specimen of an unreleased Theme sits behind a faint veil with a "Staff only" chip.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Decisions
- ~~Specimens render with each Theme's own tokens via a scoped Theme wrapper (CSS only, per ADR 0008); never a screenshot raster.~~ Superseded 2026-11-30, below.
- Data from GET /api/v1/theme_releases (`default`, `released`, `released_by_name`, `released_at`, `chosen_count`); writes PATCH /api/v1/theme_releases/:key `{ data: { released } }`.
- Confirm only when chosen_count > 0; a plain confirm, not typed words (release is one click to undo).
- 2026-11-30 (owner pick, after rejecting richer hand-drawn specimens): each specimen is a live window, an iframe of a real page (`?theme-preview=<key>`, Dashboard / Settings / GOTM history via `?specimen=`) scaled from 1440x900; still CSS only, since the page wears the Theme's own stylesheet. The preview is staff-only (Admin or Superadmin, shipped Themes only) and the proxy sets its header from the query param alone, so it can't be spoofed. The hand-drawn specimen and its `theme-specimen*` slots are gone.
