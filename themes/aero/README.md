# Frutiger Aero

The club's second Theme (spec api#523): light mode, key `aero`, the mid-2000s Frutiger Aero look. Glossy, glassy and optimistic: round white glass windows over a sunlit lagoon, Vista gel on every control, nature living with clean technology. It sits on top of the Theme floor in `DESIGN.md` (contrast, focus, reduced motion, target size), which it meets everywhere, glass over the scene included. Approved as rendition O (www#251; mocks in `.impeccable/mocks/decision/themes/`, `themes/h.css` and `themes/o.css`, sketchbook `sketchbook/primitives.html`).

## Rules

- **Upright only.** Nothing tilts: no `rotate` or `skew` on content, no sideways or vertical text. Where Monthly Issue leans a starburst, a flyer or a stamp, Aero sets it straight.
- **No paper props.** No sticky notes, tape, pins, push-pins, paper clips, torn edges, index-card rules, rubber stamps, scalloped stickers or pinboards. A component keeps its job, content and structure, never its paper costume: it is made of Aero's own materials instead.
- **Round glass.** Controls are pills, windows are generously rounded (`--radius` 1.125rem), avatars and status dots are circles.
- **Vista gel** on every control that acts: a bright upper half stopping on a hard line, a deeper body, a glow pooling at the foot.
- **Coloured panel tops blend into the glass.** A panel's ink is a tint in the top of its glass, gone by the end of its head, never a hard rule.
- **The logo image never changes.** The `logo-halo` ornament frames it in a glass bubble.
- Signed-out pages (the landing, `/join`, public Club History) and the Share Card always wear Monthly Issue, so Aero has no Join Panel or Cover Slideshow.

## Colours

Tokens are in `theme.css`; every pair clears 4.5:1.

- **Ground and type:** pale sky `background` #eef7fb, white `card`, deep-lake `foreground` #0f3047 (12.6:1), `dim-foreground` #36556a, `faint-foreground` #4f6a7d (5.2:1).
- **GOTM is sky blue** #1769bd, **NR-GOTM leaf green** #2a7d22, both with white type. Each owns its colour, as in every Theme.
- **Highlight is sunlight amber** (#ffc93a, deep-lake type): the member's own business, as a gel (the amber gel) or a slab (`--aero-amber-gel`). As type on white it is `--aero-amber-ink` #8a5300.
- **Destructive is red** #c62f1f, free under Aero because GOTM is blue.
- **Success and done are lagoon teal** `ok` #0b8ea6 (as type `--aero-ok-ink` #07707f), clearly apart from the NR green. The exception is progress: Franchise Progress and Library Progress fill completed games in green gel (#2f9a2a) and games played but not finished in blue gel (#1769bd, edge #0b4691), and amber stays the mark of the member's own (rings, their row, "You" figures).
- **Provider colours stay fixed** (`app/globals.css`).
- The area inks (news, kinds, phases, formats, codex, panels) are deep saturated hues, because components read each both as type on the ground and as a fill under ground-coloured type. Region and Rarity tints are pastel gels under deep-lake type.

## Type

Nunito (display: headlines and numerals, weight 900, mixed case) and Nunito Sans (body and labels, weight 700 labels, never in caps), both OFL, loaded in `fonts.ts` with `preload: false`.

## Materials

The private custom properties in `theme.css` (`--aero-*`) are the materials; `primitives.css` and `shell.css` read them.

- **Gel** (`primitives.css`, "Aero materials"): one recipe, `--gel-top/base/bottom/glow/edge/shade` and `--glare-hi/lo` per member. Deep gels (GOTM blue, NR green, deep lake, red) carry white type with an etched shadow; amber and pale gels carry deep-lake type.
- **Clear glass** for quiet buttons (outline, search, overlay, back links): `--aero-gloss` over translucent white with a stroke.
- **Wells** for fields: recessed glass (`--aero-well`).
- **Panes** for dialogs, sheets, popovers and menus (`--aero-pane`, `--aero-pane-shadow`).
- **Tooltips** are the deep-lake gel as a rounded window, with no arrow (the rotated square read as a stray chip).
- **Windows**: `--aero-glass` with `--aero-edge` and the daylight shadow `--aero-day`.
- **Focus** is a 2px blue outline on a white halo (`--aero-halo`), visible on glass and on the scene.

## The shell and the scene (`shell.css`)

- **The `backdrop` ornament** draws the lagoon at the waterline behind the whole app: sky and cumulus, rolling hills, a glass skyline, a meadow bank, lily pads; under the line light shafts, fish, jellyfish and a reef. Caustics live in the water only and breathe slowly; Wii fog ribbons drift between the far scene and the content; bubbles rise in the water; a glass globe pours into the lagoon (seen through the sidebar's glass); a dolphin leaps by the content's right edge (not on tablets); leaves enter at two corners and the right waterline. Art and its provenance: `assets/` and `assets/PROVENANCE.md`.
- **The frosted sidebar**: the scene seen softly through glass, frost thick behind the brand, the nav and the account, thin below the nav. Its collapse control is a pearl gel key on a small glass plate; collapsed, the logo bubble is the expand key and shows the panel icon on hover or focus. **The phone tab bar** is the same frost; the current tab carries a blue gel bar on its top edge.
- **The `glare` ornament**: a curved gloss over the key art. On the Cover Story, C's sheen band crosses it on hover or focus and once every 16 seconds; on a game hero it is a still gloss on the art side, under the title.
- **No veil: glass windows.** The page has no glass of its own: every section, heading, strip and note sits in its own window (white glass at 92% or more, `--tpl-window` and the areas' own), so every word clears 4.5:1 over any part of the scene, and the scene shows between the windows. On the dashboard the band under the issue stays open for the waterline, the splash and the dolphin (`dashboard-issue`, `issue-spread`). A new section on the scene needs its own window.

## About (`areas/community.css`)

- **Windows:** each About band (Open source repositories and the bands after it, `about-band`) and the Developers close (`about-developers`) is its own glass window, as a detail section: the heading on the bead rule inside, its far-right label (the licence, a version) on the same baseline. The repos' GitHub marks and names and the Developers line sit on the white glass in `foreground`.
- **Brand marks are content:** the Site, API, Bot, Hosting and Original Data from bands' marks wear their makers' colours on the white glass, exempt from Aero's palette as game art is. Each mark uses its light-ground colour (`--mark-light`, picked by `data-mode="light"` in `app/globals.css`): its brand hex where it clears 3:1 on white, a pale mark (React, Neon, Tailwind) darkened until it clears, and a black mark (Next.js, Vercel, Steam) staying black. A mark lifts on hover brighter with a soft daylight drop shadow; focus is the blue outline on the white halo. The version ("ver. x.y.z") sits at the heading's right in `faint-foreground`.
- **Service status:** the chip after the Site, API and Bot titles is a gel badge in the controls' recipe (fully round, 800 weight, mixed case): Online the lagoon-teal "ok" gel, its body the deep ok ink (`--aero-ok-ink`) so the white etched type clears 4.5:1 (never the NR green gel); Offline the red gel with white etched type; Unknown the pale pearl gel with deep-lake type. The dot is a white glossy bead, hollow (a 2px `faint-foreground` ring) for Unknown. Focus is the blue outline.

## Library page (`areas/games.css`)

- **The Down line** (www#279, the sketches' Aero look): the line and "The line" panel each sit in their own glass window, the switch strip as the Franchise page's. The rail is a 10px glass tube (blue edges, a white core) whose segments join into one; each year's stop a 24px blue gel bead ringed in white. A year's bar is a pale gel pill with faint cell ticks inside, the viewer's part a green gel pill from the rail side (progress is green, as on Franchise Progress), their played-not-finished games a blue gel pill running on past it (laid under the green, so it shows only past the completed part; the Franchise dials' blue); "You 4" in the amber ink, 800 weight. Covers round to 9px under a glass gloss; a completed one wears a 2.5px amber ring with a check bead (amber gel, deep-lake tick) on its top-right corner; the beaten-elsewhere chip is a white glass pill in `foreground`. Add-ons hang as 12px blue gel beads on a glass-blue stem (the Franchise page's Add-ons stay amber). Upcoming is dashed in `border-strong`: the rail, a pale bead with a dashed `faint-foreground` rim, the bar's outline. The years set in the display face at 900 (1.9rem from the line's first width step). In the panel, a year on screen is a soft blue pill rather than a bar at its left; its little bars are the same gel pills (green then blue), under the bead rule.

- **Library Progress** (www#280, the Radial sketches' Aero look): the meters and the cover wall each in their own glass window. The Radial dial's notches are gel pills (rounded to their width), green gel for completed, blue gel for played but not finished (the Franchise dials' played stops: #7cb9ee, #1769bd, #4f9ce0) and pearl gel for the rest, in that order from the zero line, each with a thin edge (deep green, deep blue #0b4691, glass blue); notches too fine to draw apart merge into green, blue and pearl bands; a small Library's arc blocks take the same gels. A white pearl hub holds the centre's total, its % and hours in the amber ink; the zero line is a rounded `border-strong` rule. In the list the Library row is a pale amber pill with its % in the amber ink; the no-platform nudge is a pale glass well with an amber gel bead. A wall cover beaten on another Platform wears the white glass chip of The Down line. The club's half (www#281) sits in a third glass window: the club's row over the leaderboard is a pale amber pill (no heavy rule) with its people icon in the amber ink; the viewer's mark under a wall cover (and the legend's) wears an amber gel ring; the "Viewing Rowan's progress" bar, on the scene between windows, is a glass strip of its own.

## Library indexes (`areas/games.css`)

- **Name plates** (www#282, the sketches' Aero look): the tools sit in the Franchise index's glass strip. Each tile is its own glass window (12px in, `radius-xl`); its covers a 4x2 pane rounded 12px on deep lake, each cover under a glass gloss, a plain cell a blue gel block. No scrim: the name sits on an upright frosted glass plate across the pane's foot (7px in, 12px corners, white glass over a 9px blur, a white top edge), in the display face at 900 in `foreground` (7.6cqi; 6.4cqi and 5.4cqi for longer names). The meter is a 12px pale gel pill with faint notch ticks inside; the viewer's part a green gel pill (12px at least) over a blue gel pill reaching on to their played-not-finished games; "You 4/101" in the amber ink at 800, "You 0" faint. The line is in the sans, not caps. Hovered or focused the window takes a 2px blue ring and a deeper drop, the plate whitens and the name turns GOTM blue; its ink outweighs the shell's amber for group-hover text.

## Motion

Ambient motion (caustics, fog, bubbles, the sheen) runs only under `prefers-reduced-motion: no-preference`. Hover and press feedback is a brightness and shadow change.

## Not yet done here

The signature components that bake in tilts, vertical text, paper props or fixed sizes (about 30: the Cover Story's headline and scrim, the Winner Starburst as a bubble, flyers, spines, the binder, the fun fact card...) get their hooks and Aero looks area by area in www#255-259. Until then they render in tokens, upright where `primitives.css` reaches them, and may still lean or wear paper.
