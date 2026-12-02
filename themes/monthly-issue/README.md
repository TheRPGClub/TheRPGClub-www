---
name: Monthly Issue
description: Every GOTM round is an issue of the club's own 90s game magazine.
colors:
  background: "#0b0b0d"
  card: "#141417"
  muted: "#1d1d22"
  border: "#2a2a31"
  border-strong: "#3a3a43"
  foreground: "#f4f4f0"
  dim-foreground: "#b9b9b2"
  faint-foreground: "#8d8d87"
  gotm: "#ff0000"
  gotm-soft: "#ff5a4f"
  gotm-foreground: "#ffffff"
  nr: "#8a4dff"
  nr-soft: "#b896ff"
  nr-foreground: "#ffffff"
  highlight: "#ffd400"
  highlight-foreground: "#0b0b0d"
  highlight-muted-foreground: "#3a3200"
  destructive: "oklch(0.74 0.17 52)"
  destructive-foreground: "#2a1300"
  ok: "#5fd08a"
  kind-feature-request: "#8ec5ff"
  kind-suggestion: "#d4c48a"
  kind-bug-report: "#ff9b85"
  phase-approved: "#2ec4b6"
  phase-done: "#5fd08a"
  phase-rejected: "#ff4fa3"
  phase-rejected-deep: "#8a1559"
  slip-muted-foreground: "#55554f"
  rarity-common: "#f4f4f0"
  rarity-uncommon: "#5fd08a"
  rarity-rare: "#4aa8ff"
  rarity-ultra: "#ff4fa3"
  rarity-foreground: "#0b0b0d"
  provider-retroachievements: "#2ec4b6"
  provider-steam: "#66c0f4"
  provider-psn: "#4677e6"
  provider-foreground: "#0b0b0d"
  tier-bronze: "#c8814a"
  tier-silver: "#c0c6cc"
  tier-gold: "#e0b84a"
  news-announcements: "#ff5ca8"
  news-releases: "#b4e05a"
  news-emulation: "#2fd3c0"
  news-industry: "#6c9bff"
  news-hardware: "#d4a373"
  news-rumours: "#c0c4d6"
  news-general: "#8d8d87"
  format-slots: "#46cbe6"
  format-pool: "#93a3ff"
  format-assignment: "#52cf98"
  holly: "#3fbf8a"
  tinsel: "#e9c46a"
  region-na: "#8fb4ff"
  region-eu: "#8fe0a6"
  region-jp: "#ffa3c9"
  region-foreground: "#0b0b0d"
  codex-history: "#eadcb8"
  codex-lore: "#52d6a4"
  codex-fact: "#ff8ad8"
  codex-fact-light: "#ffb3e6"
  codex-lore-deep: "#123b2e"
  codex-lore-print: "#1f5c48"
  kind-founding: "#f59ac0"
  kind-staff: "#3fd0c9"
  kind-platform: "#7cb6ff"
  kind-rules: "#b7dd5e"
  kind-milestone: "#eadcb8"
  panel-news: "#f58ac0"
  panel-now-playing: "#86d3f6"
  panel-releases: "#c4e36a"
  panel-achievements: "#9ab8f2"
  panel-challenges: "#52d6c4"
  panel-completions: "#8fe0a6"
  panel-backlog: "#e0b56e"
  panel-reviews: "#c0c4d6"
  panel-journals: "#f0a9a0"
  panel-giveaways: "#7fd0e8"
  panel-feedback: "#d4c48a"
  panel-codex: "#ff8ad8"
  panel-birthdays: "#eadcb8"
  panel-new: "#5fdcb0"
  foil-foreground: "#0b0b0d"
typography:
  numeral:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "5.75rem"
    fontWeight: 400
    lineHeight: 0.8
    letterSpacing: "-0.01em"
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "5.75rem"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "normal"
  headline:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "normal"
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "normal"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.06em"
  chip:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  xs: "2px"
  sm: "2.4px"
  md: "3.2px"
  lg: "4px"
  die-cut: "6px"
  full: "9999px"
spacing:
  gutter-phone: "16px"
  gutter: "28px"
  grid-gap: "20px"
  section: "40px"
  panel: "28px"
  topbar: "60px"
  rail: "23rem"
components:
  button-primary:
    backgroundColor: "{colors.gotm}"
    textColor: "{colors.gotm-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.highlight-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-nr:
    backgroundColor: "{colors.nr}"
    textColor: "{colors.nr-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-outline-hover:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
  button-on-highlight:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "36px"
  button-destructive-solid:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.destructive-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-destructive-outline:
    backgroundColor: "transparent"
    textColor: "{colors.destructive}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  chip-neutral:
    backgroundColor: "rgb(244 244 240 / 0.08)"
    textColor: "{colors.dim-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
  chip-gotm:
    backgroundColor: "{colors.gotm}"
    textColor: "{colors.gotm-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    height: "24px"
  chip-nr:
    backgroundColor: "{colors.nr}"
    textColor: "{colors.nr-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    height: "24px"
  chip-highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.highlight-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    height: "24px"
  nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.dim-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.gotm}"
    textColor: "{colors.gotm-foreground}"
  search-field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "36px"
  round-panel:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.highlight-foreground}"
    rounded: "{rounded.md}"
    padding: "14px 18px 16px"
  feature-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  game-cover-fallback:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.faint-foreground}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
  achievement-icon:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.die-cut}"
    size: "56px"
  achievement-icon-locked:
    backgroundColor: "transparent"
    textColor: "{colors.faint-foreground}"
    rounded: "{rounded.die-cut}"
    size: "56px"
  chip-rarity-ultra:
    backgroundColor: "{colors.rarity-ultra}"
    textColor: "{colors.rarity-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
  chip-provider-retroachievements:
    backgroundColor: "{colors.provider-retroachievements}"
    textColor: "{colors.provider-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
  chip-provider-steam:
    backgroundColor: "{colors.provider-steam}"
    textColor: "{colors.provider-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
  chip-provider-psn:
    backgroundColor: "{colors.provider-psn}"
    textColor: "{colors.provider-foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
  foil-stamp:
    textColor: "{colors.foil-foreground}"
    typography: "{typography.title}"
    rounded: "{rounded.xs}"
    padding: "8px 12px 6px"
  binder:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.lg}"
    padding: "10px"
  binder-page:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  view-tab:
    backgroundColor: "{colors.card}"
    textColor: "{colors.faint-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "36px"
  day-tape:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    typography: "{typography.label}"
    padding: "4px 16px 3px"
  news-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  news-tag:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.chip}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "22px"
---

# Monthly Issue

The first Theme and the default (api ADR-0008): every GOTM round is an issue of the club's own 90s game magazine. It is a dark Theme (`data-mode="dark"`, browser theme colour `#0b0b0d`).

- `theme.css`: the tokens, scoped to `[data-theme="monthly-issue"]` in `@layer themes` (above Tailwind's utilities).
- `primitives.css`: how every shadcn primitive looks in this Theme, by its `data-slot` and its `data-variant`, `data-size` or `data-tone` (same scope and layer). The primitives keep only layout, the focus ring and the disabled state. Each rule carries a slot's (or a variant's) whole look as one `@apply`, so the order between its states stays Tailwind's.
- `fonts.ts`: Anton, Barlow and Barlow Condensed through `next/font`, preloaded because this is the default Theme.
- `README.md`: this file. The palette-to-token mapping, then the Theme's own design rules (moved here from the site-wide `DESIGN.md`, which keeps only the floor every Theme meets).

## Tokens

The stylesheet sets every token the token map in `app/globals.css` reads (`themes/tokens.test.ts` checks it):

- **Surface and text roles** (shadcn's, plus three): `background`, `foreground`, `dim-foreground`, `faint-foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent` (each with its `-foreground`), `destructive`, `destructive-foreground`, `border`, `border-strong`, `input`, `ring`, `chart-1..5`, `sidebar-*`.
- **Club colours** (a Theme may change them, but keeps them distinct and readable): `gotm`, `gotm-soft`, `gotm-foreground`, `nr`, `nr-soft`, `nr-foreground`, `highlight`, `highlight-foreground`, `highlight-muted-foreground`, `rarity-common`, `rarity-uncommon`, `rarity-rare`, `rarity-ultra`, `rarity-foreground`, plus `ok` (staff desk), the Feedback kind inks `kind-feature-request`, `kind-suggestion` and `kind-bug-report` (Feedback surfaces only), the Feedback phase bands `phase-approved`, `phase-done`, `phase-rejected` and `phase-rejected-deep` (type on a light slip), `slip-muted-foreground` (muted type on a light slip), the News inks `news-*`, and foil (`foil-conic`, `foil-sheen`, `foil-foreground`, drawn by the `foil` utility).
- **Shape**: `radius` (0.25rem; `rounded-xs` to `rounded-4xl` derive from it).
- **Type**: `typeface-body`, `typeface-display`, `typeface-label` (Tailwind's `font-sans`, `font-display`, `font-cond`), and the voice settings `font-headline` and `font-label` read: `headline-weight`, `headline-case`, `headline-leading`, `label-weight`, `label-case`, `label-tracking`.

Fixed colours sit outside every Theme, in `app/globals.css`: the Provider colours `provider-*` (with `provider-foreground` for the type on them), the PSN tier metals `tier-*`, the logo's `brand-*` ramp, and the sampled game tint (`lib/achievements/tint-color.ts`, with its own ink/paper contrast pair).

## Palette to token mapping

The Monthly Issue palette names (`ink`, `ink-2`, `ink-3`, `rule`, `rule-strong`, `paper`, `paper-dim`, `paper-mute`) and the two `-ink` club names are this Theme's own vocabulary, not Tailwind colours. The www#86 codemod rewrote every use with the rules below, in order, then removed the names from `app/globals.css`; `structure/no-palette-colors` (an error) keeps them out of the code, and catches `highlight-ink` and `destructive-ink` too. Every row keeps the exact value, so nothing visibly changed. Read the rules when you meet a palette name in this README or an old branch.

The codemod went two steps past the rules as written: in rule 4 the other two Monthly Issue colours written as literals, `rgb(141_141_135/A)` (paper-mute) and `rgb(255_212_0/A)` (highlight), map the same way to `--color-faint-foreground` and `--color-highlight`; and rule 3's pairs were applied by hand where the fill and the type sit in sibling strings of one `cn()` (the Rarity chip and label, the Provider badge and tabs, the starburst).

### 1. Names

| Palette name | Token | Value | What it is |
| --- | --- | --- | --- |
| `ink` | `background` | `#0b0b0d` | The page ground; as type or a stroke, the inverse of `foreground` (dark type on a light fill) |
| `ink-2` | `card` | `#141417` | Raised panels, cards, search fields, the sidebar |
| `ink-3` | `muted` | `#1d1d22` | Wells inside panels, cover placeholders, hover fills |
| `rule` | `border` | `#2a2a31` | Hairlines |
| `rule-strong` | `border-strong` | `#3a3a43` | Input strokes, dashed empty states, the scrollbar thumb |
| `paper` | `foreground` | `#f4f4f0` | Primary type, the 2px heading rule; as a fill, the inverse surface |
| `paper-dim` | `dim-foreground` | `#b9b9b2` | Body copy, blurbs, inactive nav, secondary labels |
| `paper-mute` | `faint-foreground` | `#8d8d87` | Meta, counts, placeholders |
| `highlight-ink` | `highlight-muted-foreground` | `#3a3200` | Secondary type on a highlight fill |
| `destructive-ink` | `destructive-foreground` | `#2a1300` | Type on a solid destructive fill |

`paper-dim` and `paper-mute` do not map to shadcn's `muted-foreground`: that token is `#9a9a93`, between the two, and the primitives use it, so it stays as it is. The same goes for `input` (`#3a3a43`, the primitives' input stroke): a `rule-strong` stroke maps to `border-strong`, never to `input`.

### 2. How a class is rewritten

A class is rewritten when its utility (after its variants, `!` and `-`) is a colour utility followed by a palette name: `bg`, `text`, `border` and its sides (`border-x|y|t|r|b|l|s|e|bs|be`), `ring`, `ring-offset`, `inset-ring`, `outline`, `divide`, `fill`, `stroke`, `from`, `via`, `to`, `decoration`, `caret`, `accent`, `placeholder`, `shadow`, `inset-shadow`, `drop-shadow`, `text-shadow`. These are the same utilities `structure/no-palette-colors` checks.

Only the palette name changes. Variants, `!`, the opacity modifier and any arbitrary opacity are kept as they are:

- `bg-paper/8` becomes `bg-foreground/8`, `outline-paper/12` becomes `outline-foreground/12`, `bg-paper/[0.018]` becomes `bg-foreground/[0.018]`.
- `md:hover:!border-rule-strong` becomes `md:hover:!border-border-strong`.
- `border-b-rule` becomes `border-b-border`, `text-ink-3` becomes `text-muted`.

Match the longest name first (`ink-2` before `ink`, `paper-mute` before `paper`), and never rewrite inside a longer name: `text-highlight-ink` is rule 1's `highlight-ink`, not `ink`.

### 3. Type on a club fill

`text-ink` (with any opacity) usually sits on a light fill, and some of those fills are club or fixed colours that carry their own type colour. When the same string (one string literal, or one static part of a template literal) holds `text-ink` and one of these fills under the same variants, `text-ink` takes the fill's pair instead of `text-background`:

| Fill in the same string | `text-ink` becomes |
| --- | --- |
| `bg-highlight` (any opacity) | `text-highlight-foreground` |
| `bg-rarity-*` | `text-rarity-foreground` |
| `bg-provider-*` | `text-provider-foreground` |
| the `foil` utility | `text-foil-foreground` |

Likewise `text-white` next to `bg-gotm` becomes `text-gotm-foreground`, and next to `bg-nr` becomes `text-nr-foreground` (not a palette name, but the pair a Theme recolours). Anywhere else `text-ink` is `text-background`. All of these hold `#0b0b0d` (or `#ffffff` for the GOTM and NR pairs) today, so the choice changes nothing on this Theme; it only decides what another Theme can reach.

### 4. CSS variables and colour literals

- `var(--color-<palette name>)`, in arbitrary values or inline styles, becomes `var(--color-<token>)` by the table in 1 (for example `[-webkit-text-stroke:1.5px_var(--color-paper-mute)]` becomes `[-webkit-text-stroke:1.5px_var(--color-faint-foreground)]`). Every token is also a `--color-*` variable (the token map is `static`).
- Inside arbitrary values, `rgb(11_11_13)` becomes `var(--color-background)`, and `rgb(11_11_13/A)` becomes `color-mix(in_oklab,var(--color-background)_P%,transparent)` with P = A x 100 (the legibility scrims and the 2px dark rings). `rgb(244_244_240/A)` becomes the same with `--color-foreground` (the 1px paper outline on covers).

### 5. Left as they are

- Club colour names that are already tokens: `gotm`, `gotm-soft`, `nr`, `nr-soft`, `highlight`, `rarity-*`, `ok`, `news-*`.
- Fixed colours: `provider-*`, `tier-*`, `brand-*`, the game tint and its contrast pair in `lib/achievements/tint-color.ts`.
- Per-feature ink lists held as hex in `lib/` (the journal member inks in `lib/journals.ts`, the platform inks in `lib/giveaways.ts`). They are content colours, not palette names; moving them into the Theme is a separate decision.
- `text-white`, `bg-white` and `black` outside the pairs in 3.

### 6. Every palette class the codemod met

Generated from the code at `651156a` (feat/web-structure-www, after www#82 and www#87): every distinct palette class, by utility and modifier, with its rewrite before rule 3 and its count of uses. Classes with variants (`hover:`, `md:`, `group-hover/x:`) follow the same row.

| Class | Becomes | Uses |
| --- | --- | --- |
| `bg-ink` | `bg-background` | 43 |
| `bg-ink/10` | `bg-background/10` | 6 |
| `bg-ink/15` | `bg-background/15` | 1 |
| `bg-ink/18` | `bg-background/18` | 1 |
| `bg-ink/25` | `bg-background/25` | 2 |
| `bg-ink/70` | `bg-background/70` | 5 |
| `bg-ink/75` | `bg-background/75` | 2 |
| `bg-ink/82` | `bg-background/82` | 1 |
| `bg-ink/85` | `bg-background/85` | 9 |
| `bg-ink/95` | `bg-background/95` | 1 |
| `border-ink` | `border-background` | 12 |
| `border-ink/20` | `border-background/20` | 2 |
| `border-ink/45` | `border-background/45` | 1 |
| `caret-ink` | `caret-background` | 2 |
| `from-ink` | `from-background` | 3 |
| `outline-ink` | `outline-background` | 1 |
| `outline-ink/70` | `outline-background/70` | 2 |
| `ring-ink` | `ring-background` | 3 |
| `ring-ink/20` | `ring-background/20` | 1 |
| `ring-ink/30` | `ring-background/30` | 1 |
| `ring-ink/40` | `ring-background/40` | 2 |
| `text-ink` | `text-background` | 80 |
| `text-ink/55` | `text-background/55` | 2 |
| `text-ink/60` | `text-background/60` | 1 |
| `text-ink/70` | `text-background/70` | 4 |
| `text-ink/75` | `text-background/75` | 1 |
| `bg-ink-2` | `bg-card` | 112 |
| `from-ink-2` | `from-card` | 2 |
| `ring-ink-2` | `ring-card` | 1 |
| `bg-ink-3` | `bg-muted` | 124 |
| `bg-ink-3/60` | `bg-muted/60` | 3 |
| `border-ink-3` | `border-muted` | 1 |
| `text-ink-3` | `text-muted` | 3 |
| `bg-rule` | `bg-border` | 5 |
| `border-rule` | `border-border` | 146 |
| `border-b-rule` | `border-b-border` | 1 |
| `divide-rule` | `divide-border` | 1 |
| `ring-rule` | `ring-border` | 2 |
| `bg-rule-strong` | `bg-border-strong` | 7 |
| `border-rule-strong` | `border-border-strong` | 118 |
| `border-t-rule-strong` | `border-t-border-strong` | 1 |
| `decoration-rule-strong` | `decoration-border-strong` | 1 |
| `outline-rule-strong` | `outline-border-strong` | 1 |
| `ring-rule-strong` | `ring-border-strong` | 1 |
| `text-rule-strong` | `text-border-strong` | 1 |
| `bg-paper` | `bg-foreground` | 42 |
| `bg-paper/[0.018]` | `bg-foreground/[0.018]` | 1 |
| `bg-paper/6` | `bg-foreground/6` | 3 |
| `bg-paper/8` | `bg-foreground/8` | 10 |
| `bg-paper/10` | `bg-foreground/10` | 3 |
| `bg-paper/12` | `bg-foreground/12` | 2 |
| `bg-paper/15` | `bg-foreground/15` | 1 |
| `bg-paper/25` | `bg-foreground/25` | 1 |
| `bg-paper/35` | `bg-foreground/35` | 1 |
| `bg-paper/90` | `bg-foreground/90` | 2 |
| `border-paper` | `border-foreground` | 58 |
| `border-paper/15` | `border-foreground/15` | 1 |
| `border-paper/30` | `border-foreground/30` | 1 |
| `border-t-paper` | `border-t-foreground` | 2 |
| `decoration-paper/30` | `decoration-foreground/30` | 1 |
| `fill-paper` | `fill-foreground` | 1 |
| `from-paper` | `from-foreground` | 1 |
| `from-paper/20` | `from-foreground/20` | 1 |
| `from-paper/60` | `from-foreground/60` | 1 |
| `outline-paper/12` | `outline-foreground/12` | 1 |
| `ring-paper` | `ring-foreground` | 2 |
| `ring-paper/30` | `ring-foreground/30` | 1 |
| `text-paper` | `text-foreground` | 260 |
| `text-paper/90` | `text-foreground/90` | 3 |
| `to-paper/[0.06]` | `to-foreground/[0.06]` | 1 |
| `via-paper/20` | `via-foreground/20` | 1 |
| `bg-paper-dim` | `bg-dim-foreground` | 4 |
| `text-paper-dim` | `text-dim-foreground` | 290 |
| `to-paper-dim` | `to-dim-foreground` | 1 |
| `bg-paper-mute` | `bg-faint-foreground` | 3 |
| `bg-paper-mute/60` | `bg-faint-foreground/60` | 2 |
| `border-paper-mute` | `border-faint-foreground` | 26 |
| `border-paper-mute/60` | `border-faint-foreground/60` | 1 |
| `border-paper-mute/70` | `border-faint-foreground/70` | 1 |
| `decoration-paper-mute/60` | `decoration-faint-foreground/60` | 2 |
| `ring-paper-mute` | `ring-faint-foreground` | 1 |
| `text-paper-mute` | `text-faint-foreground` | 464 |
| `text-paper-mute/60` | `text-faint-foreground/60` | 1 |
| `text-paper-mute/70` | `text-faint-foreground/70` | 2 |
| `text-paper-mute/80` | `text-faint-foreground/80` | 1 |
| `text-highlight-ink` | `text-highlight-muted-foreground` | 17 |
| `text-destructive-ink` | `text-destructive-foreground` | 1 |

## Design rules

The Monthly Issue's own rules. They sit on top of the Theme floor in `DESIGN.md` (contrast, focus, reduced motion, target size), which every Theme meets. Colours are named by their tokens (`background`, `card`, `foreground`...), which is what code and design work use. The plain words in the prose (ink, paper, rule) are this Theme's display names for them: Ink is `background` (Ink 2 `card`, Ink 3 `muted`), Paper is `foreground` (Dim Paper `dim-foreground`, Mute Paper `faint-foreground`), Rule is `border` (Strong Rule `border-strong`); "ink type" on a club colour is that colour's `-foreground` pair (`highlight-foreground`, `rarity-foreground`, `provider-foreground`, `foil-foreground`).

### Overview

**Creative North Star: "The Monthly Issue"**

Every Game of the Month round is an issue of the club's own 90s game magazine. The GOTM winner is the cover story, the Non-RPG pick is the feature, the club's open business (nominations, the vote) is a highlighter-yellow insert, and every other page is a department: GOTM history is the archive, a member's profile is their bookcase, a game page is its own cover story. The voice is loud and printed: ink-black stock, condensed caps set big, three spot inks that each mean one thing.

Density is magazine density, not dashboard density. A page leads with one monumental object (a round number, a game's two-line headline, a member's name in Anton at banner scale), then settles into ruled departments with labels in tracked condensed caps. Surfaces are hard rectangles with barely-there corners. Depth comes from key art under black legibility scrims, not from glowing cards.

The world refuses the default dark game-tracker: gradient-faded key-art cards, glow accents, gradient text. The Theme is dark (`data-mode="dark"`, theme colour #0b0b0d).

**The Achievement Hub department.** Achievements are the magazine's collectors' department. A member's achievements are a binder opened on its gutter, each Achievement Set is a page or a two-page spread inside it. The community hub, the game page's Achievements and the dashboard's Achievement panels are the department's contact sheet (2026-11-24): every Achievement an equal plain frame, nothing singled out, details one hover away. The department keeps the ink ground, Anton and Barlow, and the 2px paper rules, and it brings its own colour roles (game tint, Rarity inks, Provider colours, foil) that appear on achievement surfaces only. The binder refuses the tracker default of a stats header over a grid of progress cards. Icons are die-cut objects resting in slots, locked Achievements are dashed numbered slots, and hidden ones are sealed tiles.

**The Challenges department.** Challenges are the magazine's fun department: a pinboard of club flyers, each in the Challenge's own tint, with the running ones pasted up as billboards over monumental day counts. A Challenge's page is a cover story (key art over its tint under the scrim, the name as a two-line headline whose second line takes the tint's hi) with every member's Run beneath it and The Pool one switch away, and its rules are written as one sentence of underlined words. The department keeps the ink ground, Anton and Barlow, and the 2px rules, and it brings its own colour roles (the Challenge tint, the Format inks, holly and tinsel) that appear on Challenges surfaces only. It refuses the uniform card grid, the stats header over a progress table, and the long stacked form.

**The News Hub department.** The club's news opens on Catch-up: what is new since the member last looked, said plainly. A monumental Anton count of the new News Items stands beside the newest one as full-bleed art, the rest of the new sit in a mosaic sized by what each carries, and everything already seen drops to compact rows under a Seen rule. Every News Item is marked in its News Category's ink. The department keeps the ink ground, Anton and Barlow, and the 2px rules, and it brings one colour role of its own (the News inks) that appears on news surfaces only. It refuses the news-site headline list, same-size card walls, and a stats header over either.

**Key Characteristics:**
- Ink-black ground with three spot inks: masthead red for GOTM, violet for NR-GOTM, highlighter yellow for the member's own business.
- Anton in caps for every headline and numeral, Barlow Condensed tracked caps for every label, Barlow for reading.
- Monumental numerals: the round number, a shelf's count, the days-left clock.
- The winner starburst, stamped once, only on winners.
- Two-line game headlines, with the second line in the track's accent.
- Hard rectangles (2-4px corners) and 2px paper rules under headings.
- In the binder and set pages: game-tint spines, bands and tabs; die-cut icons edged in their Rarity ink; foil stamps only for Platinum, Mastery and Completion. On the hub, the game page and the dashboard: plain Achievement Frames.
- In the News Hub: the new count in Anton over a bar split by News Category ink, art under a scrim with a dark corner tag carrying the category's ink square, and a yellow dot on what is new.
- In Challenges: flyers and banners in each Challenge's tint with paper type, a Format's 9px ink square, and rules written as a sentence of underlined words.

### Colors

An ink-black stock printed with off-white paper type and three spot inks, each owned by one meaning.

#### Primary
- **Masthead Red** (gotm): the GOTM track's ink. GOTM chips, the GOTM round numeral, GOTM winner tags (A/B/C), the primary "View game" button on a GOTM cover, the 3-4px foot bar under a GOTM pick's art, the underline of a nested page's back link, the active sidebar item and the sidebar's you-are-here marker, and the "RPG" in the wordmark. One named exception: Patch Notes' "Read the full Patch" button (see Patch Notes). It is sampled from the club logo (exactly #ff0000; the `brand-50..950` scale in globals.css is its tonal ramp).
- **Soft Red** (gotm-soft): GOTM track labels set as small type on ink, where full red would vibrate.

#### Secondary
- **Feature Violet** (nr): the NR-GOTM track's ink. NR chips, the NR button, the 4px top rule of the NR feature card, NR foot bars, the NR starburst fill, and the NR round numeral on a promoted cover.
- **Soft Violet** (nr-soft): the NR headline's second line, NR labels and NR stat accents on ink.

#### Tertiary
- **Highlighter Yellow** (highlight): the member's own business. As a fill: calls to action (the nominations/voting round panel, the voting ballot strip, the review compose panel, the imports panel, the landing's join band, the `highlight` button and chip, the sidebar's voting badge and the Play group's open-round dot, "Your pick") and the GOTM starburst. As type or a line: the GOTM headline's second line, link and card-title hover, the focus ring, text selection, the input caret, the border of an editor panel that is open for the member's own edits, the pencil ring drawn round a pressed formatting tool and round the score on the review desk, a ruler's pointer while it is dragged or focused, and the pencilled "spoiler" over a spoiler being written.
- **Yellow Ink** (`highlight-muted-foreground`): secondary text set on a yellow panel (bylines, small print).

#### Neutral
- **Ink** (`background`): the page ground and the base of every scrim.
- **Ink 2** (`card`): raised panels, cards, search fields and the sidebar.
- **Ink 3** (`muted`): wells inside panels, cover placeholders, hover fills.
- **Rule** (`border`): hairlines, top-bar and sidebar borders.
- **Strong Rule** (`border-strong`): input strokes, dashed empty-state borders, the scrollbar thumb.
- **Paper** (`foreground`): primary type, and the 2px rule under every page and section heading.
- **Dim Paper** (`dim-foreground`): body copy, blurbs, inactive nav and secondary labels.
- **Mute Paper** (`faint-foreground`): meta, counts, placeholders and the cover-fallback title.
- **Signal Orange** (destructive): destructive actions only. It is chosen to sit off both red and yellow, so a destructive action never reads as a track or a call to action.
- **Orange Ink** (`destructive-foreground`): type on a solid signal-orange fill (the confirmed destructive button). Paper type on orange misses AA; this near-black brown clears it.
- **Done Green** (ok): the Done stamp, dot and check on the staff production desk, and two member exceptions: the Roadmap's Shipped marks (a node's ring, tick tile and connector, a tier's ready bar; owner pick, spec api#505) and the About page's Online status chip (its word, 1px ring and dot; owner pick, spec api#535). A mark, never a fill behind type, and on no other member surface. See the Production desk section for why it shares the uncommon Rarity ink's hex.

#### Named Rules
**The One Ink Per Track Rule.** Red means GOTM, violet means NR-GOTM, and nothing decorative borrows either. A GOTM element never wears violet and an NR element never wears red. A game that won both tracks reads as GOTM first.

**The Yellow Is Yours Rule.** Highlighter yellow is filled only for calls to action and the GOTM starburst. As type it marks the GOTM headline's second line and interaction states (hover, focus, selection, caret). It never fills a decorative panel.

**The Red Is Also Here Rule.** Besides GOTM, masthead red marks where you are: the active sidebar item, the 3px marker beside a sidebar group's row while you are on one of its unpinned pages, the running-head separators, the running tick of the /join slideshow, the 3px bar under the open tab of a masthead tab row (/settings, the Staff desk) and the current point on a schedule (the 3px "Now" marker on /goty's timeline). It marks nothing else, with one sanctioned exception on the staff desk: the Off state of a Feature Flag (see the Off Red Rule).

#### Achievement roles (achievement surfaces only)
The Achievement Hub adds four roles to the palette. They live on achievement surfaces only (the member achievements page, set pages, the hub, the profile's Achievements section and the game page's achievements) and never leave them. (The staff desk's done green `ok` shares the uncommon ink's hex as a token of its own; see the Desk Green Rule.) On these surfaces, red appears only as "you are here" in the shell and as the arrow of the site's section-link voice (the game page's "Show all", like its neighbouring sections), violet never appears, and yellow stays with calls to action and interaction states.
- **Game tint** (sampled, not a token): each Achievement Set's colour, taken from the vivid dominant hue of its cover (or its set icon), clamped to a vivid-but-not-neon, mid-lightness range, and darkened until ink or paper type on it clears 4.5:1. A set without usable art gets a hashed tint from a curated list kept away from the GOTM red and the NR violet. It is a set's spine, its title band, its view and index tabs, its slot numbers and slot dots, its progress bar, and the seal across a hidden tile.
- **Rarity inks** (rarity-common, rarity-uncommon, rarity-rare, rarity-ultra): the 3px die-cut edge of an unlocked icon, the Rarity chip fills, and the Rarity tally bars, by the Provider's overall Rarity: common at 50% and above (`foreground`), uncommon 15-50% (green), rare 5-15% (blue), ultra rare under 5% (hot pink). Ultra rare is the Highlight line, so hot pink also prints an ultra-rare Unlock's odds tag.
- **Provider colours** (provider-retroachievements, provider-steam, provider-psn): solid Provider chips and Linked Account chips, Provider filter tabs, and a 3px top rule on Provider pages and cards, always with ink type. A deselected Provider chip drops to a 1.5px inset outline in its colour. PlayStation is lifted from #3b6fe0 so ink type on it clears AA.
- **PSN tier metals** (tier-bronze, tier-silver, tier-gold): the small corner dot on a PSN trophy's icon. The Platinum dot is foil.
- **Foil** (sidecar `foil`): a holographic conic edge (#b9f3ff, #ffd6f5, #fff3b0, #c7ffd9) under a soft diagonal white sheen, always with ink type.

**The Game Art Is Content Rule.** A game tint is sampled from the game's own art, so, like key art, it is exempt from the One Ink Per Track Rule: a red or violet tint never means GOTM or NR-GOTM. The system's own tints (the hashed fallbacks) stay off red and violet so a game without art never reads as a track.

**The Brand Marks Are Content Rule.** The About page's brand marks (Next.js, Rails, IGDB, Steam...) wear their own makers' colours, so, like game art, they are exempt from the One Ink Per Track Rule: a red Rails or a violet IGDB never means GOTM or NR-GOTM. Each mark keeps its brand hex where it clears 3:1 on the ground; a black mark takes the Theme's type colour (paper here), and a mark too deep for ink is lightened until it clears. The colours are CSS only: each mark carries one for a dark and one for a light ground (`--mark-dark`, `--mark-light`, from `lib/brand-colors.ts`) and `app/globals.css` picks one by `<html data-mode>`. Brand colours never leave the marks.

**The Tint Carries Its Type Rule.** A tint never travels without its contrast colour. Type on a tint is ink or paper, whichever clears AA, and a tint band is always solid, never a gradient.

**The Foil Is Earned Rule.** Foil is the system's single sanctioned gradient. It marks only Platinum, Mastery and Completion: the foil stamp, the foil die-cut edge on the Unlock behind one, the Platinum tier dot, the foil frame behind a Platinum on a game's club page, and a Completion signed in the margin. It never sets text, and it never decorates.

#### Journal member inks (journal surfaces only)
The Game Journal gives each member a colour of their own, so their run reads at a glance on the game page's chronology plate (the line and dots) and on the /journals shelf (the cap of their spine). It is picked from the member's Discord id, so a member wears the same ink on every journal surface. The six inks are fern #6dd17f, lagoon #43d3cc, orchid #f077c0, sky #86d3f6, peony #fab6ba and cornflower #719def. They are marks, never fills behind type: each clears 6:1 against `card` and `muted`, so a dot or line holds well past the 3:1 non-text minimum.

**The Journal Ink Is a Person Rule.** A journal ink means one member and nothing else. The inks stay off masthead red, feature violet, highlighter yellow and signal orange, so a journal line never reads as a track, a call to action or a destructive action, and the yellow ring on a selected dot stays the only interaction mark. They do not borrow the Achievement roles (the member ring colours stay on achievement surfaces), and they never leave journal surfaces.

#### Challenges inks (Challenges surfaces only)
Challenges are the magazine's fun department, so they bring their own colour, and it stays on Challenges surfaces: the index, the Challenge page (Pool, Slots, Assignment), the create and edit form, the Santa pick page and the Runs section of a profile. The main role is each Challenge's own tint; the Format inks are only small markers.
- **Challenge tint** (data, not a token): each Challenge has one tint, used as a pair, stored on the Challenge by the API (`tint: { fill, hi }`) so the bot and the site agree, and read through `challengeTint()` in lib/challenges/tint.ts. A surface sets it as `--challenge-tint` and `--challenge-tint-hi` on its card or page root.
  - **fill**: the flyer, the billboard, the banner's ground behind its art, a Finished stamp, the tint chip. All type on a fill is paper (body copy included, never `dim-foreground`) and clears 4.5:1.
  - **hi**: the same hue lifted for type and marks on ink: the banner's second headline line and its days-left numeral, the view-switch underline, Run bars, the Finished stamp on ink, open-year numbers and birth-year rings on a Slots Run. It clears 4.5:1 on `background` and `card`.
  - **Curated tints** (fill / hi): teal #1f6b67 / #6fd6cc, cobalt #2c4f8e / #9ab8f2, holly #1c6545 / #3fbf8a, umber #7a531c / #e0b56e, moss #3b5a2b / #a9cf86, azure #2a5ea6 / #9cc2f5, slate #3a3a52 / #b4b4d6, ochre #8a6417 / #e6c36a. A new Challenge gets one (holly for Secret Santa, the other seven turning by id); the Host or staff may set another pair that keeps its type readable. Paper on fill measures 4.9-10:1, hi on ink 9.8-11.6:1.
  - **Muted (Closed / Expired):** the fill mixed 35% (a Closed flyer) or 30% (an Expired stamp) into `muted`, with paper titles and `dim-foreground` body.
- **Format inks** (format-slots, format-pool, format-assignment): small markers only, never a fill behind more than a word. A 9px square beside the Format's name in a flyer's label, in the index's Format filter, on the banner's Format chip, on the form's Format cards and on a profile stamp. They never colour a card, a bar or a heading.
- **Holly and tinsel** (holly, tinsel; Secret Santa only): holly #3fbf8a is Secret Santa's tint hi (its fill is #1c6545) and marks the Edition's key days. Tinsel #e9c46a is the door edge, the name-tag string and the reel rule. Neither appears on another Challenge.

**The Tint Is the Challenge Rule.** A Challenge tint means that Challenge and nothing else. Like a game tint it is content, so a red or violet tint never means GOTM or NR-GOTM, but the curated tints stay off masthead red, feature violet, highlighter yellow and signal orange. Yellow still means your own business (your Run's ring, Start a Run, Sign up, the word being edited, New Challenge), signal orange still means Abandon and Delete, and red is still only "you are here". The Tint Carries Its Type Rule applies: a tint fill always travels with paper type and is always solid. The only gradient on a Challenge surface is the black legibility scrim over banner art.

#### News inks (news surfaces only)
The News Hub gives each News Category an ink of its own, so an item's category reads before its headline. The inks live on news surfaces only: the News page, its tiles, rows and filter, and the category chips on /settings. They are marks, chips and bars (a tile's ink square and quote edge, the new count's bar, the 16px square beside a category's name), never a solid panel: the one wash allowed is the ink panel behind a News Item without art (News tile), at 30% falling to 8%. Type on an ink is ink, and each ink clears 5:1 against ink, `card` and `muted`. Only five hues fit between the reserved inks (masthead red, feature violet, highlighter yellow and signal orange), so Hardware is a tan and the last two are neutrals told apart by stroke.
- **Announcements** (news-announcements): magenta, for Announcements & Trailers.
- **Releases** (news-releases): lime, for Releases & Updates.
- **Emulation** (news-emulation): teal, for Emulation & Preservation.
- **Industry** (news-industry): blue.
- **Hardware** (news-hardware): tan, for Hardware & Platforms.
- **Rumours** (news-rumours): cool grey, for Rumours & Leaks, always drawn dashed because the news is unconfirmed (a dashed foot bar, a dashed inner outline on its tag and square).
- **General** (news-general): `faint-foreground`'s grey, for General and for any item whose category the page does not know.

**The News Inks Stay on News Surfaces Rule.** A News ink means one News Category and nothing else, and it never leaves news surfaces. The inks do not borrow or lend to the Achievement roles or the Journal member inks: magenta sits near rarity-ultra and teal near the RetroAchievements Provider colour, but they never share a surface, so neither can be misread. Read them through `newsInk()` in lib/news.ts, which also says when to dash.

#### Region inks (release surfaces only)
A Release is one platform in one region, and the region chip beside its date carries the region's ink, so "which date is mine?" reads at a glance. The inks live on release surfaces only: the game page's Releases section and the Release Calendar. They are chip fills with ink type (Badge tones `region-na`, `region-eu`, `region-jp`), each clearing 9:1 against its type and against ink.
- **North America** (region-na): periwinkle.
- **Europe** (region-eu): mint.
- **Japan** (region-jp): pink.
- **Worldwide** (Badge tone `region-ww`): no ink, a 1.5px paper stroke with paper type.
- **Any other region** (Badge tone `region`: Australia, New Zealand, China, Asia): a 1.5px dim stroke with paper type, so only the three big release regions wear a colour.
- **Past:** once a Release's period has ended, its region chip drops to a 1.5px outline in its ink with that ink as type (`data-past`, like an unpicked Provider chip), and Worldwide to a faint stroke and faint type, while the row's type goes faint.
- **Date Precision is never a hue.** A vague date carries the `precision` Badge tone, a dashed `faint-foreground` outline with dim type, saying what is still unknown: "Day TBA" beside "Dec 2026", "Month TBA" beside "Q3 2027" or "2027", and "No date yet" for TBA. An exact day takes no chip.

**The Region Ink Is a Place Rule.** A region ink means one release region and nothing else. It never marks a platform, a Date Precision or a game, and the inks stay off masthead red, feature violet and highlighter yellow, so a region never reads as a track or a call to action.

#### Club Codex inks (Club Codex surfaces only)
The Club Codex has two small ink sets, and each set answers one question. The **part inks** say which part of the Club Codex something belongs to (Club History, Club Lore, Fun Facts). The **History Event Kind inks** say what sort of History Event it is. They live on Club Codex surfaces only: /codex, /codex/history (and its front-page band), /codex/lore and each Lore Entry page, /codex/fun-facts, and the Lore Entry and History Event forms. The bot's posts use the same hexes, so a colour means the same thing in Discord and on the site.
- **Club History parchment** (codex-history): the Club History door on /codex and a History Event's square in its contents list.
- **Club Lore jade** (codex-lore): the Club Lore door; a Lore Entry page's second headline line, date stamp, drop cap, heading underbar, pull quote and See also band; jade spines, an ink spine's 6px cap and the slide-out's top tab on the shelf.
- **Fun Facts pink** (codex-fact): the Fun Facts door; the Fun Fact panel's 4px top rule and heading on /codex; the index cards on the wall; the inline add panel's 3px top rule and label, and the "Next Daily Fun Fact" tag.
- **Fun Facts pale pink** (codex-fact-light): every third index card on the wall, so the wall is not one flat pink. Nowhere else.
- **Jade deep** (codex-lore-deep) and **jade print** (codex-lore-print): small dark type on the jade See also band and on a taped photo's paper mount.
- **Kind inks** (kind-founding rose, kind-staff lagoon, kind-platform sky, kind-rules lime, kind-milestone parchment): only where a History Event shows its Kind: the 10px dot and Kind label on the timeline, the Kind filter chips (an outline in the ink, filled when selected), the Kind tiles on the History Event form, the front page's founding-year numeral, and in Discord the accent of each History Event in `/codex history`. A Kind ink is a dot, a label, an outline, a selected chip or a selected tile, never the ground of a card or a chapter.

Ink type on every part and Kind fill clears 9.3:1 or more; each ink as type or a mark clears 9.3:1 on `background`, 8.6:1 on `card` and 7.9:1 on `muted`.

The Fun Facts wall is a corkboard of index cards: each card in the Fun Facts ink with ink type, ruled like an index card (a 1px ink line at 13% every 28px, starting 46px down, under "No. 42" in Anton and the date in label type over a 2px ink rule), a strip of paper tape across its top, and a slight tilt picked from the Fun Fact's id so it never moves between visits. The Fun Fact reads in Barlow 500 at 17px on the rules, mentions as linked member names with a 55% ink underline; the foot holds "by Name" in label type, an ink "Read the story" chip when the Fun Fact tells a Lore Entry's story, and underlined Edit and Delete for whoever may.

**The Part Ink Is the Part Rule.** A part ink means that part of the Club Codex and nothing else. Club History parchment shares its hex with Milestone parchment on purpose: they never meet as different meanings, because the timeline uses Kind inks only and the part inks never appear on it.

**The Kind Ink Is the Kind Rule.** Kind inks appear only where a History Event shows its Kind.

**The Fill Carries Ink Type Rule.** Every part-ink and Kind-ink fill (door, spine, index card, See also band, selected chip, selected tile) carries `background` ink type, body copy included (a door's body at ink 82%, its small labels at ink 70%). Paper type never sits on these fills. On ink grounds the inks are type, rules and marks. Yellow is still yours (Add, Save changes, the picked spine's ring, the lit mention row, focus and the caret), signal orange is still only Delete, and masthead red is still "you are here": no Codex ink borrows red, violet, yellow or orange. Fun Facts pink sits near `news-announcements` and `rarity-ultra`, and Staff lagoon near the Journal ink lagoon and `news-emulation`; they never share a surface, so neither is misread, and one is never reused for the other.

#### Panel inks (Dashboard Panels only)
Each Dashboard Panel on the dashboard has an ink of its own, so a member finds a panel by colour once they know their page. A Mine and a Club panel of one subject share one ink (Now Playing, Latest Achievements, Recent Completions), and Challenge Activity and Challenge Runs share the Challenges teal. The inks live on the dashboard's panels only and never leave them. They are a panel's 4px top rule, its "See all" link and small marks inside it (the Feedback Board's upvote figure), never a fill behind type and never a panel's ground. Each clears 8:1 as type on `card`.
- **Latest News** (panel-news) pink, **Now Playing** (panel-now-playing) sky, **Upcoming Releases** (panel-releases) lime, **Latest Achievements** (panel-achievements) periwinkle, **Challenge Activity and Challenge Runs** (panel-challenges) teal, **Recent Completions** (panel-completions) mint, **Backlog Pick** (panel-backlog) umber, **Latest Reviews** (panel-reviews) steel, **Game Journals** (panel-journals) coral, **Open Giveaways** (panel-giveaways) aqua, **Feedback Board** (panel-feedback) wheat, **Codex fact** (panel-codex) Fun Facts pink, **Upcoming Birthdays** (panel-birthdays) parchment.
- **New** (panel-new) mint: the "New" stamp on a panel added since the member last opened edit mode, in edit mode's Hidden tray and on Edit dashboard. Ink type on it; never a panel's rule.

**The Panel Ink Is the Panel Rule.** A panel ink names a panel and nothing else, so the inks stay off masthead red, feature violet, highlighter yellow and signal orange. Inside a panel the content keeps its own colours: a news thumbnail's foot bar is its News Category's ink, a Challenge event wears its Challenge's tint, an Unlock its Rarity ink, and the Codex fact is a Fun Facts index card. Those are content (the department's colour travelling with it), not decoration; yellow is still hover and focus, red is still "you are here".

#### Giveaway inks (giveaways surfaces only)
Each platform family's key is wrapped in its own ribbon ink, so a member finds their platform's presents by colour. The inks live on the giveaways surfaces only (/giveaways, /giveaways/claimed, /giveaways/donate) and are held as hex in `lib/giveaways.ts`. Every one carries ink type.
- **Steam** sky (#66c0f4), **GOG** parchment (#e8d9b0), **Epic** paper (#f4f4f0), **PlayStation** blue (#4677e6), **Xbox** green (#5fd08a), **Switch** pink (#ff4fa3), **Other** grey (#b9b9b2).
- **Ribbon:** the ink as a ribbon and bow tied round a cover, and as a platform chip's fill.
- **Gift paper:** the ink printed with soft ink stripes (135deg, ink at 9%, 14px bands; the `gift-paper` utility reading `--p`): the envelopes, the stacked boxes behind a many-key present, the platform tabs' swatches, the letter's torn top strip and a coverless game's wrapping.
- **Paper** (foreground) is the label and the letter: ink type, ink rules, fields and choices in ink.

**The Ribbon Is the Platform Rule.** A giveaway ink names a platform family and nothing else, and the inks stay off masthead red and feature violet. Highlighter yellow stays the member's own call: Claim and Donate only, never a ribbon.

### Typography

**Display Font:** Anton (with Impact, sans-serif), loaded at weight 400 only
**Body Font:** Barlow (with system-ui), 400-700 with italic
**Label Font:** Barlow Condensed, 500-800

**Character:** Anton is a caps-only poster face that does the shouting: headlines, numerals and stats. Barlow Condensed in tracked caps is the magazine's furniture: nav, chips, buttons, meta. Barlow carries the reading. Numerals are tabular everywhere (`font-variant-numeric: tabular-nums` on body).

#### Hierarchy
- **Numeral** (Anton 400, 5.75rem, line-height 0.8, -0.01em): the monumental round number on a cover, a ledger row or a previous-rounds strip; the counts that head profile shelves; the days-left clock. Set in the track's ink where a track owns it.
- **Display** (Anton 400 caps, 3.75rem phone to 5.75rem desktop, line-height 0.9): a single winner's cover headline (capped at 11ch) and the hero names on game and member banners.
- **Headline** (Anton 400 caps, 3rem to 3.75rem): page titles (`PageHeader`), sitting on a 2px paper rule with a count beside them.
- **Title** (Anton 400 caps, 1.875rem): section headings inside a page (`SectionHeading`), also on a 2px paper rule; feature-card and panel titles run 1.45-2rem.
- **Body** (Barlow 400, 1rem, about 1.5): blurbs and reviews, measure 48-68ch (65ch for page descriptions). Review headings lean on Barlow italic.
- **Label** (Barlow Condensed 700-800 caps, 0.8-1.05rem, 0.06em tracking, 0.08em for meta): nav, buttons (0.95rem, 800), back links (0.84rem, 800, 0.07em), stats labels and links.
- **Chip** (Barlow Condensed 700 caps, 0.78rem, 0.06em tracking): fact and track chips.

#### Named Rules
**The Two-Line Headline Rule.** A game's title breaks at its subtitle colon ("Metaphor:" / "ReFantazio"). Without a colon it breaks before the last word, and a one-word title is all second line. The second line takes the track's accent: yellow for a GOTM winner, soft violet for an NR-GOTM winner, paper for everything else. Every page that sets a game's name as a headline uses this one rule.

**The Caps Are the Face Rule.** Anton and Barlow Condensed are always set in caps through the `font-headline` and `font-label` utilities. Anton never sets mixed case, and it never sets body text.

**The Earned Over Total Rule.** In the Achievement Hub a count reads as an Anton numeral with its total beside it in `faint-foreground` ("23 / 41"): a set header sets it at numeral scale, the binder index and club pages at 1.25-1.5rem. A member's Unlocks are the binder's monumental numeral (4.5rem to 5.25rem), with Completions, Masteries, Platinums and RA points as 2rem Anton over label captions. Slot numbers are two-digit Anton ("07").

### Layout

The app shell is a left sidebar (collapsible to icons; below `md` a tab bar along the foot of the screen takes its place) beside the page, with no top bar: each page's own heading says where you are. Content gutters are 16px on phones and 28px from `sm`, with 24px top padding (plus a phone's top safe-area inset). Content spans the area beside the sidebar up to one shared maximum of 120rem (the `--container-page` token, `max-w-page`) and centers past it; the frame owns that width, so pages don't set their own outer width. Full-bleed banners (game hero, game strip, review banner) use the `bleed` utility to break out of the frame to the full width beside the sidebar. Only limits that serve one piece of content (a reading measure, a diagram, a podium, a small callout) cap their own width. Departments stack 40px apart. Grids use 20px gaps; tight clusters (chips, links) use 6-8px.

The dashboard is a two-column issue from `lg`: the cover story fills the flexible column and a 23rem right rail holds the NR feature over the yellow round panel. The previous-rounds strip runs below. The member's Dashboard Panels follow under "Around the club", carrying the same grid on: wide panels in the flexible column, compact ones in the 23rem rail, each column in the member's order. Below `lg` everything stacks, the panels in the member's order.

**The Empty Track Rule.** A track with no winner gives its space away rather than apologising for it. On the dashboard, with no NR-GOTM the yellow round panel takes the whole right column at full height and lists the latest nominations. With no GOTM, the NR-GOTM is promoted to the cover in violet, with one small "No Game of the Month this round" note under the numeral. In the GOTM history ledger, where rows must align, an absent track keeps its column as a dashed `border-strong` box with a short muted label. Under a title search, that box stays silent, because absence there means "no match".

**The Multi-Winner Rule.** Co-winners share one cover, never a carousel. Two winners split it (1.42fr / 1fr). Three put a tall lead panel beside two stacked panels (1.3fr / 1fr). The lead carries the numeral, a paper "N winners" tag and every outbound link, and the narrow panels keep two links. Each winner gets a square letter tile (A, B, C) in its track's ink, and titles step down by panel size. The NR rail does the same: one winner is a feature card, and two or three are a ranked list of covers with A/B/C letters. Side-by-side panels reserve equal blurb height so their stats and actions sit level.

**The Make Room Rule.** Anything a member puts in order moves one way, everywhere (pick B, 2026-11-25): the item itself is grabbed, with no handle on covers. A row carries a faint grip at its start that shows on hover or focus as a cue only. A lifted copy follows the pointer at 106% with a soft drop shadow. The item's place stays behind as a hatched gap (yellow at 12% in 135deg stripes inside a 1.5px yellow inset line), and the other items slide aside around it (200ms, `motion-safe`). Across sections (a Franchise's Mainline, Spin-offs and Add-ons) the gap jumps into the section under the pointer, which takes a 2px yellow outline 6px out. A mouse drags past 5px, so a plain click still opens the item. Touch is a 250ms press and hold. The keyboard lifts with Space (the item rings yellow), moves with the arrows across sections, drops with Space or Enter and puts back with Escape, with a live region reading out the place ("Final Fantasy VI, 3 of 8 in Mainline"). Never arrow buttons, lift bars or drop lines.

**The Open Binder Rule.** A member's achievements open as a binder: a rule-coloured cover with 4px corners and a deep object lift, holding two `card` pages. From `xl` it is a 25rem left page (the member, their totals, Linked Accounts and four rarest Unlocks), a 30px gutter of rings, and the index page. Filter tabs (status, then one per Linked Account's Provider) sit on the binder's top edge, and each index row's game-tint tab sticks out past the binder's right edge. Below `xl` the binder closes to one page with the member first and the index below.

**The Spread Rule.** A set page is a two-page spread: from `xl` the left page (1.7fr) holds the view (Checklist, Rarity or Timeline) and the right page (at least 20rem) holds the picked Achievement's details over the Rarity tally, sticky near the top of the screen. The pages meet at a shadowed gutter. Game-tint view tabs sit on the spread's top edge. On phones the spread closes to one page and the details open under the picked item.

**The Day Band Rule.** The hub runs newest first in UTC day bands headed as the News page's used to be: an Anton day, its date and Unlock count, a 2px `border-strong` rule to the edge (the News page dropped its day bands for Catch-up; the hub keeps them). Each band is a column of rows on hairlines, one per member and set, every Unlock an equal frame; no rail and no Highlights view.

**The Catch-up Rule.** The News page (`/news`) opens on Catch-up. Under the masthead (NEWS with "Updated 12 min ago" in label type, then the search, the Categories control and Mark all seen on the rule) run two link tabs in Anton, **Catch-up** and **Shelves**, the open one in paper over a 3px masthead red bar on a hairline. The hero band follows: from `lg` an 18.75rem count column beside the hero art, at least 23.25rem tall; on a phone the count stacks above the art. The count is the number of News Items new since the member's News Mark in Anton (about 9.4rem) with "New" in highlighter yellow under it, "since Tuesday, 21:40" in label type, and at the column's foot a 14px bar split by News Category ink (flex by count, 2px gaps, Rumours hatched and dashed) over a two-column legend of ink squares, short names and counts. With nothing new, or no News Mark yet, "All caught up" in Anton takes the count's place over "Nothing new since..." or "New items are marked from your next visit", and the newest item stays the hero. The mosaic of up to nine further new items follows (see News tile), then a label-type "Seen" between 2px `border-strong` rules, with "+N more new · Show all" (yellow underline) on its left while the mosaic holds new items back, over the Seen items and numbered pagination; later pages hold the Seen items alone. Show all (`?since=`) lists every new item in the mosaic's grammar under an Anton "23 new" section heading with "Back to Catch-up". A small label-type "Days and times in UTC" closes the page.

**The Shelves Rule.** The Shelves tab (`/news/shelves`) is always the member's default view; its search and Categories control lead to Catch-up. Under the same masthead and tabs runs the lead row: the three newest News Items across the shelves as art under the hero's scrim, 1.5fr, 1fr and 1fr from `lg` (the first wider and its headline larger), the first spanning two columns over the other two in a medium column, and stacked on a phone. Each wears the tag at its top left and the headline (Barlow 600) and meta line (site · when · poster) at its foot. Then one shelf per News Category the member follows, in News Category order (see News shelf). A closing line on a `border` hairline names the switched-off categories ("Not shelved: Rumours & Leaks and General, switched off by you.") with an underlined Settings link. With every category switched off the tab is one dashed note pointing to Settings; with no news at all, the Catch-up empty note. "Days and times in UTC" closes the page, and the tab follows the News Feed Stamp like Catch-up.

### Elevation & Depth

The system is flat with tonal layering: ink, then `card` for panels, then `muted` for wells. Depth on art surfaces comes from black legibility scrims over full-bleed key art, never from glow. Shadows are soft, black and directional, and they appear only on objects that physically sit on the page: the starburst, a dealt pick card, a member avatar, the lifted cover in a filmstrip, a notice slip, the /join panel.

#### Shadow Vocabulary
- **Stamp shadow** (`drop-shadow(0 6px 14px rgba(0,0,0,0.45))`): the starburst.
- **Object lift** (`box-shadow: 0 12px 30px rgb(0 0 0 / 0.5)` up to `0 24px 60px rgb(0 0 0 / 0.6)`): dealt cards, covers lifted in a reel, the banner avatar, the covers dealt on a /join slide and a notice slip; the /join panel takes the top end.
- **Type-on-art shadow** (`text-shadow: 0 1px 8px rgb(0 0 0 / 0.85)`): small labels sitting directly on key art.
- **Inset ring** (`box-shadow: inset 0 0 0 1-2px <`border-strong` | `faint-foreground` | highlight>`): strokes without layout shift; yellow marks a selection, including the current option in the hub's controls and the picked Achievement in a set view.
- **Die-cut rest** (`0 3px 6px rgb(0 0 0 / 0.45)`, up to `0 8px 16px rgb(0 0 0 / 0.55)` at larger sizes): an unlocked icon sitting on its slot, fanned icons and pinned Highlights. The foil stamp and an odds tag take the stamp shadow's soft drop.
- **Gutter shade** (`inset ±18-22px 0 22-26px -14 to -20px rgb(0 0 0 / 0.7)`): binder and spread pages darken into the gutter where they meet.
- **Tab lift** (`4px 4px 10px rgb(0 0 0 / 0.45)`): an index row's tint tab standing proud of the binder's edge.

#### Named Rules
**The Scrim Not Glow Rule.** Key art is darkened from where the type sits (from the left for a single cover, from the foot for split panels) with ink gradients (`rgb(11 11 13 / 0.96 to 0.15)`). Art is never faded into a coloured gradient, and nothing glows.

### Shapes

The form language is hard rectangles. Chips and tags take 2px (`rounded.xs`). Buttons, inputs, covers and nav items take about 2.4px (`rounded.sm`). Panels and covers take about 3.2px (`rounded.md`), all from a 0.25rem base radius. The only round forms are avatars, status dots and the About page's status chip, a pill (owner pick). Covers carry a 1px inset paper outline at 12% so dark art holds its edge on ink. Headings sit on a 2px solid paper rule. Spines on profile shelves have slightly uneven, stable heights so a shelf never reads as a bar chart.

**The Die-Cut Rule.** Achievement icons are die-cut objects, so they alone round to 6px (`rounded.die-cut`). The ring frame around a tile on a game's club page follows the cut at 7-8px. Everything else in the Achievement Hub keeps the hard rectangle: chips and stamps at 2px, tabs and tint bands at about 3.2px, the binder cover at 4px. Its round forms are the slot dots, the member ring dots, the PSN tier dot and avatars.

**The Hand-Placed Rule.** Objects that sit on the page rest at a tilt and pages stay square. An unlocked icon takes a stable tilt from its id (within ±1.5deg) and straightens on hover. A foil stamp is pressed at -8deg, an odds tag at 6deg, a day tape at about 1deg alternating, and a hand of fanned icons leans by position. A notice slip is pinned at -2deg, and the covers dealt on a /join slide lean at -2deg, 1.5deg, -1deg and 2deg by position. A hidden tile is sealed by a diagonal band in the game tint, and a day tape has torn edges.

### Components

#### Buttons
Blunt, label-voiced and loud.
- **Shape:** near-square (rounded.sm), 36px tall, 14px side padding, Barlow Condensed 800 caps at 0.95rem, with a 16px icon at the inline end ("View game →") or inline start.
- **Primary (default):** masthead red with white type. It is for GOTM actions only; on hover it drops to 85% red. The one exception is "Read the full Patch" on the Patch card (the owner's call, 2026-11-26): the club's own news of itself takes the masthead ink, as the wordmark does.
- **Highlight:** yellow with ink type, for calls to action (nominate, vote).
- **Claim:** the highlight button with its leading edge torn, square, for Claim on the giveaways shelf only (see Giveaways).
- **NR:** violet with white type, for NR-GOTM actions.
- **Paper:** a paper block with ink type, for Game of the Year actions on /goty (its Award's ink is paper); on hover it drops to 85%.
- **On a yellow panel:** ink with paper type for the main action, and an ink-outlined transparent button beside it (the Inverse and Inverse outline variants).
- **Inverse:** the page ground as fill on a light object (the yellow panel, a notice slip): ink with paper type, dropping to 85% on hover, with an ink focus ring.
- **Inverse outline:** the second action beside it: transparent with a 1.5px inset stroke in the object's own type colour (ink on yellow) and a 10% wash of it on hover.
- **Outline:** a 1px `faint-foreground`/60 stroke, transparent, paper type; on hover the stroke goes paper and the fill `muted`.
- **Link:** paper type with a 2px red underline offset 4px; it turns yellow on hover.
- **Destructive outline:** a signal-orange stroke with orange type on transparent; on hover a 10% orange wash. It is the button that opens a destructive action's confirm (Delete, Reset votes, Close now).
- **Destructive solid:** signal orange with orange-ink type; on hover it drops to 85%. It is the confirmed destructive action, after the typed-word confirm. Destructive never uses masthead red.
- **Destructive ghost:** a ghost action that removes something; its icon turns signal orange on hover.
- **Overlay:** the outline button sitting on art (a banner, a cover reel), over a 70% ink ground.
- **Selected:** the chosen one of a row of outline buttons (aria-pressed): a paper block with ink type.
- **Done:** an action already taken, standing where its button was (the Santa's "Picked" with a check): the outline's look at full strength, inert.
- **Focus / Active:** a yellow focus ring (3px at 50%); pressing nudges the button down 1px. Outbound text links ("Reddit ↗") are small label-voice links in `dim-foreground` that turn yellow on hover.

#### Chips
- **Style:** 24px tall, 2px corners, 8px padding, chip type. The neutral chip (year, platform, studio, role) is paper at 8% with `dim-foreground` text.
- **Tones:** gotm (red/white), nr (violet/white) and highlight (yellow/ink, for "Your pick" and badges). Only a track's own fact wears its ink. The Badge primitive carries them as `tone`, with inverse (paper/ink), outline (a 1.5px `dim-foreground` stroke), secondary (`muted`), destructive, the four Rarity inks and foil.
- **Preview badge (staff only):** a Preview Feature's pages carry the highlight chip reading "Preview" beside the page title (or leading the header's chip row on a banner), so staff never mistake a Preview page for a Live one. Members never see a Preview Feature, so never the badge.

#### Cards / Containers
- **Corner Style:** rounded.md.
- **Background:** `card` on ink, with an optional 1px rule border. A track is marked by a 3-4px bar in its ink: the NR feature card's top edge, and the foot of a pick's art.
- **Internal Padding:** 16-28px (20px on narrow panels, 28px on the cover from `sm`).
- **Empty states:** a dashed `border-strong` border with a short muted line ("Nothing in progress right now.").
- **Card primitive:** default (`card` with a rule), paper (no rule), active (the yellow rule of the panel being edited or picked) and cover (art in a CardCover under a CardScrim that fades the foot to ink).

#### Inputs / Fields
- **Style:** 36px, `card` fill, 1px rule (or `border-strong`) stroke, rounded.sm, a muted 16px leading icon, and a muted placeholder.
- **Focus:** the stroke shifts to `faint-foreground` (a quick search: a member's Completed list) or yellow with a soft yellow ring (editors). The caret is yellow.
- **Input variants:** inset (an ink field set into an `card` panel), destructive (the armed typed-word confirm: an orange stroke and ring) and inverse (a pale yellow field with ink type on the yellow panel), and paper (a 1.5px ink keyline on transparent, for fields on a paper card such as the giveaways' donate label).

#### Navigation
- **Sidebar:** the wordmark in Anton ("The **RPG** Club", with RPG in red), then Dashboard, a **Pinned** heading over the member's Pinned Pages (saved per member in the API; a member who never changed them has the club default: Voting, Games, Members, News; pages the viewer isn't shown are left out but kept), and a **Browse** heading over the group rows **Play**, **Games**, **Club** and **Staff** (staff only). The headings are label-type caps at 0.78rem in `faint-foreground`, 38px tall with the caps on the baseline. Rows are 40px tall, label type at 1.05rem in `dim-foreground` with 18px line icons. Hover fills `muted`. The active item is solid masthead red with white bold type. Voting is named for the round's phase (Nominations or Voting) and carries a yellow Open badge while a round is open; for staff, a Preview Feature's item carries a "Preview" badge of the same size in the same slot (clipped on the icon rail, where the tooltip says it). Pages for Features the viewer isn't shown are left out, and so is a group left empty.
- **Phone tab bar:** below `md` the sidebar is gone and a 62px bar of Ink 2 with a rule above it runs along the foot of the screen, over the system's own safe area: Home, Play, Games, Club, and last You, the account menu (groups the viewer isn't shown are left out; Staff has no tab and lives in the account menu). A tab is a 20px icon over its name in label caps at 0.75rem, `dim-foreground` going paper; the tab holding the current page is paper under a 3px masthead-red bar on the bar's top edge. A group's tab pops up a card above the bar (the dropdown card): the group's name in Anton at 1.75rem over the 2px paper rule, then its pages as entries, each an icon, its name in label caps, its Open badge, and its one-line note in `faint-foreground`; the current entry is solid masthead red. No pinning on phones. Page content keeps clear of the bar.
- **Round button:** the tab bar's middle is an 84px yellow burst (the starburst's outline, set at -6deg with its soft drop shadow) standing 28px proud of the bar: "Round open" in label caps over "Nominate" or "Vote" in Anton while the round is open, linking to the round; "This month" over "GOTM" between rounds, linking to GOTM history. A press sinks it to 95%. Hidden with Voting & GOTM.
- **Phone account tab:** the tab bar's last tab is "You", the member's 22px avatar over its name. The avatar, ringed 1.5px in `border-strong` and yellow while open, pops up a card above the bar: the avatar and name in Anton over the 2px paper rule with the @handle under it, Your profile, Settings and About as entries with notes, a Staff heading over the staff tools the member's role can use, and Sign out in signal orange.
- **Sidebar group rows:** one 40px line: icon, name, then on the right the current page's name (label type at 0.875rem, paper) when the viewer is on an unpinned page of that group, which also takes a 3px masthead-red marker in the gutter to the row's left, and a faint chevron that nudges 2px right on hover. Play carries an 8px yellow dot on its icon's corner while the round is open. No page counts.
- **Sidebar drill-in:** a group row slides the sidebar sideways (the main view and the group's view sit side by side; 320ms, `cubic-bezier(0.2,0.8,0.2,1)`, the hidden view fades and is inert; reduced motion snaps). The group's view opens with an "All sections" back link (label caps at 0.8rem, faint going paper, its arrow nudging left), the group's name in Anton at 1.6rem uppercase over the 2px paper rule, then its pages as entries: an icon, the name in label type (paper, yellow on hover), and a one-line note in `faint-foreground` at 0.78rem, truncated. The current entry is solid masthead red with white type. The sidebar stays in the group while the member moves between its pages, returns to the main view when they land elsewhere, and a page load always starts on the main view. Esc or the back link returns; focus moves to the back link on the way in and to the group's row on the way out.
- **Sidebar pinning:** in a group's view each entry carries a 14px pin on a 26px square at its right, invisible until the entry is hovered or holds keyboard focus: `faint-foreground` to pin, yellow while pinned, white on the red current entry, paper on a `border` square under the pointer; with badges beside the name it drops to the note's line. Pinned rows carry a pin-off icon in the same place to unpin. A new pin goes to the bottom of the list. At 6 the pin is disabled and its tooltip says "Pinned list full (6). Unpin one first."; nothing is dropped. The list changes at once and saves behind; a failed save springs back and a Notice Slip ("Not saved") over the foot of the sidebar's content says "Couldn't save your Pinned Pages", leaving after a few seconds or on its cross. A member with nothing pinned sees "Pin pages from any group." in one faint line. No pin controls on the icon rail or its slide-out panel. On touchscreens (no hover) the pins are gone: a long press (500ms, a short vibration where supported) on an entry or a Pinned row opens a small dropdown menu under the row, the page's name as its label over "Pin to sidebar" or "Unpin"; at 6 "Pin to sidebar" is disabled with the full-list message in faint type under it. A tap still follows the link.
- **Sidebar icon rail:** the collapse control sits beside the wordmark and the logo expands the sidebar again; the choice is remembered (the `sidebar_state` cookie, read on the server so a page load draws it as left). The rail is 3.5rem wide and nothing moves when it collapses or expands: the 40px logo, the 18px row icons (centered on the rail, 28px from its edge), the 40px rows, the 38px headings and the footer (About, Settings and the 48px account row with its avatar) keep their positions, and the rows simply clip their labels and badges. The Pinned and Browse headings keep their height as a 1px `sidebar-border` rule 12px above their foot. Pinned Pages show as icons with the page's name (and Preview mark) in a tooltip; the group rows keep the red marker and Play's yellow dot. A group's icon slides its view out in a 19.5rem panel beside the rail (Ink 2, a rule on its right edge, a soft black shadow cast to the right, 260ms with the site's ease from 14px to the left; reduced motion snaps) over a scrim of the ground at 60%, without the back link: the group's name on the 2px paper rule and its entries, badges included. Focus moves to its first entry. Picking a page, Esc (which hands focus back to the group's icon), the group's icon again, or a click or focus outside closes it. No pin controls on the rail.
- **Back link (www#164):** the signed-in app has no top bar and no trail. A nested page (a game's Reviews, a member's lists, a Staff desk tool, a Challenge, a Codex part) carries one small back link above its title (`BackLink`, the Button's back variant): a 14px arrow and the parent page's name in label caps at 0.84rem, 800, 0.07em tracking, `dim-foreground` underlined 2px in masthead red at a 4px offset, yellow on hover. On phones it is the 20px arrow alone in paper, a 32px target named "Back to <parent>". On a key-art banner (the game hero, the game strip, the review banner, the Challenge banner) it sits on the banner's top-left in paper (back-on-art), on a phone on a translucent ink square. Top-level pages (Dashboard, Games, Members, ...) have none.

#### Cover Story (signature)
Full-bleed key art under an ink scrim, with the monumental round numeral in the track's ink, "Round N / Month Year" beside it, then the two-line headline, fact chips, a three-line blurb, the club's stats (Anton numerals over label-type captions, the first in the track's accent: playing, cleared, reviews), the track button and outbound links. Art scales to 1.03 on hover over 700ms (`cubic-bezier(0.2,0.8,0.2,1)`).

#### Winner Starburst (signature)
A 26-point SVG burst set at a tilt (default -9deg, never square), lettered in Anton. The GOTM burst is yellow with ink type ("Game / of the / Month"). The NR burst is violet with white type ("Non-RPG / Game of / the Month"). At badge scale on grids it reads "GOTM". It appears only on GOTM and NR-GOTM winners and on a GOTY Vote Award's winner, including a Game of the Year that never won a month. On the game hero an Award turns the burst into a rosette (design www#191, option B): two ribbon tails hang under the burst in the Award's ink (GOTM red, NR violet, paper for Game of the Year) with a tilted band naming the Award and its year in label caps and Anton ("GOTM of the Year 2026", "NR-GOTM of the Year 2026"). A track's Award hangs off that track's own burst; Game of the Year gets its own paper burst with ink type ("Game / of the / Year") whose band carries the year alone. Two rosettes overlap at the hero's top right, the second a step lower; every rosette links to /goty. It stamps in once per page (480ms, `cubic-bezier(0.16,1,0.3,1)`, from 1.5x scale and 14deg off-tilt), and repeated bursts in a grid are `still`. Reduced motion skips the stamp.

#### GOTY Vote page (/goty)
Design pick C "Awards Night" (www#191, built in www#192): a ceremony, one Award at a time. Each Award has an ink: GOTM of the Year red, NR-GOTM of the Year violet, Game of the Year paper (no new colour).
- **Banner:** full-bleed, the year's GOTM and NR-GOTM winners as a tilted (-4deg) wall of covers behind an ink scrim from the left; "GOTY Vote" over the year in Anton (5.75rem, 3.6rem on phones), the clock (a yellow Anton figure, what it counts in label caps, when it ends in faint type), then the schedule from the year's own 1 January ("1 Jan 2026 / The year so far") to the runoff: a 2px line filled in paper up to now, a tick per step (date in label caps over its name, alternate ticks dropped lower so close steps don't collide; phones keep the first three dates) and the 3px masthead-red "Now" marker. No reminder steps.
- **Award envelopes:** the three Awards as tabs (the Tabs `envelope` variant): ink-2 cards topped by a 4px rule in the Award's ink, the name and a figure in Anton ("2/6", the "/6" faded), a status in label caps; the open one is a paper card with ink type and a paper diamond pointing at its ballot.
- **Year So Far (upcoming, www#198):** until nominations open the envelopes hold the Year So Far, opening on Game of the Year: GOTM and NR-GOTM of the Year count "N winners so far", Game of the Year "N releases played". Under the open one, a dim line says what the games are (the track winners become that Award's ballot; the club releases are not nominations, and nominations open on the vote's real date), then a grid of smaller ballot covers (three across on phones, 150px columns up) with the title in Anton and, under it, the round line for a winner or an Anton figure over "members played" for a release, never a Vote button. Nothing yet is a dashed `border-strong` box ("No release from this year played yet."). Below, "How it works" (`SectionHeading`, the vote's name at its right): the three Awards on hairline rules, each name in its label ink, beside the real dates as label-caps steps with right-set times, then three rules ("3 nominations each", "The vote cap", "Runoffs") with Anton heads. Every date there carries its year ("Fri 1 Jan 2027, 12:00 AM ET"), since the section is read months ahead.
- **Ballot:** the rule line beside the viewer's votes as yellow ticks against the cap, the Notice Slip when a vote at the cap drops the oldest, then big covers footed in the Award's ink (ringed in it once voted, with a Voted chip), the title in Anton, a faint label-caps line under it ("Nominated by ..." for Game of the Year; where a GOTM / NR-GOTM of the Year candidate won, "Round 50 · January", or "Rounds 51 + 59 · Feb, Oct" for two wins), the count once counts show, and the Award's button (red, violet or paper). A "Next: <Award>" outline button closes it.
- **Nominating:** "Your three" dealt as tilted cards (-2, 1.5, -1deg) with the object lift, an open slot a dashed yellow outline with its number; the search in a yellow-edged ink-2 panel, ineligible games greyed with the reason; then every nomination as a wall of covers with the nominators' stacked avatars. No nomination reasons anywhere.
- **Uncontested / runoff / decided:** an uncontested Award is its cover beside an outline "Uncontested" chip and its headline; the face-off and uncontested headlines carry the same round line as the ballot; a runoff is a face-off (the tied covers either side of "4 / Tied / 4"); each decided Award is a cover story (art under the scrim, the "<Award> <year>" chip, the two-line headline with the Award's accent, the figure in Anton, then the round line for a track Award) beside its tally in bars of its ink, voters behind a disclosure. A decided vote stays current for 30 days (www#199): under its cover stories, "<next year> so far" (`SectionHeading`, the next vote's name at its right) holds next year's Year So Far in the same envelopes, without its own banner or How it works.
- **Winners by year:** a row per decided year but the one on the stage, the year in Anton beside its three Awards (cover, Award name in its label ink, title, how it won, the final tally behind a disclosure); an Award not given is a dashed box.

#### Round Panel / Voting Strip
The club's open business in yellow: the "Round N / Nominations | Voting | Results" headline in Anton, a monumental days-left count, one line of status, and ink-on-yellow actions. When tall, it lists the latest five nominations, each with a 2px-cornered GOTM or NR tag. The /voting strip uses the same yellow, with a clock column and one slot per track for the member's own nomination or votes.

#### Notice Slip
The one way the site says "that didn't work". A paper slip with ink type at 2px corners, pinned at -2deg with the object lift: one Anton line, one plain sentence in ink at 75% (bold words in full ink), and optionally an Inverse action ("Try again") and a dismiss cross in its top corner that drops the notice from the address. It is an alert when the page opens on a failure, a status otherwise. The caller places it; the slip owns its look.
- **Front page cover:** over the cover art at `xl` and up; below `xl` it sits between the masthead and the pitch, and the GOTM burst steps aside rather than be cut by it.
- **Flat hero:** above the two track plates.
- **/join panel:** on the panel's top edge with the reason, in flow, so it pushes the panel down rather than covering "Pull up a chair.".

#### Misprint (not found and error pages)
A page that is missing or broke is a misprint of the issue. Down its gutter runs the stub of a torn-out page: `card` paper with a fibrous `border-strong` lip, its shape two tiling raster masks in `components/misprint`, and a dotted stitch line. A running head ("The RPG Club / Page 404", or "/ Misprint") sits over the headline in Anton ("This page was torn out.", "This page didn't print."), with the page's folio (404, 500) set huge in `muted` behind it. Beside it the letters page's note is pinned at -2deg with a strip of tape and the object lift: paper with ink type, the reader's letter in Barlow italic signed "You, just now" with the address tried, then "The editor replies" over a 2px ink rule, with Try again as the Inverse button on an error and the error's reference in small print. Under the headline, "Continued on" jump lines lead back: one ruled row per page (Dashboard, Games, Members, GOTM history, leaving out pages a Member's Features hide; the front page for a Visitor), label caps going yellow on hover, a red arrow. On phones the stub narrows and the note drops between the headline and the rows. A Member sees it inside the shell; a Visitor in the public frame (not found) or the bare wordmark frame (error).

#### Join Panel and Cover Slideshow (/join)
- **Join Panel:** a yellow panel with ink type and the object lift, pinned on the right over the slideshow from `lg` (under it on smaller screens) and never moving with it. The Anton "Pull up a chair.", one line of why, then two numbered steps on a 2px ink rule (monumental Anton numerals): Open the invite (Inverse) and Continue (Inverse outline).
- **Cover Slideshow:** six full-height slides that crossfade about every 7s under a row of labelled ticks; the running tick fills in masthead red as its "you are here". The pause control comes first in tab order and is drawn last; hovering or focusing the slideshow holds it. Under reduced motion it never advances and has no pause control. On phones the ticks drop their labels and the current label shows above with an "n / 6" neutral chip.
- **Slides:** the first two are this month's winners as cover stories with their starbursts, or flat track plates (a rounded.md plate in the track's ink with its name in Anton and one line), the same plates as the front page's flat hero. The other four set a feature in Anton on ink over a fan of real recent winners' covers seated on the slide's foot at their hand-placed tilts. No counts, no member data, and /join never uses "issue" or "edition" words.

#### Game Cover (image fallback)
Box art at 3:4 with rounded.sm and a 1px paper/12 inset outline. When a game has no art, the cover is an `muted` block with the title set in Anton caps in `faint-foreground`, centred. It is never an empty grey rectangle or a stand-in image. Cover stories without art fall back to their ink scrim on black and keep their full typographic layout. The landing marquee renders only with real winners' art and shows nothing rather than stand-ins.

#### Shelves and Spines (profile)
Lists not being read are a bookcase. Each shelf has a monumental count and an Anton title on the left, and closed spines with titles set sideways on the right. Favorites ranked 1-3 stand on a podium (first in the middle and highest); rank 4 and lower sit level on the shelf. Now Playing sits above the case as open books, face-on. Game hours (spec api#457): the banner carries the member's Playtime as a 2rem Anton figure beside the Completed count; each shelf prints its Playtime total (Anton, "Playtime" in label type) under its blurb, then a two-way sort in label type (the shelf's own order, Most played), the current one set ink on paper. Most played swaps each spine's head tag for its hours and drops the podium. A lifted spine (hover, focus, or a first tap on phones; a second tap opens the game) hangs a paper tag at -2deg with the object lift: the hours in Anton, then the title and a date or platform. Now Playing books carry the hours in a top-right ink tag with a 25% paper inset ring ("180 h | Playthrough 14 h"). Spine heights stay decorative and never encode hours.

#### Achievement Icon (die-cut, signature)
An Achievement's icon as a die-cut tile resting in its slot, at four sizes (40, 56, 80 and 128px; the edge is 3px, 5px at the largest). It is decorative: its name is always set beside it.
- **Unlocked:** the art on `muted` inside a die-cut edge in its Rarity ink (`faint-foreground` when the Provider gives no Rarity), at its stable tilt, with the die-cut rest shadow. The Unlock behind a Platinum, Mastery or Completion takes a foil edge instead. A PSN trophy carries a corner dot in its tier's metal (foil for Platinum), and a RetroAchievements hardcore Unlock carries a small paper "HC" tag. Without art the tile fills with the game tint and shows the slot number in Anton in the tint's contrast colour.
- **Locked:** the empty slot, a 1.5px dashed `border-strong` outline with the two-digit slot number in Anton in the game tint at 60%.
- **Hidden:** a sealed `muted` tile with a `border-strong` stroke, crossed by a diagonal band in the game tint, with an Anton "?" and, at large sizes, a "Hidden" label. Its name stays blurred until the viewer reveals it.

#### Foil Stamp
A Completion, Mastery or Platinum lettered in Anton ink on foil, pressed at -8deg with an inset ink outline and the stamp shadow, at three sizes. It sits on the corner of a set's title band, at the end of a binder index row, and over a Highlight.

#### Rarity Chip and Provider Chip
Both are solid chips at the chip scale with ink type (20px tall at the small size). The Rarity chip reads "Ultra rare · 2.1%", adding a hardcore figure where RetroAchievements has one. Below the chip, Rarity is printed in label type as "2.1% of players". The Provider chip reads the Provider ("RA", "Steam", "PSN" in tight rows). As a Linked Account chip it carries the member's name on that Provider in Barlow.

#### Game Tint: Spine, Band and Tabs
- **Spine:** a 10-14px tint strip down the left edge of a set's page or a hub card.
- **Band:** a solid tint block behind a game's title, in Anton set in the tint's contrast colour. It is the set page's masthead at 2.5-4rem, sitting on the 2px paper rule, and a 1.45rem link on hub cards.
- **Tabs:** the set page's view tabs (Checklist, Rarity, Timeline) sit on the spread's edge. The current tab is a taller tint tab, and the others are `card` tabs in `faint-foreground` that go `muted` on hover. The binder's index rows each carry a tint tab past the binder edge, numbered from `xl`.

#### Binder
- **Totals:** the left page's monumental Unlocks numeral and a four-column row of secondary counts.
- **Index row:** the two-digit row number in the tint, the set's title in Anton (it turns yellow on hover), a short Provider chip, then earned / total and a foil stamp once complete, or the percentage. A strip of 7px slot dots runs beneath: earned dots in the tint first, the rest dashed `faint-foreground`.
- **Filter tabs:** status tabs are `muted`, and the current one is `card` with a 2px paper top edge, carrying its count. Provider tabs are solid in their colour. Once one is picked, the others drop in height.
- **Rings:** 4 to 12 metal rings down the gutter from `xl`.

#### Achievement Frame (hub, game page, dashboard)
The remake's atom (2026-11-24, round ach2: the Contact Sheet): an Achievement as a plain square frame, its art on `muted` inside a 1px `border` ring with 2px corners, at 34px (dashboard), 52px (hub) and 96px (hover cards); on the game page's sheet it fills its column. No tilt, no Rarity edge, no foil, no stamp: nothing in a run is singled out, Highlights included. A missing one is the frame on the ink ground with its art (the locked art when the Provider has one) at 30% and greyscale. A hidden one the viewer hasn't unlocked is sealed with an Anton "?". Without art, a `faint-foreground` trophy. Hover or focus lays the yellow outline on it and opens its card.
- **Hover card:** the 96px frame beside the name (Barlow 600) and the description in `dim-foreground`, then a ruled foot in label type: the Provider's square and its own facts ("Platinum trophy · PlayStation", "25 points · RetroAchievements", "Steam"; a Completion or Mastery Unlock names itself first), then "15.2% of players" (RetroAchievements' hardcore figure for a hardcore Unlock, marked "(hardcore)"). The game page adds who in the club has it (see Achievements section).
- **Tick strip:** a set's progress as an 8px strip of cells, one per Achievement in set order (sets past 60 fold into 60 cells): lit `dim-foreground` where had, a 1px `border-strong` outline where not.

#### Hub
- **Page:** the PageHeader, then the Provider chips on their own line ("All" plus a solid chip per Provider; the current one ringed yellow). The feed runs in UTC day bands (The Day Band Rule): an Anton day, its date and Unlock count in `faint-foreground` label type, a 2px `border-strong` rule out to the edge. Pagination and "Days and times in UTC" close the page.
- **Row:** one member's day in one set, on 1px hairlines: their 28px avatar, name in extra-bold label type and the set's title beside its Provider square in a 15rem column; then every Unlock of that day as an equal 52px frame, wrapping; the UTC time of the latest at the right. Past 60 Unlocks a last "+N" frame leads to the member's set page. On phones the frames drop under the member.

#### Achievements section (game page)
The game page's last section, one service at a time, everything switching in place (the service and set mirrored into `?ach=` and `?ach_set=`).
- **Heading:** the SectionHeading (with the set's Achievement count only when one service has the game; the chips carry it otherwise); its action slot holds the service chips (solid in their Provider colour when current, with the yellow inset ring; a 1.5px stroke in their colour otherwise; the Tabs `provider-chip` variant), a set switch when a service has several lists (PS4, PS5), and Club / Me (chip tabs, the current one ringed yellow). Me is offered once the viewer holds anything in the set, and opens by default.
- **Progress:** "You: 31 of 54 · 57%" (or "The club: …") in Anton at 1.6rem, the percent in `faint-foreground`, beside the tick strip; under it the set's club members' avatars and "6 members have this set · 2 completed".
- **Filters:** All / Unlocked / Missing on the left, Set / Rarity on the right, as chip tabs. No labels before them.
- **Sheet:** square frames filling their columns, three to nine across by the section's width (about 110px, so 64px Provider art never scales past about twice its size) (hover and focus outline the frame, not its caption), each with an edge line (its number in its Rarity ink, its Rarity, then "not yet" in Me or "n/N" club holders in Club), its name and one line of description. Three rows show; "Show all N" in the heading-action voice opens the rest in place. A frame's hover card adds "4 of 9 club members with this set have it", the holders' avatars and names, and "Still missing" with the rest faded.

#### News hero
The newest new News Item filling the hero band: its art (or the ink panel) under a scrim that runs from clear to `background` at the foot, a yellow "NEW" flag in label type at the top right while it is new, and at the foot the tag, the headline in Barlow 600 (about 2.2rem, 1.6rem on a phone) linking to the outside page in a new tab with an up-right arrow, the site's description when there is no comment, the meta line ("YouTube · 12 min ago · posted by Kestrel") and the member's comment in italic `dim-foreground`.

#### News tile
One News Item in a Catch-up mosaic (new, or Seen without the new dot), an `card` box at rounded.md on a 1px `border` hairline, sized by what it carries: art + description a large tile (two columns by two rows of the six-column grid), art + headline a normal one (two columns), a comment alone a small quote tile, and no art a small ink panel. The mosaic is six columns with 146px rows and 10px gaps in a wide column, two columns in a medium one and one on a phone (container widths). Tiles are placed in reading order with no holes: one that would leave a hole shrinks to fit, and the last row's last tile widens to close it.
- **Art tiles:** the art fills the tile under a scrim, with the tag, the headline (Barlow 600, 1.35rem on a large tile, 1.02rem otherwise, three lines at most), the description (large only) and the meta line at the foot. Art scales to 1.03 on hover over 700ms, behind `motion-safe`.
- **Quote tile:** a 3px top edge in the category's ink (dashed for Rumours), a large Anton opening quote in the ink, the comment in italic paper, then "Juniper on **the headline**" linking out.
- **Ink panel (no art, and every art fallback):** a 160deg wash of the category's ink from 30% to 8%, with the site's initial in Anton at 25% of the ink in the top right. It sits under every image, so art still loading shows the panel, and an image that fails moves to the next frame and then leaves the panel; a broken image never leaves a hole.
- **Tag:** a 22px chip on `background` at 75% with paper label type, the category's short name (the part before " & ") beside an 8px ink square (dashed for Rumours).
- **Meta line:** label type in `dim-foreground`: site · when · poster, the poster linking to their profile when a member. "when" reads "now", "12 min ago", "3 h ago", "Tue 21:40" within the week, then the date.
- **New dot:** a 9px highlighter yellow dot in the top right, ringed 3px in `background`.
- **Images:** outside images load straight from their own address with no referrer, never through the image optimiser.

#### News shelf
One News Category on the Shelves tab. Its head is a 10px ink square, the category's name in label caps (800, about 1.2rem, 0.08em tracking), an "N today" chip (label type on a 1px `border-strong` stroke, posted today in UTC), a `border` hairline to the right and "See all" with a chevron (Catch-up filtered to the category, yellow on hover). Under it the category's newest items (ten) run as a sideways row of 236px cards with 16px gaps and scroll-snap on every width, no scrollbar drawn:
- **Card:** 16:9 art at rounded.md on a 1px `border` inset hairline (the ink panel under it, as on a News tile) over a 3px foot bar in the category's ink, dashed for Rumours; then the headline (Barlow 600, 0.95rem, two lines, linking out in a new tab) and the meta line, site · when, without the poster. No new dot: Shelves does not read the News Mark.
- **Arrows (from `md`):** round paper buttons (the Button's scroll variant: `foreground` disc, `background` chevron, a soft drop, yellow on hover) centred on the art at each end, named "Earlier in ..." and "More in ...". They move the row by the whole cards in view, smoothly unless the member asks for reduced motion. An arrow with nothing more to scroll is hidden and leaves the tab order, and focus on it moves to the other arrow. Phones swipe; no arrows.
- **Empty category:** a short dashed note ("Nothing posted in Industry yet.") instead of the row.

#### Seen items
The News Items already seen, under the Seen rule, set as the same mosaic as the new items (see News tile): the same tile sizes, art, scrims, tags and meta, thirty to a page, without the yellow new dot. The Seen rule is the only thing that tells new from seen. A category view (a chosen category, or a shelf's See all) is the same Catch-up, so its earlier items are tiles too.

#### News Categories control
The masthead's Categories control and the News page's filter: an outline button with up to four ink squares of the categories in view and "Categories · All" (or the number chosen) in label type, opening a `card` popover. Inside, a label-type "News Categories" in `faint-foreground` over 38px rows on rule hairlines. Each row is a toggle button (`aria-pressed`): a 16px ink square (dashed for Rumours), the category's name in label type at 0.9rem, and on the right its count for the current search in `faint-foreground`, or "hidden by you" for a category the member switched off in settings until it is chosen. A square is filled while its category is in the view (chosen, or, with nothing chosen, not switched off) and outlined in its ink otherwise, with the name dropping to `faint-foreground`. While a category is chosen, a "Show all categories" link (label type, `dim-foreground`, 2px red underline) sits at the foot. The "Search news titles" field sits beside the control (the input style, a clear X while a search is on; Enter searches). Choosing, searching and clearing go through the page address without scrolling (leaving Show all for Catch-up), and the tools dim while the page loads. When a filter or search finds nothing, the empty state names what was asked ("Nothing in Industry matches "zelda".") and offers "Clear filters".

#### Challenges (Challenges surfaces only)
- **Flyer:** a Challenge on the index's dotted pinboard (1px `foreground` dots at 6% on a 22px grid): a rounded.md card filled with its tint and set in paper type, at a stable tilt within ±1.4deg from its id (halved on phones) with the object lift, straightening on hover or focus (200ms, `motion-safe`). Top to bottom: an ink label (the Format's square, its name, "Always Open" or the Season), the name in Anton at 2.5rem (two lines), the Format's picture (a fan of three Pool covers, a row of up to twenty year slots filled for the viewer's Cleared years, or Secret Santa's paper name tag), three lines of description, a foot rule with the Host's mark and the Run count, and the viewer's own Run as an ink chip ("Your Run · 35 of 39 Cleared"). The whole card is the link (its title stretches over it). A Closed flyer mixes its tint 35% into `muted`, desaturates its covers and carries a paper tape with its opening date; a hidden one is taped "Hidden" for staff and its Host.
- **Billboard:** up to two Open Challenges with a clock running (a Seasonal one inside its Season, an Assignment Edition in sign-up or picking), nearest deadline first, side by side above the board. A straight flyer at double width with a heavier lift (`0 18px 40px rgb(0 0 0 / 0.55)`): the name at 3.6rem and the description on the left, the days-left numeral at 7rem with its caption and a larger Format picture on the right, and a full-width foot with the Host, Runs, Finished and the viewer's Run, whose Pool bar is in the tint's hi. On phones the numeral moves under the label.
- **Challenge banner:** full bleed, 330px (260px on phones). The key art (the Challenge's, else a Pool game's) over the tint fill under the left-hand ink scrim; without art the Format's picture sits in the tint. The tint chip ("Season 2026 · 22 Sep – 20 Dec", "Always Open", "Closed · opens 22 Sep 2027") and a neutral chip with the Format square, the two-line Anton headline with its second line in the tint's hi, and the numbers on an ink plate at 80%: days left in the hi, then Runs and Finished in paper.
- **View switch:** the section heading that switches the Challenge page's views: Anton words at 1.875rem with their counts on the 2px paper rule, the current one paper over a 4px underline in the tint's hi, the others `faint-foreground`. A Pool Challenge may add a third word, Proposals, with a highlight badge counting what waits for the viewer (www#172 fills it). The view is in the address.
- **Run card:** a `card` panel per member's Run: their mark and name in Anton, a "You" highlight chip and the 2px yellow inset ring on the viewer's own card, the score at 3rem with the target in `faint-foreground`, Cleared covers then In Progress covers on a dashed paper outline, a bar with a segment per game to Clear (at most twenty) filled in the tint's hi, and when it started or ended. A Pool Run scores its Core Games ("9 / 14" over a small "Core" label) and swaps the bar for two labelled bars, Core x/y and Optional a/N, each with its count in Anton; once the member Clears more Optional Games than the target, a `faint-foreground` line lists them all ("Optional Cleared: ... · 1 more than needed"). A Finished Run is stamped "Finished" in the tint's hi at -5deg; an Abandoned or Expired one fades to 75% and lists last.
- **Run actions:** the viewer's Run action sits at the right of the view switch's rule: Start a Run (or Start a new Run) in yellow, the signal-orange outline Abandon your Run while it is Active, or Start a Run disabled beside why ("Opens 22 Sep"). The viewer's own ended Run card carries a small signal-orange outline trash button to delete it. Abandon and Delete ask first in the confirm dialog (signal orange solid). A refusal shows the API's own words in a notice slip under the switch rule; on a flyer or billboard, Start a Run sits above the card's stretched link and a refusal pins a small paper slip under it. Member marks show the member's picture when there is one, their initials on dim paper until it loads or when it can't (the Avatar's member-mark variant).
- **Run stamps (profile):** a member's Runs as a sheet of stamps under the "Runs" heading. A stamp is a perforated edge (10px, `background` holes on a 16px repeat) around its panel at a stable tilt within ±1.3deg from the Run's id (halved on phones), with the object lift; the whole stamp links to the Challenge. Current Runs are large landscape stamps, three across, nearest deadline first, on a `border-strong` edge: a `card` panel inset 2px in the tint's hi, the Format square and name, the name in the hi at 2.125rem, the score at 4rem, a bar in the hi (not for Slots, which may carry a "Caught Up" mark in the hi), the when-line in `dim-foreground`, and the In Progress (dashed) or Assigned cover at 78px. A Secret Santa sign-up waiting for its draw stands among them reading "Signed up". Past Runs are small portrait (4:5) stamps on a paper edge beside a monumental count, newest outcome first: Finished in the solid tint with paper type, Expired in the tint mixed 30% into `muted` with `dim-foreground`, Abandoned plain `muted` with `faint-foreground`, each postmarked in Anton at -12deg (ink on paper at 88% for Finished, outlines otherwise). On the member's own profile an Abandoned stamp carries the trash button on its top edge (shown on hover or focus, always on touch). More than three current Runs fold behind a stamp-sized "+N more" tile (the Button's stamp-more variant); more than ten past ones behind "Show all N".
- **Pool wall:** two walls under their own Anton headings on a hairline rule, Core Games ("14 · every Run Clears all of them", the segmented filter All / Played by the club / Not played yet at the right) then Optional Games ("12 · Clear any 2", what feeds them at the right: "From the Final Fantasy Franchise and the Final Fantasy VII Series"). The covers at 3:4 (ten across at the widest, three on phones); under each cover, the marks of members who Cleared it (solid) or have it In Progress (a paper ring); the viewer's games carry the yellow ring, unplayed ones sit at 50%, and an Optional Game carries a paper "New" tag for 14 days after it joined or "Added" when picked by hand, at the bottom left. Forty to a wall until "Show all"; the games left out are named under it beside the key.
- **Rule sentence (form):** the rules as one sentence in Barlow 500 at 2.375rem (1.5rem on phones) in `dim-foreground` on a `card` panel, each setting a word in paper 600 over a 3px `border-strong` underline with a muted chevron or calendar (the Button's rule-word variant). The open word takes a yellow underline on a 10% yellow wash and its control opens beneath the panel with a muted help line beside it; an invalid word is underlined in signal orange; once the rules are locked the words are plain `dim-foreground` with a lock, under a dashed notice. A Pool reads "Clear every Core Game and [2 Optional Games], ..." (the Optional target stays open with Runs); its sources are set in the Pool editor.
- **Format cards and Pool editor (form):** the Format as three choice cards (Anton name beside its ink square, one line under it, the yellow inset ring when chosen). The Pool editor (www#170, pick 8) sits under the sentence: "The Pool" on the 2px paper rule with "14 Core · 12 Optional", a game search with an "Add as Core | Optional" toggle, then two sections stacked with clear air between them, Core on a 2px rule in the tint's hi ("Every Run must Clear all of these.") and Optional on the paper rule with the target stepper at the right ("Clear [- 2 +] of 12", the number signal orange once it passes the count, with the error under the heading), its source chips (Franchise, Series, a linked Game List), a dashed "+ Franchise or Series" opening the search in place, and the line that sources only add Optional Games. Each section is a cover wall (three across on phones, ten at the widest): a Core cover is ringed 2px in the tint's hi, and under every cover sits a three-way switch (the Button's pool-switch and pool-switch-core variants: Core, Optional, x; 32px tall on phones, 24px from sm), the pressed segment filled with the tint's hi (Core) or paper (Optional) under ink type. Covers drag between the sections by the Make Room Rule (only the section changes; a section keeps its own order). "New" and "Added" are paper tags. Left out sits under both as outline buttons ("Final Fantasy XI · Put back"). With Runs only the Format and schedule lock, under a dashed notice that says the Pool stays editable. A new Challenge's editor wears cobalt until the API gives it its tint.
- **Slots Run matrix (Challenge page):** a Slots Challenge's page swaps the view switch and Run cards for a `card` panel and a timeline. The panel's head is the label "Your Run · from 1988" over the score at 4.5rem (the target in `faint-foreground`), the summary in the label voice ("Cleared · 1 In Progress · 4 open years"), and at the right the yellow Pick a past Game Completion (with Counts past play) and the outline Move a game; a Caught Up or Finished Run is stamped in the tint's hi at -6deg. Under it a decade label column (Anton, `faint-foreground`) and ten columns ·0 to ·9: a Cleared year is its 3:4 cover with the year in Anton at the top left and a paper "Past" or "Moved" tag at the top right; an open year is a dashed `border-strong` tile with the year in Anton in the tint's hi and a small prompt ("Pick a past game", "Opened 1 Jan", or the In Progress game that fits it, whose tile's dash turns the tint's hi); years still to come are dashed `border` ghosts. Tiles are the Button's pool-tile frames. Under 480px a Cleared year drops its cover to its two digits on the tint fill. A tapped lane (`?run=<member>`) swaps in that member's Run, read-only, with their 56px mark, name in Anton and Back to your Run; an ended Run of yours fades its matrix to 75% and carries Delete. A refusal or a new Run's notice shows in a notice slip at the panel's top.
- **Runs timeline (Slots):** "Other Runs" on the 2px paper rule, a year axis labelled every 5 years, and a lane per member: mark, name and "from 1994", a cell per year (paper Cleared, a `border-strong` outline open, the tint's hi stripes where an In Progress game fits, nothing before their first year, whose cell takes a 2px ring in the tint's hi), the score in Anton with "Caught Up" in the tint's hi, and an arrow. Hover lifts to `muted`, the selected lane sits on `card` with the yellow inset ring and a yellow arrow. Eight lanes, then "Show all". On phones the name column drops to the mark.
- **Year ruler (form):** a Slots Challenge's range under its sentence, on a `card` panel: a tick every 2 years (labelled every 10) from 1970 to now, the range a paper band at 12% inside a paper hairline, and two handles (paper bars with a `card` halo, yellow while dragged or focused; the Slider's year-ruler tone), each labelled with its sentence word in the label voice, yellow while that word is open.
- **Edition page (Secret Santa):** an Assignment Challenge's page follows its Edition through sign-up, picking, the reveal and the end. The banner's chip names the Edition ("Edition 2026") beside a "Hosted by the club" chip, its picture is twelve small advent doors (the last one open), and its numerals follow the phase (days to sign up and signed up; days to pick and drawn or picked; Finished and In Progress; Finished and Expired). Under the rules (told from the Edition's calendar, with an outline Edition switcher at the right) runs the December strip: a tile per day from the draw to the reveal in Anton on `card`, the three key days in holly with ink type and holly captions, the days gone at holly 18% and today in a paper ring while the Edition runs; on phones it scrolls sideways to today or the next key day. Then the advent doors (3:4, up to six across by the column's width, three on phones) beside a 300px `card` side panel (above them on phones). A shut door is dark holly (the tint mixed 55% into `background`) with a 2px tinsel edge, its number in Anton tinsel and the member's name in label type; while picking it carries a tinsel check seal once its Santa picked, or dims (tint 35%, tinsel 35%) while "Waiting" (only staff and the time after the deadline can tell). After the reveal each door opens on the game's cover with the name and the game under a short foot scrim, then "Random pick" where it was one and, once the Edition ends, "From Lore Keeper" (a random pick names its Santa on a second line), and a paper "Finished", outlined "In Progress" or muted "Expired" tag. The viewer's seat while they can join is the yellow door "Your door: sign up" with a soft yellow halo. The side panel holds the next date in label type, a 72px holly numeral, the viewer's own business in a yellow panel (Sign up / Leave, "You are a Santa · Pick for…" with the way to the pick page and a quiet "Leave this Edition" that asks first, "Your game · See your Run" after the reveal), a dashed panel when their backlog is under 5, a notice slip for a refusal or for being left out, and muted context lines. When the Edition ends, the Santa circle sits in the panel: every member's mark round a 260px ring in draw order (the viewer's with the yellow ring), an arrow inside from each Santa to the member they picked for (holly where that Run Finished, mute paper otherwise, dashed for a random pick) drawing in once over 600ms (`motion-safe`), the count of Santas at the centre, a key, "Your Santa was …" and the way to the next Edition.
- **Santa pick page (private):** a drawn Santa's page for their recipient while picks are open. The header carries the holly Edition chip and a "Private" chip with a lock, "Pick for Loot Hoarder" at page scale on the 2px paper rule, and at the right the days left to pick as a 72px holly numeral over "days · picks due Tue 15 Dec"; under the rule an eye-off icon with the privacy line, then "To help you choose" in label type with the recipient's top platform and genres in `dim-foreground`. The deal card (460px from a 56rem column) shows one game of the eligible backlog over its key art (the tint without art) under the scrim from the left: the position in label type ("04 / 14 · from Loot Hoarder's backlog"), the two-line headline in Anton (96px for a short line, stepping down with its longest line so it stays on two; a last word of two letters or fewer keeps the word before it, "Dragon Quest / XI S"), neutral year and platform chips, HowLongToBeat's time as an Anton line ("About 62 hours") over "To beat · HowLongToBeat", and the actions: yellow Pick this one (Pick this one instead once another game is picked), outline Next game, ghost Shuffle; on the picked game the Done button "Picked" and Keep looking. At the right the 220px cover leans at 3deg and the name tag hangs off it on a tinsel string: a 250px paper luggage tag at 4deg (clipped top corners, an ink eyelet ringed in tinsel, the object lift as a drop shadow), "To" in label type in `slip-muted-foreground`, the recipient in Anton, a dashed slot reading "Your pick goes here" in italic until a pick fills it with the small cover and title, and a holly gift icon with "From: your secret Santa"; a pick presses a holly "Picked" stamp onto the tag at -10deg (the burst stamp at 400ms, `motion-safe`, again when the pick moves). Under a 2px tinsel rule at 60% runs the reel, a listbox of every eligible game as a 64px cover (unseen at 55%, seen at 85%, the one showing at 74px in the yellow ring, a holly dot over the picked one) that scrolls sideways to the current one; then one `faint-foreground` note. While focus is inside the deal, ← → step, S shuffles and Enter on the reel picks; a sideways swipe across the card steps. Narrower than 56rem the card stacks: the cover, the tag below it, then the words with the actions full width. A refused pick shows the API's reason on a notice slip above the card; picks closed, nothing left to pick, or anyone who isn't the Edition's Santa get a notice slip with the way back to the Challenge.
- **Assignment calendar (form):** the Assignment sentence "Members sign up until [1 Dec], pick by [15 Dec] and see their game on [25 Dec]. They have until the next 25 Dec to Clear it.", each date a calendar word opening a day and month beneath it; "the next 25 Dec" is plain sentence text, not a word (the year to Clear always runs to the next reveal). Under it, on a `card` panel, the December preview (the month's 31 tiles, or the draw to the reveal for a calendar outside December) with the key days in holly, and the fixed backlog rule in `faint-foreground`; on phones the preview wraps into rows so every key day shows (the Edition page's strip scrolls instead).

#### Club Lore (Club Codex surfaces only)
- **The shelf (/codex/lore):** a page of Lore Entries as spines on a `card` panel, newest on the left, standing on a 16px `border-strong` board with the object lift. A spine is 74px wide for the shortest story up to 112px at 4000 characters, 440 to 520px tall from its id, in one of three bindings from its id (jade with ink type; `muted` with paper type under a 6px jade cap; paper with ink type): the title sideways in Anton reading bottom to top, a rule, the date at its precision in label type ("12 Aug 2020", "March 2019", "2021", "Undated") and the author's initials. The viewer's own carry a yellow "Yours" tag at -4deg; the picked spine lifts 22px with the yellow inset ring. The shelf is a listbox (click or arrow keys; the pick is kept as `?entry=`), and the picked Lore Entry slides out beside it in a 440px `card` with a 6px jade tab: date, the title in Anton at 2.5rem, the story's opening, up to three square images, the author and "See also N", and Read it. On phones the spines scale to 70% and scroll sideways inside the panel; the slide-out drops under it.
- **The Lore Entry spread (/codex/lore/<id>):** the title in Anton at 6rem (3rem on phones) with its second line, at least a third of the title, in Club Lore jade; the date pressed on as a jade stamp in a 2px inset outline at -6deg ("The night of", "That month", "That year"); "Told by" with the author on the byline. The story runs in a 600px column between two 250px margins: the opening paragraph at 1.375rem under a jade Anton drop cap, headings in Anton over a 44 by 3px jade bar, a quote as the pull quote between jade rules (its last paragraph the cite in label type), and a jade square after the last word. Mentions read as the members' current names, underlined in jade.
- **Taped photo:** a Lore Entry's image placed in its story hangs in a margin beside the block before it (alternating right, left, and never on the pull quote's side), on a paper mount with the object lift, tilted 2.5, -3, 3.5 or -2deg by its place in the gallery, under a strip of parchment tape (`codex-history` at 72%) counter-rotated at twice the tilt. Its caption is Barlow italic in ink, a leading time or a short lead before a colon set as a `codex-lore-print` label. It opens full size in a dialog. On phones photos stack under their paragraph at half the tilt.
- **The writing desk (/codex/lore/new and edit):** a manuscript sheet (`card`, 4px corners, a deep lift) with the shared editor's toolbar sticky across its top on `muted` (Mention a member last) and the plain-text count in Anton at its right ("812 of 4000", signal orange past the limit), the title written in place in Anton (the Textarea's headline variant), the author's byline, then the story; mentions are chips on paper at 10% and a placed photo is a small taped thumbnail with its caption field. Beside it a drawer of `muted` cards at slight tilts: Date (the date set big in Anton, a 4px strike and 45% grey over the parts the precision drops, over No date | Year | Month | Day) and Images (numbered pinned photos at 4:3, "After paragraph 3" or "Not in the story" in signal orange, Place at the caret, the dashed Add an image slot). Uploading photos wear an ink overlay with a running bar; a failed one keeps its slot outlined in signal orange with Retry and Remove. On phones the drawer drops under the sheet, flat, and Cancel and Save stick to the foot of the screen.

#### Club History (Club Codex surfaces only)
- **The timeline (/codex/history):** public, so it serves two frames: a Visitor gets the public top bar (the wordmark, Home and History with the current one underlined in masthead red, the outline Sign in with Discord and the yellow Join the Discord), a Member the app shell. Under the page header ("Club History", the count, the yellow Add a History Event for Admins and above) and a 70ch intro in `dim-foreground`, the tools row: a filter icon and the Kind chips (the Button's kind-chip variant: 26px label type outlined 1.5px in the Kind ink with ink-coloured type, the current one filled with ink type; "All" takes paper as its ink), and at the right the Oldest first | Newest first switcher; both live in the URL. Then a chapter per year on a 2px paper rule: the year in Anton at 7.5rem over its count in label type, the History Events beside it, and, when any has images, a 250px column of photos pinned up. A History Event is a line of its 10px Kind dot, the date without its year ("14 March", "June") in label type, or "Some time in 2016" in Barlow italic `dim-foreground` for a year-only date, and the Kind in its ink; then the title in Anton at 2.125rem, max 30ch, and the description in `dim-foreground` with mentions as the members' current names (linked for Members, plain for Visitors). Admins get a quiet Edit (quiet-link) and Delete (the Button's quiet-delete variant, signal orange label type) at the right of the date line, on hover or focus (always on touch screens). A year with nothing recorded between two chapters is one line on a hairline: the year in Anton at 2.5rem in `border-strong` and "Nothing recorded". On phones a chapter is one column, the year at 4.5rem with its count beside it, the photos a sideways row of mounts at 60% width and half the tilt; the Kind chips scroll on their own row over the switcher.
- **Pinned mount:** a History Event's image on a paper mount (8px, 10px at the foot, 2px corners) with the object lift (0 12px 30px), tilted -2.2 then 1.6deg alternating, under a 12px paper pin at the top centre ringed in `muted`.
- **The front-page band:** under the hero, while the Club Codex is Live (and not hidden by the Member's Feature Preference) and once there is a History Event: a 2px paper rule, then the year of the earliest History Event in Anton at 10.5rem in Founding rose, beside two fixed sentences at 1.25rem (42ch) and the outline Read the Club History. On phones the numeral sits above at 6.5rem and the button runs full width.
- **The History Event desk (/codex/history/new and edit):** the writing desk with its cards swapped: the sheet holds the title and an optional description (mentions as on the Lore desk, no photos placed, no byline); the drawer holds Kind (five 64px tiles, the Label's kind-tile variant around a hidden radio: outlined 1.5px in the Kind ink with its name in 10px label type in that ink, the checked one filled with ink type, lifted 4px, tilted -2deg with a 0 6px 14px lift), Date (Required, Year | Month | Day) and Images as a plain gallery (the pinned numbered photos without a place in the text).

#### Patch Notes
Patch Notes (/patch-notes, spec api#510) is the club's printed slips of what changed on the site and bot: the newest Patch lies on top in full and the older ones are stacked beneath it. It refuses the changelog's endless page of version headings, and it never draws Discord's look, though the card carries the same text and the same cut as the #patch-notes post. Public, it serves two frames as Club History does: a Visitor gets the public top bar, a Member the app shell (the sidebar's Club entry "Patch Notes", Lucide Sparkles).
- **The Patch card:** `card` at rounded.md with a 1px rule. Its head is "Patch" in 11px label type over the numeral in Anton at 2.875rem, beside the date in label type and the title in Anton caps at 1.625rem ("Patch 2" when it has none), all on a 2px paper rule. The text is Barlow at 15px in `dim-foreground`: section heads in label caps at 13px in paper, 7 by 2px dash bullets in `faint-foreground`, bold lead phrases in paper. A Patch over Discord's 4000 is cut at the last whole block or list item within 3997 and ends in "...", exactly where the post cuts. Under a 1px rule at the right, **"Read the full Patch →" is the solid masthead-red button, the named exception to the red rule** (Primary above). The editor's preview is this same component.
- **The Stack (/patch-notes):** the PATCH NOTES page header with "N Patches · newest 26 Nov" on its rule. In a 744px column the newest Patch card, then up to nine older Patches as full-width, left-aligned slips tucked 12px under the one above and stepping straight down: the number in Anton (dim), the title in Barlow 600 and the date in label type at the right; the first slip is `muted`, the rest `card`, each a link that lifts 2px with the object lift on hover or focus. The right column holds the **Versions** block (Site, API, Bot: one 1px-ruled row each, the name in Barlow 600 and the version in label type in `faint-foreground` at the right, under the same label-type heading on a 2px strong rule as the list) above the Patches list: every Patch as an Anton numeral at 2.75rem beside its title and day, the top card's Patch in the yellow selection ring. On phones the column follows the stack. At the page foot, on a 1px rule, the version line "site 1.4.2 · api 1.12.0" in label type in `faint-foreground`, underlined in `border-strong`, links to /patch-notes. The block shows only the versions that are set, and the block, the line and the running foot's versions are all absent until versioning starts.
- **The Patch page (/patch-notes/:n):** Cover's colours and The Insert's format. The cover band runs across the content column in `card` over a 2px paper rule: the back link, then the numeral in Anton at 10.5rem (6.5rem on phones) beside "Patch 4 / 26 November 2026" in label type and the title as two Anton lines (at 4.25rem), the second dim and holding at least a quarter of the letters; no counts on the cover. Below it a 268px left bar (Published and the date; New, Improved and Fixed each a label beside its Anton figure, under a 2px paper rule) stands behind a 2px paper vertical rule, beside the whole text at 68ch: Barlow 17px, the opening paragraph at 19px in paper, section heads in Anton on 2px paper rules, 7px square bullets. On phones the left bar is one row above the text. The running foot crosses the column on a strong rule: the previous Patch at the left ("← Patch 3 · GOTY season"), the next at the right or "Newest Patch" in `faint-foreground`, and between them every version in label type ("site 1.4.2 · api 1.12.0 · bot 2.9.1").
- **The NEW mark:** a Patch the member hasn't seen wears "NEW" as a 1px paper outline chip (Badge tone `new`: label caps at 800, 0.12em tracking, paper type, no fill) beside the card's date, after a slip's title and beside a list entry's day. While any Patch is unseen the sidebar's Patch Notes entry (and its Pinned row) and the Club group's row wear it too; on the icon rail it sits under the Club icon on the sidebar's fill (Badge tone `new-rail`, the same chip), and on phones it rides the Club tab's corner and Patch Notes' entry in the Club card. Opening /patch-notes or a Patch moves the member's mark to the newest Patch shown: the sidebar clears at once, the page's own chips stay for that visit. Visitors and members who hide Patch Notes see none.
- **Empty and failed:** a dashed `border-strong` slip ("No Patches yet...", "Couldn't load Patch Notes..."). A draft, an unknown number or a hidden Feature is the Misprint 404.

#### About
About (/about, spec api#535) is a plain public page, never a Feature: a Visitor gets the public frame (and always Monthly Issue), a Member the app shell. It is reached from the sidebar foot (About, Lucide Info, above Settings; fixed, never pinnable, its icon on the rail), the phone account card (after Your profile and Settings) and the landing footer (About in label type at its right).
- **Head:** the ABOUT page header with "Latest: Patch N" on its rule (linking to that Patch, only when the reader can open Patch Notes), and the intro line running the page's full width (`PageHeader wideDescription`; every other page keeps 65ch).
- **Open source repositories:** the first band, a section heading with "MIT License" in label type at its far right. Under it the three repos spread across the band (stacked on phones), each the 48px GitHub mark in paper and the repo name in Barlow 600 at 1.125rem, the pair turning yellow on hover; each links to the repo and shows its name and what it is in a tooltip (and its accessible name).
- **Site, API, Bot, Hosting and Original Data from:** five bands after the repos, each a section heading over its tools as 64px brand marks in their own colours (The Brand Marks Are Content Rule), spread across the band and wrapping on phones, with no names under them. Marks come from Simple Icons; Base UI, Plate, discordx (the X of its wordmark) and HowLongToBeat (its H) are drawn from their projects and Solid Queue is a Lucide glyph. Wide, short marks (IGDB, Rails, RetroAchievements, discord.js) are drawn larger so every mark reads about the same size. A mark lifts 4px and grows 10% on hover (motion-safe), links to the tool's own site, and shows its name in Barlow 600 over what it does for the club in a tooltip (and its accessible name). Site, API and Bot carry "ver. x.y.z" in label type in `faint-foreground` at the heading's far right, yellow on hover, linking to that version's GitHub Release; a repo without a version shows nothing there.
- **Service status:** Site, API and Bot (never Hosting or Original Data from) carry a status chip right after the title: a 10px dot and the state's word in label type in a 1px outlined pill (ring inset, `rounded-full`, 0.625rem by 0.125rem). Online is done green (word, ring and a filled dot), Offline `destructive` (signal orange), Unknown `faint-foreground` type on a `border-strong` ring with a hollow 2px dot. Its detail is a tooltip (the word in Barlow 600 over "Answered in 40 ms", "Last checked 12s ago", "Working on jobs, last checked 3 min ago", "Not checked since the API last started", "Can't tell while the API is down") and, with the word, its accessible name ("Online: Last checked 12s ago"); it takes focus with the yellow outline. The Site is always Online (it is serving the page), the API Online while `/up` answers within 3s, the Bot Online while it checked in within 60s or is still inside its claimed jobs' time, and Unknown while the API is down. The server checks at most once per 15 seconds for every reader. The page draws the status on the server, then re-reads it every 60 seconds through the website's `/api/about/status` while the tab is visible (a hidden tab asks nothing); after two failed re-reads in a row every chip reads Unknown ("Couldn't reach the site", "Couldn't refresh the status") until one gets through.
- **Developers:** the last section, one centred line in Anton (3rem, 2.25rem on phones, where it stacks): "Made by (avatar) merph518 & (avatar) Xer", the ampersand in `faint-foreground`, each avatar a 72px disc ringed yellow on hover; the role ("Bot Developer", "Web and API Developer") in a tooltip. Signed in, a name opens the member page with their Discord avatar; a Visitor gets the GitHub profile and avatar. Under it, for a reader who can open the Feedback Board, "Want to help, or found a bug? Tell us on the Feedback Board" in `dim-foreground`, the link in paper with a `border-strong` underline; a Visitor gets no line.

#### Review desk (writing a review)
Writing a review is proofing a sheet before it goes to print. Nothing on the page says so: the look carries it.
- **The desk (a review's own page, `?edit`):** a board of faint paper dots (paper at 5% every 18px) inside a rule. The sheet is a `card` page with a deep lift (`0 18px 40px` at 50%) and printer's crop marks just outside its corners. While the review is edited the page's own banner steps aside, so the game's art shows once.
- **The sheet's banner:** the game's key art across the top of the sheet (270px from `sm`), under the ink scrim from the foot and a lighter one from the top. Along its top edge, the game's name in label type, its pill (the track's chip, "GOTM · November 2026" or "NR-GOTM · March 2024"; for any other game the neutral chip with the year and up to three platforms) and the character count ("443 / 8,000"). At its foot the review's title written in place in Anton on the 2px paper rule. A game with no art keeps the same lines on an ink-3 band.
- **The toolbar:** the usual lucide icons in mute paper, sticky at the top of the screen once the banner scrolls away. A pressed tool's icon goes yellow and a yellow pencil ring is drawn round it (drawn on in 220ms; reduced motion shows it at once). The Codex's writing desk uses the same toolbar.
- **The story:** set exactly as the review page sets it (Barlow 1.06rem / 1.75 at 68ch, headings in condensed caps, the quote as the Anton pull quote between paper rules), so what is written is what is read. Only the spoiler differs while written: readable, under a yellow highlighter stroke at 22% with "spoiler" pencilled above it in yellow italic. Under a short story the sheet carries on as a faintly lined page (paper at 5% every 32px) that takes a click as "keep writing".
- **The notes:** in a 21rem margin from `lg`, sticky near the top of the screen so they stay beside a long review, two `muted` notes with a strip of paper tape and a slight tilt (-1deg and 0.5deg): **Overall** (the track's short name at the right; the score in Anton at 5.5rem inside a yellow pencil ring, then its ruler) and the **Scorecard** (Anton heading, What's this?, the template; one line per category: the name in label caps with its share under it, a small ruler, the score in Anton, "—" while unscored; the reorder, rename and remove tools show on hover or focus, always on touch; "Add a category" is one menu; the weights and the average under a strong rule). Twelve categories stay about 450px tall. Below `lg` the notes lie flat under the sheet.
- **The ruler (the slider's `ruler` variant):** a printer's ruler: ticks every 2 and longer every 10 in mute paper over a rule-coloured base band; the fill is a band in the track's ink (masthead red for GOTM, violet for NR-GOTM, paper for any other game); the thumb is a paper pointer on a 1px stem that goes yellow while dragged or focused. The small size serves the scorecard.
- **The quick review (a game page):** the same sheet, small, on the same board: no banner (the game page leads with its art) and no scorecard. The title in Anton at 1.9rem, the score in Anton at 3.4rem beside its ruler, the lettering tools, and the story.

#### Release Calendar
The /releases page (www#114) is a wall calendar over an agenda. Under the page header ("From today · N Upcoming Releases" at its right) a toolbar sets the grid's month in Anton between outline ‹ › buttons, then Today (the Selected paper block while the grid is on today's month, outline otherwise, since pressing it is how you get back), and at the right the month's count and the "Platforms:" select field. The month's vague Upcoming Releases sit in a `card` band above the grid, led by the dashed Date Precision chip and the period in label type ("Day TBA / November 2026"; a quarter or year in its last month). From `lg` the grid is seven rule-lined columns, Monday first, label-type weekdays on a `card` row; each day is a 132px cell with its Anton number and its entries (a 28px cover, a two-line title, small region chips with the platforms as one line of label type). Past days go `faint-foreground` with covers at 55% and region chips as outlines; today is outlined 2px in masthead red with its number underlined ("you are here"); the days either side of the month stay blank. Below `lg` the grid becomes 50px `card` tiles with a dot per entry (three at most) linking down to that day, over the month's days as a list. Under the grid runs every other Upcoming Release from today on, as agenda sections (`SectionHeading`, "5 Upcoming Releases · July to September"): a 104px date column (an Anton day over its weekday, or "Dec", "Q3", "2027", "TBA" over the dashed chip) beside 54px covers, titles, region chips followed by neutral platform chips, and "First released Sep 2025" in `faint-foreground` when the API names one. In today's month a red label-type "Today · Tue 17 Nov" rule runs out to the edge before the first day from today. The list never moves with the grid, so a past month shows only up top. A month with nothing, or a filter that leaves nothing, says so on a dashed `border-strong` slip laid over the grid (in the flow on phones), with "Show all platforms" and the months either side.

- **Hidden Platforms (api#427):** the "Platforms:" field opens a `card` popover in two parts. "Filter this visit" (a label-type title in `faint-foreground`) lists the calendar's platforms as checkbox rows that change the address at once; a row lights `muted` on hover, and its xs outline "Hide for good" (Lucide EyeOff) shows on hover or keyboard focus with a fine pointer, always on touch. Under a rule, "Hidden Platforms · never shown" lists the member's own in `faint-foreground` beside the EyeOff, each with an xs outline "Unhide", and a last ruled line says they also leave the Upcoming Releases panel, linking Settings. The field adds "· N hidden" in `faint-foreground`. Between the toolbar and the grid a ruled note (`border` hairlines above and below) reads "**2 platforms hidden:** PS4 and Xbox One." with a red-underlined "Show all" (for the visit, `show_hidden=1`, kept across months) and a label-type "Manage in Settings"; while Show all is on it reads "Showing **all platforms** for this visit." with "Hide PS4 and Xbox One again", and an Upcoming Release only on Hidden Platforms carries a small secondary "Hidden" chip. On /settings the same list nests under the Release Calendar row as News Categories nest under the News Hub: the intro line, one ruled row per platform (EyeOff, the name in label type, an sm outline "Unhide"), then a "Choose a platform" select beside an outline "Hide"; dimmed and inert while the Release Calendar is hidden.

#### Birthdays
A shared Birthday is the day and month only, never the year or age. Lucide Cake marks it everywhere, never an emoji.
- **Upcoming Birthdays panel (dashboard):** the `birthdays` Dashboard Panel in the rail (it replaced the ruled contents line under Previous rounds). One row per member in date order: their avatar, their name, and the day in `faint-foreground` label type at the right ("Tomorrow", "Sat 21 Nov"). Today's member is set in Anton with a paper "Today" chip carrying the cake. With nobody's Birthday in the next 30 days the panel shows its empty note.
- **Byline Birthday (profile banner):** the cake and "21 Nov" as the byline's last part, after a middot, never wrapping inside itself; on the day it reads "Birthday today" in `foreground`.
- **Birthday day tape (profile banner):** on the day, a paper day tape ("Birthday today · 18 Nov", label type on `foreground` at 95%) pinned across the banner's top-left corner at -1.2deg, running off the left edge with a torn right end and a drop shadow. On a phone it drops below the owner's Edit and Imports.
- **Share rows (/settings and the staff desk):** the settings switch row. Members get "Share my Birthday", dimmed and inert until the Birth Date has a day and month. On the staff desk the row reads "Shares their Birthday" and works one way: flipping it off opens a one-line confirm under the row (the question in `foreground`, a destructive-ghost "Stop sharing" and an outline "Keep it", which takes the focus), since only the member can turn it back on.

#### Roadmap (/roadmap)
The members' Roadmap (spec api#505, design pick 1 "Skill Tree", 2026-11-26) is a skill tree the club levels up, never a kanban board.
- **Header:** the page header "Roadmap" on its 2px rule, with "Want something? Ask on the Feedback Board →" as the heading link at its right.
- **Trunk:** a 4px `border-strong` line down the centre from `md`; on phones it runs 15px in from the left and every branch folds to its right.
- **Tier band:** each open Milestone, on the page ground so the trunk breaks behind it, centred from `md` and left-aligned on phones: the Anton name (1.875rem to 2.25rem), a label-type line in `dim-foreground` ("Next up" in paper on the first tier, then the date at its Date Precision or "TBA", then "3 of 5 ready" or "Nothing on it yet"), the optional blurb, and a 6px ready bar filled in done green (the Progress `tint` tone), up to 15rem wide.
- **Node:** a Roadmap Item as a `card` row with 3px corners and a 1.5px `border-strong` inset ring, branching off the trunk on a 2px connector (60px from `md`, odd nodes left of the trunk, even ones right; 22px on phones). A 34px square tile leads it: outlined in `border-strong` with a "+" while planned; filled done green with an ink tick, the ring and connector green too, once Shipped. The title is Barlow 600 over a `faint-foreground` blurb; in tiers after "Next up" the title drops to `dim-foreground` so later tiers recede (no opacity, so contrast holds). Area tags sit at its end.
- **Area tags:** separate Bot and Web chips (Badge tones `area-bot`, soft violet on a 25% violet wash, and `area-web`, yellow on a 12% yellow wash). An item for both wears both; there is no Both tag.
- **Already learned:** the Shipped shelf closes the trunk: a square `card` panel on a 2px paper top rule (44rem wide from `md`), "Already learned" in Anton, then each Reached Milestone newest first as a label-type "Shipped at Beta · Oct 2026" (the month it was Reached) with its item count, over its items as green-ticked titles in a wrapping row.
- **Empty:** with no Milestones at all, the dashed empty-state box ("No Milestones yet.").
- **Linked Feedback (www#233):** under a node's blurb, "2 Feedback" in label caps (the `quiet-link` Button, a chevron) opens a list on a 1px `border-strong` left rule: each title in `dim-foreground` semibold, linked to it pinned on the Feedback Board, over its kind and state in faint label type. Its presses never start a drag in edit mode.
- **Roadmap badge (design pick 3 "Pinned node", www#233):** a linked Feedback's card on the Feedback Board wears a Skill Tree node pinned to its top-right corner (14px above, 10px past the edge) at a 3deg tilt with the stamp shadow (0 6px 14px at 45%): a 20px square tile and "On the Roadmap" in faint label type over the Milestone name (or "Shipped") in paper. Planned: a 1.5px yellow ring on the badge and its tile. Shipped: a green ring and a filled green tile with an ink tick. It links to /roadmap and lifts 2px on hover. It is 9.5rem wide (the Milestone name truncates, the full line in its title) and the card's band pads its right side to match, so the upvote count stays clear; beside it the band's phase and GitHub issue wrap to two lines rather than truncate. No badge when the API sends no `roadmap`.
- **Item dialog's Linked Feedback:** a search field (title, or "#12") whose matches list under it as `result` rows (title, kind and state, and in yellow "On "<item>": linking moves it here" when another item holds it), over the linked list in a ruled box with an x to unlink each ("Moves here from "<item>" when you save" while it is still elsewhere). Saved with the dialog.

#### Settings tabs (/settings)
The member's settings (design pick "C, big type", 2026-11-23) open on the SETTINGS headline over a row of tabs: You, Features, Notifications, Your layout and, for staff, Staff. Each tab is its name in Anton (1.7rem, 1.4rem on a phone) with its state under it in label type in `faint-foreground` ("15 Mar · shared", "7 of 9 shown", "DMs on"), so a tab says what's in it before it's opened. Closed tabs rest in `faint-foreground`; the open one is `foreground` over a 3px masthead red bar on the row's 1px rule (the Red Is Also Here Rule). The `masthead` Tabs variant draws it (the shared MastheadTabs; the Staff desk uses the same row). A tab's state line may carry a tone: `foreground` for the club's live business ("Round 143 open"), yellow for edits not saved yet ("2 staged"), signal orange for a failure ("1 failed"); an empty one still holds its line so every name sits level. On a phone the row runs to the screen's edges, scrolls sideways and keeps the open tab in sight. The tab is kept in the URL (`?tab=you`; Features, the default, has none) and every panel stays mounted.
- **Panels:** the page's switch rows throughout. Features sets its switches in two columns from `lg`, then the News Hub's News Categories and the Release Calendar's Hidden Platforms side by side, each a section heading with its count. You sets the Birth Date beside "Who sees it": the Share my Birthday row over a three-line ledger (label-type who, dim what). Your layout always shows both rows; until the member makes one their own it reads "Following the club's" with no Reset.
- **News Category chips:** the `ink` Toggle variant. A chip is the category's ink square and its name in label type; on, it is ringed 2px in yellow (the member's own pick); off, it rests on a 1px strong rule in `faint-foreground`, struck through, its square at 45%. It saves on press like a switch, dims while saving and goes inert (45%) while the News Hub is hidden.

#### Game page (/games/:id)
A game's own cover story (design www#156, round 3), in a fixed order with no empty columns.
- **Hero:** the key art bleeds full width under the ink scrims. Its top line carries the way back ("← Games", back-on-art) at the left and Edit game (overlay, for those who may open the Game Edit page) at the right, both pinned to the banner's top edge; on a phone the back link is the arrow alone on a translucent ink square. The box cover sits beside the title block, centred on it and exactly as tall as it (headline to the blurb's last line, at 3:4; plain CSS, the grid's second column pass). The block is the two-line Anton headline (5rem; 2.3rem on a phone, beside an 84px cover), the chip row, and the blurb clamped to 3 lines with the IGDB link inline at its right. No hero stats.
- **Hero panel:** a translucent ink plate (background at 84%, 6px backdrop blur, 1px paper/10 inset) over the hero's foot: Time to beat · Playing now · Completed by · Discord threads (1.3 / 1 / 1 / 1.3) with hairlines between. Each opens on the same 34px head (Anton 1.3rem on a 1px strong rule), so titles and rules sit level; no counts. Time to beat is bars with times as "37 h" and the frameless reload icon at the head's right. The member blocks show everyone (30px avatars overlapping and wrapping, no "+N") and the latest one ("Tavi started 20 Nov", "Latest: Rowan, Oct 2025"). A block the viewer isn't shown, or threads the game doesn't have, leave the rest the width. On a phone the plate is two columns: Time to beat and the threads full rows, Playing now and Completed by sharing one.
- **Row 3:** Releases · Details · Alternate Versions (1 / 1.25 / 0.95 from `lg`; Alternate Versions only when the game has some), each on the 2px paper rule with its link at the heading's right end (the `rail-link` Button: label caps in `dim-foreground` underlined in GOTM red). Releases is a platform list: the platform's name centred against its lines of region chip and date; past dates grey, the next Release on a faint yellow band; "On the Release Calendar" at the heading. Details shows six facts with "All Details" opening the rest, led by the game's Franchises (each a link to its Franchise page: `foreground` semibold, underlined 2px in GOTM red) and its Series (IGDB's collection, plain text: a Series has no page; never labelled "collection").
- **Then, full width:** the GOTM ballot strip; the Featured Video (the YouTube player alone under its heading, no caption; absent when the game has none); Reviews (the crew strip); the Game Journal (the spread only as tall as its entries); Achievements. With Reviews off the order simply closes up.

#### Game Edit page (/games/:id/edit)
A staff tool (design www#156, round 3). A band bleeds across the top: the game's key art under an ink scrim, the way back ("Game page", label caps underlined in masthead red; the arrow alone on a phone), the cover (64px, 46px on a phone) beside the title in Anton, and the seven masthead tabs on the band's foot (the shared MastheadTabs, set into the band). Each tab holds one section, full width and dense: its name in Anton on a 2px paper rule, add, search and refresh controls at the rule's right. No helper lines. A Regular (or staff below Admin) gets Game Threads and Franchises.
- **Staged edits:** nothing saves until Save all. A staged field is the `staged` Input or Textarea variant (the field's look, ringed in yellow); a staged item carries a mark in label caps ("Edited" yellow outline, "Added" yellow, "Removing" signal-orange outline) with an Undo in the inline-link voice. A tab's state line reads "2 staged" in yellow (the `staged` tone), or "Didn't save" in signal orange.
- **Save bar:** sticky at the foot (above the phone's tab bar) while anything is staged: the count in yellow Anton, "unsaved changes" with the per-section breakdown, then Discard and Save all (highlight). A 2px yellow top edge; signal orange after a failed save.
- **A failed save:** a Notice Slip under the band ("1 saved, 1 failed"), and in each failed section a "Didn't save" mark beside its name and its error in a dashed signal-orange box; its edits stay staged.
- **Franchises tab (role lanes, design pick edit-lanes, www#207):** "N staged" in highlight label caps at the section rule's right. The Series line first (label, the name, and a quiet lock read as "Read only"; never where it came from). Then three lanes on 1px strong rules, each a 15rem left column (the lane name in Anton, 1.6rem, with its count in faint Anton, over a faint label-caps hint) and its Franchises: **Mainline in** ("A numbered game in the Franchise"), **Spin-off of** ("In the Franchise, outside its numbered run") and **Add-on of** ("DLC or an expansion of a game"). Each Franchise is a full-width context card (design pick edit-cards, www#208; the `LaneFranchise` item), stacked in the lane: a head row with its name in Anton (1.45rem), its game count in faint label caps ("31 games · 16 Mainline · 15 Spin-offs", "· N Add-ons" when it has some; "New Franchise" for one to make), the staged mark with its Undo, then at the right "Open Franchise" with an up-right arrow (label caps, underlined; a new tab, so staged edits survive), the Move menu (ghost, two arrows; "Move to <lane>") and a ghost "Unlink" (which drops a staged link). Below a hairline, its run in the lane's role: a label-caps line ("Mainline, by release", "Spin-offs, by release", "Add-ons of <parent>") with "Where <game> sits" (or "will land") at the right, then a strip of 3:4 covers over their years in faint label caps, the game's cover wider-set and ringed in yellow ("This game · 2024"), or ringed dashed where a staged link or move will land it ("Lands here · 2024"). At most six covers either side of the game, the rest folded into dashed "N earlier" / "N later" tiles; on a narrow card the strip scrolls sideways, opened on the game. While the run loads the count is a skeleton bar and the strip six skeleton covers; a failed read, or a Removing card, is the head row alone. A staged card has a yellow edge (55%) and a faint yellow head band; a Removing card is dashed and its name struck through in signal orange. An empty lane says so in faint text ("Not Mainline in any Franchise"). Each lane ends in its dashed `add` slot "Add"; opened, it drops to its own line as a yellow-ringed panel (640px at most) with the search (Esc closes), each result's outline xs button naming the lane's role ("+ Spin-off"), "Create a Franchise "<name>"", and Cancel; under the field come the game's **suggestions** (www#209): "Suggested for <lane>" in faint label caps (just "Suggested" when none fits the lane), then a row per Franchise (a library icon, its name in Anton, a reason chip in label caps with a yellow dot in a 1px `border-strong` ring: "Series matches", "3 Series games linked", "Title matches"; an Add-on suggestion adds "Add-on of <parent>" in faint text) with the lane's role button and an eye-off ghost that stops suggesting it for this game. Those whose likely role is the lane's come first on a `muted` band with the `highlight` button; the rest keep the outline one. Typing narrows them, and a suggested Franchise leaves the results below. A closed Add whose lane has suggestions of its role reads "Add · 1 suggested" (the count in highlight). No suggestions, or a failed read, leaves the plain search. An Add-on's parent is the game's: a game with a parent sits in Add-on of in every Franchise, under a "Parent game" line (the name, its mark and Undo, Change), and the other two lanes read "An Add-on sits in Add-on of". Adding in or moving to Add-on of without a parent asks "Which game is this an Add-on of?" in the same panel (a GameDB search; a game the API would refuse says why); adding in or moving to the other lanes clears the parent. API refusals show in the section's error box.

#### Franchise index (/franchises)
Members-only, part of GameDB with no Feature of its own (design pick: Wall of box sets with the shelf's paper tag, www#206). Ways in: Franchises in the sidebar's Games group (not pinnable until the API lists it), the phone's Games tab and "← Franchises" on a Franchise page.
- **Head:** the `PageHeader` "Franchises" with the club's count in label type, and New Franchise (outline, plus icon) for Regulars and above.
- **Tools:** "Find a Franchise", the `search` InputGroup at 46px (up to 26rem) with a "/" key cap at its right that focuses it from anywhere outside a field; then "Sort" in faint label caps beside the `outline` ToggleGroup (`lg`, joined): A–Z / Most games / Club plays. Search, letter, sort and page all live in the URL (`q`, `letter`, `sort`, `page`); a search and a letter replace each other, the sort survives both.
- **Letter rail:** "#" then A to Z, 24px label-caps squares in `dim-foreground`, the picked one a `highlight` block (press it again for every Franchise). From `lg` it runs down the wall's right edge (sticky); below that, across the top, scrolling sideways.
- **The wall:** box-set tiles, 2 across on a phone, 3 from `sm`, 4 from `lg`, 5 from `xl`, 6 from `2xl`. A tile is three fanned covers (the newest Mainline game standing in the middle at 51% of the tile, the next two at 39% leaning out ±6deg, hinged at the foot; each with the die-cut rest's `0 8px 16px` drop), the name in Anton (1.45rem, 1.2rem on a phone, one line) on a 2px paper rule, "24 Mainline · 33 Games · 12 Add-ons" in label caps (`dim-foreground`, wrapping only between parts), the years in `faint-foreground`, and where Franchise Progress is open to the viewer "You 9/16" in yellow beside a `highlight` Progress bar. A Franchise with no covers stands its name on an ink block in the middle.
- **Hover and focus:** the whole tile is the link. It lifts 6px, its name and middle cover take the yellow (a 2px outline 2px out), and it hangs the paper tag: a `foreground` card tilted -2deg with a punched hole at its left, the name in Anton 1.7rem, "16 Mainline · 15 Spin-offs · 8 Add-ons", a strip of its covers, then "You 9/16" on an `inverse` bar and the years (the Club plays instead of the bar when there's no Progress). Keyboard focus shows it too (a 2px yellow outline round the tile). It swings in from -6deg over 200ms; with reduced motion it only fades, and nothing lifts. Phones don't hang it.
- **States:** the wall loads under box-set skeletons (route and Suspense); an empty search or letter is a dashed `border-strong` box ("No Franchise matches “zzz”.") with "Show every Franchise" (outline, sm); numbered pagination under the wall, 48 a page.

#### Franchise page (/franchises/:id)
Members-only, part of GameDB (design pick 6, a mix of 6B and 6C). Franchises stays lit in the sidebar.
- **Head:** the `PageHeader`: "← Franchises", the name in Anton with "Franchise" in label type, and for Regulars and above New Franchise (outline) and Edit Franchise (outline; "Done editing" in highlight while editing). Under the rule the tally in label caps: "16 Mainline · 15 Spin-offs · 8 Add-ons", and nothing about where the Franchise or its links came from.
- **Games / History switch:** two Anton words on the 2px paper rule (6C), the current one over a 4px paper bar, each with its count; `?view=history`. History is read through the API's Regulars-and-above gate, so members see Games without the switch.
- **Games: The Series Line (spec api#487, pick page-line).** A key at the top right names the marks (a 6px paper bar Mainline, a 3px dim bar Spin-off, a yellow square Add-on). The Mainline is a row of numbered stations on a 6px paper rail: each station is its Roman numeral in Anton (its place by release, not a rank) and year in label type over its cover (a link to the game; the Anton title fallback without art), then its stop on the rail (an 18px ring, 4px paper on the ground). The rail starts and ends on a short paper tick; a row that runs on turns down at its end over "On to IX" in label caps, and the next row comes in from above at its left. A station's Add-ons hang off its stop as yellow stops: a 2.5px yellow stub bends down to a column of 10px yellow squares, each naming its Add-on in label caps (a link), up to four before "+N more" (the `inline-link` Button) opens the rest in place. The Spin-offs follow on a thinner branch that comes off from above at its left: "Spin-offs" in faint label caps, a 3px dim rail with 11px hollow stops, each over a small cover with its name (two lines) and year in label caps centred under it, and its Add-ons as small yellow tags. Add-ons of games outside the Franchise close the view under "Add-ons of games outside this Franchise": each parent as a hollow stop and its name (a link, underlined in GOTM red; "A game not in GameDB" without one) over its yellow stops. The view is a container: from 36rem a row holds 4 stations (6 Spin-offs), from 48rem 6 (9), from 64rem 8 (12); narrower, the line runs down the page with the rail at the left of each station (cover, numeral and year, the title, then the Add-ons). Reading order is release order, Mainline then Spin-offs. No Mainline: the Spin-offs line stands alone; no games: the dashed note. Never where a game's link came from.
- **Editing:** Edit Franchise swaps the Series Line for the editor: the Mainline run of big covers (8 across from `lg`, 5 from `sm`, 3 on a phone) with each Add-on drawer behind its paper insert, the Spin-offs box set and the Add-ons drop zone, inside a 2px yellow rule. Every cover gets two `cover-token` squares: the star (paper when Mainline; press to move the game across) and the x (Unlink). Each press saves at once and lands in the history. A game just unlinked stays in place at 35% and greyscale with a plus to link it back until editing ends. The box set ends in the dashed `add` tile "Link a game", which (like the Link a game button at the switch's right) opens a search where each result links as Other or Mainline in one press. Admins also get Rename, Merge (pick the target, then confirm) and Delete (the typed confirm) on a quiet "Admin" row under the head.
- **History (6C):** a 2px paper line down the left with a node per change, newest first: who (a link to their profile) and what, the names in `foreground` semibold, the time in label caps under it. Undo (outline xs) on changes that can still be undone; "Can't undo" with a lock on merges, deletes and creates; an undone change is struck through at 60% with "undone by <member>" and a hollow node.

#### Library indexes (/platforms, /companies)
Members-only, part of GameDB with no Feature of its own (spec api#539, design pick "Name plate", www#277, without its Pin page button or letter rail: pinning is the sidebar's job). Every Platform, or Company in the picked role, with a game in GameDB. Ways in: Platforms and Companies in the sidebar's Games group (both pinnable), the phone's Games tab, and "← Platforms" / "← Companies" on a Library page.
- **Head:** the `PageHeader` "Platforms" or "Companies" with how many have games in label type (a Company's in the role).
- **Tools:** "Find a Platform" / "Find a Company", the Franchise index's search (`search` InputGroup at 46px, up to 26rem, "/" key cap); at the right "Sort" in faint label caps beside the `outline` ToggleGroup (`lg`, joined): A–Z / Most games (Most games by default). /companies puts "Games" All / Developed / Published (the same ToggleGroup, Developed by default) before the sort; the Companies' tiles, counts and meter scale follow it, and a tile opens the Company page in that role. On a phone each switch is its own row, the label at the left and the switch at the right. Search, sort, role and page live in the URL (`q`, `sort`, `role`, `page`; defaults left out); a search keeps the sort and role.
- **The wall:** 1 across on a phone, 2 from `sm`, 3 from `xl`, 4 from 110rem; 28px apart, 32px between rows. A tile is a 4x2 grid of the Library's covers edge to edge, 2px apart on `background` (the most completed by members first; eight from the API at most). Fewer still fill the frame: five to seven show one big cover (two cells square, the same 3:4) beside four small; two to four, two big; one, a big cover beside a plain `muted` block; none, a plain block. Over the grid's lower half a black scrim fades up (0 at 42%, 55% at 62%, 90% at the foot) under the name in Anton, white with a soft shadow, set in container units so a phone's full-width tile and a desktop third read alike (11.5cqi; 9cqi past 14 characters; 7.5cqi past 22, then up to two balanced lines rather than lose the end).
- **The meter:** under the grid (12px down), 10px tall, one `border-strong` notch per step of games 2px apart, as long as this Library against the biggest one in the index (in the role) so tiles compare: a notch is the fewest games that keep the biggest within 40 notches (5 on the Platforms, 1 on most Companies). The viewer's completed games fill it in yellow from the left, continuously (a part notch shows), then their games played but not finished in `faint-foreground` (the Franchise legend's "Played, not finished"). A Library with nothing counted keeps the meter's room empty.
- **The line:** "101 games · 1998–2026" in label caps (`dim-foreground`, 0.78rem) at the left, "You 4/101" in yellow at the right ("You 0" in `faint-foreground`); no You without Library Progress. A Library with nothing out names what it holds ("2 Upcoming", "1 Add-on").
- **Hover and focus:** the whole tile is the link; the grid takes a 2px yellow outline 3px out and the name turns yellow.
- **States:** a route skeleton (the head, the search, six name-plate blocks) and the same under Suspense for a new search, role or sort; an empty search is the dashed `border-strong` box ("No Company matches “zzz”.") with "Show every Company" (outline, sm); numbered pagination under the wall, 48 a page.

#### Library page (/platforms/:id, /companies/:id)
Members-only, part of GameDB (spec api#539, design pick "Down line", www#277). A Platform's or Company's Library: its GameDB games in date order (a Platform's earliest Release on it, else the game's first release anywhere).
- **Head:** the `PageHeader`: "← Platforms" or "← Companies", the name in Anton with "Platform" or "Company" in label type, and on a Platform Find in Game Index (outline, search icon; the index's Platform facet). Under the rule the tally in label caps: "101 Games · 39 Add-ons · 2 Upcoming" (Add-ons and Upcoming only when there are some) and the years ("2013–2026").
- **Games / Progress switch:** the Franchise page's (two Anton words on the 2px paper rule). Progress shows only for those the Library Progress Feature (`library_progress`) is open to, counted "4/101", `?view=progress`. A Company carries "Games" in faint label caps and the `outline` ToggleGroup All / Developed / Published at the switch's right (wrapping under it on a phone); it opens on Developed, keeps the pick in the URL (`?role=`), and the head's tally, the line and Progress all follow it.
- **The Down line:** a 6px paper rail down the left with a stop per year (a 22px ring, 4px paper on the ground) and the year beside it in Anton (2.3rem; 1.65rem on a phone). From the stop a bar runs right, one cell per game (`border-strong` cells, 2px apart), the viewer's completed cells filled yellow from the rail side, then their played-not-finished cells in `faint-foreground` (the Franchise legend's "Played, not finished"); at its end the tally in label caps: "10 games · 3 Add-ons · You 4" ("You" in yellow, faint at 0; the Add-ons left out on a phone; "You" only with Library Progress). Every bar shares one scale: a cell is 34px (9px on a phone), shrunk so the year with the most games still fits its row, so the bars' ragged right edge is the Library's shape. Under the bar the year's covers flow in date order (60px wide from the first width step; three across on a phone, up to 7rem), each a link to the game (the Anton title fallback without art). A cover the viewer completed here (on this Platform; anywhere on a Company) is ringed 2px yellow, 2px out; a Platform's game they beat elsewhere instead wears a small chip at its top-left naming where ("PS5", in label caps on an ink plate with a faint ring). A game's Add-ons hang under its cover as yellow stops on a 2.5px yellow stem, each a link naming its Add-on (the parent's series name dropped where the Add-on repeats it: "Heavensward" under Final Fantasy XIV), up to four before "+N more"; their names may run on under the next covers up to the next game with Add-ons, never under its names. Upcoming is the last stop, dashed throughout (the rail, the ring, the bar's outline), "Upcoming" in a smaller dim Anton, "2 · Out of totals"; its covers dimmed (55%, part grey) with their date under each ("Dec 2026", "TBA"). The Add-ons of games outside the Library close the view under "Add-ons of games outside this Library", each parent's name (plain text) by a hollow stop over its Add-ons. The view is a container (`line`): under 36rem it takes the phone's measures. Reading order is date order.
- **The line (from `xl`):** a sticky `card` panel at the right (13.25rem): "The line" in Anton with "Jump to a year" in faint label caps on a 2px paper rule, then a row per year (the year in Anton, a little bar of its games at up to 5.4px a game with the viewer's part yellow then their played part `faint-foreground`, the count), Upcoming as a dashed bar. Each row jumps to its year; the years on screen read in `foreground` with a 3px paper bar at their left. The key closes it under a hairline: the yellow ring "Completed on PS4 4", the elsewhere chip "Beaten elsewhere" (only when the line shows one), the yellow square "Add-on", the dashed ring "Upcoming · out of totals". Under `xl` the key is a row above the line.
- **Progress: your meters (www#280, design pick "Radial").** Behind Library Progress (the Preview badge while it is in Preview). One dial of nested notched arcs on one scale, every notch the same angle (270deg over the Library's size): the Library the outer arc (20 deep), the six biggest genres or themes inner arcs (14 deep, 25 apart) as long as their game counts. All start at a 2px paper zero line at 12 o'clock and run counterclockwise, completed notches in highlight from the line, then those played but not finished in `faint-foreground` (the Franchise legend's "Played, not finished"), the rest `border-strong` (notches too fine to draw apart merge into bands in the same three); under 34 games the notches become arc blocks with a small gap. Each arc's label sits at its end beside the zero line ("RPG 26/74 352 h": the name in label caps, the count in Anton, the total and hours faint), scale numbers in faint label type between the Library arc and the rest, the total in Anton in the centre over "34% · 412 h". From `lg` a right column holds the `outline` ToggleGroup Genres | Themes with "+11 more genres" (rail-link: opens the list to all of them), the list (Completed, %, Playtime under a 2px paper rule; the Library row first, bigger, over a 2px `border-strong` rule), the faint label-caps note "A game counts in each of its genres, so these six hold 199 places for the Library's 91 games" and, at the foot, the no-platform nudge on a highlight square ("2 of your completions here have no platform. Set it", to the member's Completed games). Phones stack the switch, the dial at full width, then the list. IGDB names are shortened for the dial and list ("RPG", "Turn-based strategy", "Hack and slash"), the full name in the row's title. Under it the Progress kit's legend and one wall of the viewer's covers ("Games 4 of 101 · 156 h"), a cover completed on another Platform with The Down line's faint chip ("PS5").
- **Progress: the club (www#281, design pick "Progress tab").** Under the meters the Progress kit's Members table: "Members" with "18 members have played here · ranked by completed, then hours · press one to see theirs", columns Member, Completed (the bar on the Library meter) and Playtime, no stamp or extra columns. Its first row is the club's, unranked and not a link: a people icon in the rank column, "The club" in Anton over "Completed by at least one member" in faint label caps, the club's done/total on the same bar and its hours (every member's Playtime here added up), on the card ground closed by a 2px paper rule. Then every member ranked straight through (completed, then hours), the viewer's row "You" in highlight, the pressed member's ringed. Pressing a row swaps the meters and covers to theirs (`&member=`, kept across the Company role switch and a reload) under the kit's "Viewing Rowan's progress · Back to yours" bar; the table and the marks stay the club's. Then the wall, each cover's caption kept to two lines so the marks line up: under it who completed the game, up to three 18px member marks overlapping (the viewer's first, ringed in highlight) and "+N", or "No one yet" in faint label caps. The legend adds "Members who completed it, yours ringed". If the club's read fails the tab goes without the table and the marks.
- **States:** the route skeleton while it loads; an empty Library is the dashed note "No games here in GameDB yet."; a Library with nothing counted yet (only Upcoming games or Add-ons) shows a dashed note on Progress instead of the dial; a member with nothing completed reads "0/33" with every notch grey.
- **Ways in:** the Platforms and Companies indexes (Platforms or Companies stays lit in the sidebar here); Platform and Company names on the game page (Details, and each Releases platform) link here, as does each picked Platform beside the Game Index's facets ("PlayStation 4 Library").

#### Dashboard Panels (dashboard)
The member's blocks of recent club and personal activity under the issue (spec api#421, unify pick B). They read as the issue's back half, not a widget board.
- **Section:** an "Around the club" `SectionHeading` on the 2px paper rule, like Previous rounds, 40px under them (or at the top of the page when Voting & GOTM is hidden, in the issue's place; with no panels either, the "Nothing on the cover" note stands alone).
- **Grid:** from `lg` the cover/rail grid carries on: wide panels (news, Club Now Playing, releases, achievements, Challenge Activity, completions, reviews, journals, giveaways, feedback) in the flexible column with their items two across; compact panels (Mine Now Playing, Challenge Runs, Backlog Pick, Codex fact, Upcoming Birthdays) in the 23rem rail. Each column keeps the member's order; with only compact panels they spread two or three across rather than leaving a lone strip. Below `lg` one column in the member's order; a wide panel's items stay two across from `sm`.
- **Panel:** a `card` block with 3px corners and a 4px inset top rule in its panel ink, 20px padding (16px on phones). The head: the name in Anton at about 1.9rem, a scope chip where a Mine and a Club version exist ("Club" in faint label type; "Mine" as a pill with a 1px `border-strong` ring carrying the member's 22px avatar), and "See all" with an arrow in the panel ink at the right (yellow on hover).
- **Item row:** a media column (a 40px cover with the member's 20px avatar on its corner for club lists; a 56px news frame on a 3px foot bar in its category's ink, dashed for Rumours; the member's avatar (Latest Achievements, Club) or the set's 34px frame (Mine); a Challenge-tint ring round the member; the release date block; an upvote figure), a two-line Barlow 600 title at 15px over one label-type meta line in `faint-foreground` (bold parts `dim-foreground`), and a right column (the age in label type, lowercase: "2h", "3d", "21 Nov"; a Rarity chip; a review's paper score box). Event rows ("**Mara** started a Run") set the sentence in regular weight with its actors bold in paper. Rows split by 1px `border` hairlines; about five items a panel.
- **Strips under a row:** Latest Achievements (Club) runs that day's Unlocks as 34px Achievement Frames under the title (up to 12, then "+N"); Latest Achievements (Mine) lists the member's four sets closest to done, each with "16/30" at the right and the tick strip under it.
- **Feature rows:** Backlog Pick is a small cover story (an 84px cover, the two-line Anton headline, year and platform chips, "About N hours" over "To beat · HowLongToBeat", an outline "Pick another"). The Codex fact is a Fun Facts index card (ruled pink, ink type, tilted -0.8deg, straightening on hover), headed by the day it went out.
- **Empty:** a dashed `border-strong` slip inside the panel, "All quiet. Nothing new yet." The panel never vanishes.
- **Load error:** a ruled `border-strong` box inside that panel only: a signal-orange warning icon, "Couldn't load <Panel>." over "The rest of your dashboard is fine." in `dim-foreground`, and an outline "Try again" (it stacks under the text in the rail). Every panel streams in its own Suspense boundary behind skeleton rows, so a slow or failing source never holds the page.
- **Edit mode:** "Edit dashboard" sits at the right of the "Around the club" rule in the "Full history" voice (label caps in paper, a red sliders icon, yellow on hover; the `heading-action` button), with a small mint "New" stamp while the catalogue holds new panels; in edit mode it turns into a highlight "Done". A label-caps line under the rule says how to move ("Editing · drag a panel to move it"; "press and hold a panel to move it" on touch). Every shown panel stays in place and gets a 44px control strip on `muted` under its head: its place in Anton ("3 of 6") and the Shown switch. Its items show as a 112px preview fading out under a mask, inert. The panel itself drags (the Make Room Rule). Below the panels, the Hidden tray: a dashed `border-strong` box with "Hidden" in Anton and its count, "Switch one on and it joins the end of your dashboard.", then a card per hidden panel (its name in Anton in `dim-foreground`, its scope chip, one line on what it shows, the Hidden switch) under a 3px rule of its ink, the mint "New" stamp tilted on its corner; a ruled foot points to Reset dashboard in Settings for a member with their own list. Changes apply at once and save behind.
- **Not saved:** a change that doesn't save springs back, the panel it touched rings signal orange, and a Notice Slip pinned over the page's bottom right (above the tab bar on phones) says "Couldn't save your dashboard." and what went back, with "Try again" and the dismiss cross.
- **Reset:** /settings lists "Dashboard" under the Feature switches, beside Pinned Pages, with an outline Reset that asks first; it shows only while the member has their own list.

#### Shelf forms (api#451)
The forms that put a game on a member's lists, shared by the game page and the list pages, are written on the Notice Slip's paper stock: ink type, an Anton title on a 2px ink rule (a small ink tag beside it, "2nd time"), label-caps captions at ink 72% with "optional" in a lighter hand, and a foot of actions (Inverse to save, Inverse Outline to cancel, Inverse Link for Remove). Fields on paper are pale (ink at 7%) with an ink stroke, and focus rings in ink, since yellow on paper fails contrast. A choice (how far a Game Completion got, how a game is owned) is a row of ink-stroked boxes with a radio, the picked box filled with ink and paper type; a box may carry a one-line meaning, dropped on phones. A refusal is a small signal-orange chip with its own dark type under its field.
- **Date blocks:** a Game Completion's Started and Finished are big blocks (Anton day over month and year, a label-caps line above and a note below such as "From Now Playing" or "Today"), the days between counted under an arrow. Pressing one thickens its ink stroke and opens the calendar.
- **Calendar:** one month in the popover's ink-2 card, weeks from Monday, the month in Anton under a label-caps heading naming the day being picked. Days are hard tiles: the picked day ringed in yellow, the days between Started and Finished washed faintly yellow, the span's other end in a dim ring, today with a short GOTM-red bar, and days that can't be picked (the future, a Finished before Started) faded. A Today shortcut and, for an optional day, Clear sit under a rule.
- **Calendar drill-down:** the month's name is a button in its own Anton caps over a `border` rule that turns yellow on hover and focus, with a small chevron. It opens a 3x4 grid of years (paged by twelve with the ‹ ›, the newest page first), a year opens a 3x4 grid of months, and a month opens its days, so a far day takes three picks. The cells are hard square tiles in Anton on a `border` hairline: the year or month on show stroked in ink, the one holding the picked day ringed in yellow on a 10% wash, today's with the short GOTM-red bar, and those outside the day's range faded with no stroke. Escape steps back one level (months, years, days) before it closes the popover.
- **Game Completion dialog:** two columns on desktop: a `muted` column with the cover (object lift), the two-line title and "Your completions" on a timeline (paper nodes on a 2px paper line, the one being logged in yellow), beside the slip set at -0.6deg with the object lift. On phones the slip alone fills a bottom sheet, naming the game and the first completion in its lede, with Keep it in Now Playing on its own row over full-width actions.
- **Other lists:** the slip fills a narrower dialog, square, or a bottom sheet on phones.
- **Game page split button (1A):** under the hero's blurb a signed-in member gets the highlight button cut in two: its main side the next step for the game (Start playing, Log a completion while it's in Now Playing, Log another completion once finished), its caret joined by an ink hairline and ringed in yellow at 30% while open. The caret opens "Your lists": on desktop an ink-2 menu (Anton title on a 2px paper rule, the game in label caps) with a row per list the member is shown, each a 32px square (paper with an ink check when the game is on the list, else `muted` with the list's icon), the list in label caps over its state ("Since 9 Nov · Switch", "Not on it" in `faint-foreground`) and its verb at the right (Edit, Add, Log another), rows on hairlines, a foot linking the Completed list; on phones the same rows in a bottom sheet, and the button fills the width. Beside it the state chips: paper label caps on translucent ink with a paper hairline, the list's icon in dim paper, a figure in Anton ("Completed ×2", "Favorite No. 2"); a game on none reads "Not on your lists" in `faint-foreground`. A removal waits behind the Undo bar under the row.
- **Game page Playtime control (2D+F):** beside the split button, one light split control outlined in 1.5px paper on translucent ink, never yellow. The chip carries a timer icon in dim paper, the member's Playtime in Anton ("180 h"), and after a paper hairline the open Playthrough in dim label caps with its figure in paper ("Playthrough 14 h"); a yellow 8px dot sits at its end while a mismatch waits. A 34px "+" segment joins it behind a paper hairline. An open segment lights and rings in yellow. With no Playtime the control is "+ Add Playtime" alone on a dashed `border-strong` outline. The chip opens "Your Playtime" (a popover on desktop, a bottom sheet on phones; Anton title on a 2px paper rule, the game in label caps): the total in Anton, a mismatch ringed in yellow with Keep the Provider's (highlight), Keep mine and Keep both, the sources on hairlines (a source tag in label caps with its platform faint, the set's title or the Manual note, the hours in Anton at the right; a mismatched row washed in yellow at 7%; a Provider figure not counted is struck through), Add time / Set total / Note / Remove on Manual rows opening an inline form ringed in yellow, Add Manual Playtime, then the Playthrough card on `muted` (an "Open" paper tag, its clock in Anton with faint h and m, where it started, Log a completion in highlight, Set its total, Abandon, earlier Playthroughs in faint label caps over a strong rule). "+" opens Add Playtime: Platform, Add or Set total with the hours and the change ("30 h to 33 h"), a faint line that Providers fill in on their own, Cancel and the highlight save.

#### Giveaways (giveaways surfaces only)
Every donated key is a wrapped present: the game's whole cover tied in its platform's ribbon, never a row in a ledger.
- **Wrapped Cover:** the whole cover (3:4) with a ribbon down it and across it in the platform ink and a two-loop bow where they cross, each band edged in ink at 45% with a soft drop; drawn off the cover's own width, so one drawing serves the shelf, the stack and the thumbnails. Claimed, the ribbon is cut: the cross is gone and a cut end hangs from the foot. A coverless game at size is wrapped in its gift paper, tied in ink, its name in Anton on a paper tag tilted -2deg clear of the ribbon; a coverless thumbnail stays an ink cover tied in its ink, so it never melts into paper of its own colour.
- **Shelf wall:** the gift-paper platform tabs (All, then each family with its swatch and key count, the picked one on a paper underline) over a grid of ~11.5rem presents (two across on a phone). A present with several keys stands on stacked gift paper behind it; a box whose keys are gone greys out. Under it, the name in Anton, the donor and age in label type, and Claim.
- **Tabs on the rule:** under the Giveaways title, Shelf, Claimed and Donated are folder tabs (Anton name, label-type count) over a full-width 4px rule in the picked tab's ink. The picked tab is cut from its gift paper with ink type (Shelf in highlighter yellow, Claimed in the Steam blue, Donated in the Switch pink); the others are `card` with a 4px strip of their paper along the foot, lifting to `muted` on hover. Donate a key is the yellow action at the title rule's right. The Shelf shows only other members' keys; the member's own live under Donated.
- **Claim button:** the `claim` Button variant: highlight yellow with ink type, square, its leading edge torn in a zigzag like gift paper ripped open; disabled it drops to `muted` with faint type.
- **Envelope Stack (claimed):** the member's claimed keys as envelopes of their gift paper, newest on top, each overlapping the one below with a slight alternating tilt: the cover tucked in (ribbon cut), title in Anton and donor, a round postmark with the claim date. The open one is pulled out of the stack.
- **Gift Letter (claimed):** the unwrapped gift at large scale: a paper letter with a torn strip of the platform's gift paper across its top, the cover with its ribbon cut, the game headline, the key in a dashed ink well (masked until revealed, with Copy and the platform's Redeem) and a claim stamp.
- **Parcel and paper label (donate):** the parcel left (~22rem) wraps itself live as the game is picked (before that, an empty parcel in the platform's gift paper says "Pick a game"); the label right is the form, a paper card at -0.6deg with "From <name>" in Anton at its top right. Fields on it are the `paper` Input variant (a 1.5px ink keyline on transparent, ink caret); choices are the `paper` ToggleGroupItem (ink outlines; the picked platform fills with its own ink, the picked region with ink and paper type). Donate is the yellow action.
- **Donated wall:** the member's donations as a wall like the shelf's, the ones still waiting (tied, with Take back) first and the claimed ones at the end, greyed out (grayscale at 60%) with the ribbon cut, a tilted Claimed stamp in a 3px paper outline, and who got it.
- **Ribbon tie (motion):** once, as a game is picked on the donate page: the ribbon draws down then across (380ms, ease-out-expo, the second 120ms late) and the bow pops in after (620ms). Off under reduced motion; nowhere else.

#### Feedback Board (/feedback)
Today's pinned wall, straightened and split by kind (design pick lines-a, www#224): one kind at a time behind icon tabs, never a tracker list with status pills.
- **Kind inks (Feedback surfaces only):** Feature Request sky (kind-feature-request), Suggestion wheat (kind-suggestion), Bug Report coral (kind-bug-report). They mark the kind tabs and the form's kind choice, never a card.
- **Header:** "Feedback Board" in Anton with "Give feedback" (highlight, `?new=1&kind=`: the dialog) at its right; no count and no rule under the title.
- **Kind tabs:** one row on a single 1px rule: per kind its Lucide icon (Sparkles, Wrench, Bug) and plural name in its ink in Anton, then its Open count in paper Anton. The current tab's 3px ink bar sits on the rule; the others dim to 42%. Below, the kind's one-line description at the left and an Open / Closed segmented control at the right (1px `border-strong`, label caps with counts, the current one on `muted` with a 2px underline in the kind's ink).
- **The wall:** the kind's whole list, three across from `xl` (two from `sm`), no "See all": Open is Approved, then Pending, then Done, most upvoted first within each; Closed holds Rejected, Duplicate and Withdrawn. A card is straight (`card`, 6px corners, soft shadow) with a header band in its status ink carrying the status, the GitHub issue as a link ("Done · www #58") and the upvote count in Anton. No kind badge. A Bug Report says where it happened and shows its screenshot as a thumbnail (click to enlarge). The author's own Pending card carries a yellow "Yours" and Edit (`?edit=<id>`, the Give feedback dialog) and Withdraw; others carry Upvote ("I hit this too" on a Bug Report) while it takes upvotes; outside Pending and Approved-not-Done the count is frozen and no button shows. A Rejected card carries its reason on a taped paper slip, a Duplicate "Duplicate of" its original, linked.
- **Pinned:** `?pinned=<id>` opens that Feedback's kind tab (Closed when it is closed) and rings its card 2px in yellow; after giving feedback a yellow "Pinned" note says it is Pending.

#### Production desk (staff surfaces)
The /admin area is a production desk: the club's staff put the next issue together. It is a staff surface only; members never see it. Every desk page opens with the desk header and keeps the Two-Line Headline and paper-rule habits of the rest of the site.
- **Desk header:** the page name big in Anton on the 2px paper rule, with a short label-voice note on the right (a count, what the page covers, the viewer's time zone) that wraps under the title on a phone. The Staff desk itself has no note: its name alone.
- **Staff desk (/admin):** the landing (design pick 2026-11-23). Under the header, the **in-tray**: a card for each thing waiting on staff, four across from `lg` and two across below, and only those with something in them that the viewer's role can act on: the open round (Nominations, Voting or Runoff open, or a tie to break), pending Feedback, bot jobs that failed in the last three days, live events not yet over. A card is `card` with 3px corners, a 1px rule ring and a 4px top bar (highlighter yellow for the club's open business, signal orange for a failure, `border-strong` otherwise), its count as an Anton numeral at 5.5rem (3.6rem on a phone) in the bar's ink (paper for the plain ones), a Lucide icon in `faint-foreground` at its top right, the title in label caps, one `dim-foreground` line ("Round 143 · closes Fri 28 Nov") and a ruled foot naming the way in with an arrow. It lifts 2px on hover; the failed card opens Bot jobs on its failed jobs in place. A quiet desk shows one dashed `border-strong` line with a done-green check instead: "Nothing waiting on the desk". Then the **masthead tabs** (see Settings tabs), one per job group the viewer can use (Voting, The bot, Members, GameDB, Feature Flags) and Bot jobs, always last; each state line says what's live there ("Round 143 open", "3 pending · 1 failed", "Changed 2 h ago"). A group's tab is its tools beside a 24rem **Recent bot jobs** column (its tools' newest three slips and "All bot jobs"). A **tool row** is its name in label caps (yellow on hover), a chip naming who can use it when that isn't every staff member ("Admins", "Superadmins": label type in a 1px `border-strong` ring), one `dim-foreground` line on what it does, and its live note before the arrow ("Round 143 open" in paper, "Failed 1 h ago" in signal orange), rows on 1px hairlines under a 2px paper rule. The tab is kept in the URL (`?tab=bot`; the first has none).
- **Bot jobs:** the desk's last tab (and the Recent bot jobs columns): bot jobs newest first, each a slip with its clock and day, what it did, who asked (Admins and up) and a stamp. On the Bot jobs tab the stamp and who asked take a 10rem column of their own on the right from `sm`. A failed slip quotes the bot's error under a dashed rule in signal orange; a done one quotes what the bot reported. No retry buttons: a failed job stays failed. Its filter sits on the left, in a 15.5rem column from `lg` like the News page's rail, and folds into an outline "Show" disclosure above the list below it: "Show" in Anton over All, Queued and Failed, then "From" over each tab's name, each row a `pick-row` with its count in Anton; the picked one rests on `muted` ringed 2px in yellow. It narrows the jobs read so far (`?tab=jobs&show=failed`).
- **Stamps:** Queued in highlighter yellow, Done in done green, Failed in signal orange, as a 2px (slip) or 3px (proof) inset outline in Anton, tilted 4 degrees. The proof's stamp presses in with the starburst's stamp motion when its phase changes, behind `motion-safe`.
- **Proof card:** a form's preview of what the bot will post (a poster, a message, a round), set beside the form. Once sent it is stamped Queued in its corner, the stamp follows the bot job to Done or Failed, and the job's status line sits under it.
- **Patch editor (/admin/patch-notes, www#237):** a tool row on The bot tab (Admins). The list is desk rows under the 2px paper rule: the number in Anton, the title, "Draft" in highlighter yellow or "Published 26 Nov 2026" in paper, and the New / Improved / Fixed counts; New Patch (highlight) above it starts a numbered draft and opens it. The edit page: the desk header "Patch N" with its state ("Draft · saved 2 min ago", "unsaved changes" in yellow), masthead tabs as steps ("1 · What's in it", "2 · Write it"; a new draft with Pending Changes to tick opens on 1, anything else on 2), then the sheet (`card`, the shared toolbar sticky on `muted`, the optional title in Anton under a "Patch N" chip, the body in the review desk's story voice with section heads in Anton on a 2px paper rule) beside a sticky 27.5rem preview: the count in Anton ("1,284 / 4,000", signal orange past 4000), the real Patch card from /patch-notes rendered from the live value (so its "..." cut is where the post cuts), a note on the cut, then the actions: Delete draft (destructive ghost) or Unpublish (destructive outline) at the left, Save draft (outline) and Publish (highlight) at the right. Below `lg` the preview follows the sheet. **Step 1 (www#240):** "What Patch N covers" in Anton on the 2px paper rule with "4 of 6 ticked" (the figure in Anton) at its right, then New, Improved and Fixed heads set as the Patch sets them (Anton on a 2px paper rule, "2 of 3" in label type at the right) over rows on 1px hairlines: the checkbox (highlighter yellow when ticked), the repo as a `status` chip ("site", "api", "bot"), "#228" in label type, the pull request title in Barlow 600, and under it, after a corner-arrow, the bullet it drafts (its Patch note line in `dim-foreground`, or an italic `faint-foreground` "No Patch note line" note); the version in label type and a quiet-link Dismiss at the right (none on a ticked row; the slot keeps its width). Dismissed ones fold under a quiet-link "Dismissed · N" disclosure, dim, each with Undo. A foot on a 1px rule says whether ticking still redrafts the text, beside "Go to 2 · Write it" (highlight). Nothing at all is the dashed "No Pending Changes yet" slip; nothing open is a dashed "Nothing open" line. In step 2 a one-line strip over the sheet (`card`, 3px corners, a 1px rule ring): a check (done green once it covers any), "Covers **4 Pending Changes** · 2 dismissed", a `status` chip per repo with its count, and Change (inline link) at the right, back to step 1; absent until there is a Pending Change.
- **Typed confirm:** a destructive action confirms by typing the words shown, in a dashed signal-orange box with its label cut into the border. The solid orange button stays off until the words match.
- **Dictionary list and Undo bar:** lists and editors file entries under big letters in two columns with an A to Z jump bar. Delete strikes the entry through and holds it behind an Undo bar, a signal-orange bar that drains over the hold; the request is sent only when the bar runs out.
- **Date ruler (voting console):** the round as a ruler of dates: nominations opening, the vote, any runoff, today in red, and the yellow Next vote pin. The pin drags in whole days and steps with the keyboard, and a plain date field beside it sets it too. Below md the ruler is left out (as in the chosen mock) and the console leads on the round numeral; the date field still sets the pin.
- **Feature Flags (/admin/features):** the desk header ("Feature Flags", with the Live / Preview / Off counts and a note that changes reach the site at once and the bot within a minute), then two departments, Core Features and Hideable Features, each a section heading with no subtitle over one table whose columns line up across both: the Feature's name in Anton, what it covers (Website, Bot, Posts as neutral chips on a faint well, bot commands in their own case), the last change (state, who, when, and the reason quoted in italic) and an Off / Preview / Live segmented control. The selected segment and the state in the last change wear the state's ink: Live in done green, Preview in highlighter yellow, Off in masthead red, as type and a 2px inset stroke on ink, never as a fill. A Preview Feature's name carries a yellow "Staff only" outline tag, and an Off Feature's name drops to `faint-foreground`. Preview and Live save on click; Off opens a dashed signal-orange confirm under the row, its question cut into the border (no typed words, since Off is undone with one click). A speech-bubble button beside the control opens a yellow-edged reason field whose text goes with the next state picked. In the table the three segments are equal and fixed in width, so the control never shifts when a state is picked; stacked, they size to their labels so the name keeps its room. Below 85rem (1360px) each row stacks: name and control, then the coverage lines, then the last change.
- **Themes (/admin/themes):** the second tool in the Feature Flags group (design pick 2026-11-30, specimen sheet; spec api#530). The desk header ("Themes", the count of Themes and released ones, and when a release reaches Members: on their next page while Themes is Live, else once it is Live), then a one-line Themes Feature bar (its state as an upright label in the state's ink, one sentence on whether a release reaches Members, "Feature Flags" with an arrow at the right). Then the **specimen switcher**, chip tabs (the Tabs primitive's `chip` variant, so each Theme draws them its own way) labelled "Page shown in each specimen" for screen readers: Dashboard, Settings, GOTM history, kept in the URL as `?specimen=dashboard|settings|gotm` (an unknown value is the dashboard), switching every specimen at once. Then a specimen card per Theme, two across from `lg`, the two in a row of equal height: the top is the **specimen**, a live window onto that real page of the site worn in that Theme whatever the viewer wears (owner pick 2026-11-30, replacing the hand-drawn issue page): an iframe of the page with `?theme-preview=<key>` drawn at 1440 by 900 and scaled to the card's width, lazy-loaded, out of the tab order, hidden from assistive tech and deaf to the pointer, over a muted box of the same shape until it loads (no shift). A Theme this website has no stylesheet for gets "This website can't draw <name> yet." in that box instead. below it the desk strip on the paper rule, the name in Anton, "Released <date> by <name> · chosen by N Members" (it breaks only at a "·"; a Theme the seed released reads "Released at launch, <date>") and a Released / Unreleased segmented control (Released in done green). The club default carries a CLUB DEFAULT desk stamp instead of a control. An unreleased Theme's specimen sits behind a veil and a small "Staff only" tag at its top right, both in the viewer's Theme: in Monthly Issue the veil is the stock at about a third with a faint 45-degree hatch, in Aero a frosted white wash of about 30%. Releasing is one click, and a saved release stamps the Released segment in with the Theme's own motion (Monthly Issue's `burst-stamp`, Aero's `staff-seal-in`), only when motion is allowed; unreleasing a Theme Members chose opens a dashed signal-orange confirm inside the strip ("Chosen by N Members. They'll see Monthly Issue until it's released again."); at 0 it saves at once. Below `sm` the control drops under the release line. The preview is staff-only and can't be spoofed: the proxy drops any `x-rpgclub-theme-preview` header the browser sent, on every path, and sets it only from the `?theme-preview=` param (lib/theme-preview.ts); the root layout wears it only for an Admin or Superadmin and only for a shipped Theme, else it ignores it. A new Theme needs no specimen rules: its own stylesheet draws the real page.

**The Desk Green Rule.** Done green (`ok`) shares the hex of the uncommon Rarity ink because the two never meet: Rarity inks stay on achievement surfaces and done green stays on the staff desk (plus the Roadmap's Shipped marks and the About status chip, which show no achievements either). It is its own token so neither role borrows the other, and it is still a mark (type, a stamp outline, a dot), never a fill behind type.

**The Off Red Rule.** On the staff desk only, masthead red also marks a Feature Flag that is Off: its selected segment and its state in the last change, as type and a stroke on ink (ink, not `muted`, under it, so the red clears 4.5:1). Off is the loudest thing a flag can do, so it takes the loudest ink, and staff alone see it, so it can never read as GOTM to a member. The confirmed action that turns a Feature Off is still a signal-orange destructive button: red is the state, orange is the act. Members' surfaces never show a flag's state.

### Do's and Don'ts

#### Do:
- **Do** colour a thing red only if it is GOTM, "you are here" or (on the staff desk) an Off Feature Flag, violet only if it is NR-GOTM, and fill it yellow only if it is a call to action or the GOTM starburst.
- **Do** open every page with one monumental object (a numeral or a two-line Anton headline) and rule every heading with 2px paper.
- **Do** set every game headline with the Two-Line Headline Rule.
- **Do** give an absent track's space to what remains (the yellow panel or the promoted NR cover) on the dashboard.
- **Do** split one cover between co-winners and letter them A, B, C in the track's ink.
- **Do** fall back to the title in Anton on `muted` when art is missing.
- **Do** keep motion to the single starburst stamp, gentle art scale on hover (1.03-1.04, 500-700ms), the landing marquee and, in the Achievement Hub, an icon straightening from its tilt on hover (200ms), all behind `motion-safe`.
- **Do** keep the Achievement Hub's colour roles (game tint, Rarity inks, Provider colours, foil) on achievement surfaces, and set every tint with its contrast type.
- **Do** keep foil for Platinum, Mastery and Completion.
- **Do** keep the region inks on release surfaces, as region chips, and draw Date Precision as the dashed chip, never a hue.
- **Do** keep the News inks on news surfaces (the News page, its tiles, rows and filter, the category chips on /settings), as bars, edges and squares with ink type, and always draw Rumours dashed.
- **Do** use the glossary in achievement copy: Achievement, Achievement Set, Unlock, Highlight, Rarity, Completion, Mastery, Platinum, Provider, Linked Account.

#### Don't:
- **Don't** fade key art into coloured gradients, add glow accents, or use gradient text. Foil is the single sanctioned gradient, and it never sets text.
- **Don't** put a starburst on anything but a GOTM or NR-GOTM winner.
- **Don't** put a breadcrumb trail on a page; a nested page has one back link to its parent, and a top-level page none.
- **Don't** add a small tracked-caps kicker or eyebrow above a headline. Track labels sit with a pick's art as data, not above titles as decoration.
- **Don't** use hard offset shadows; shadows here are soft, black and directional.
- **Don't** use emoji or text glyphs as icons; icons are line SVGs (Lucide) at 16-18px.
- **Don't** set Anton in mixed case or at body sizes, or set body copy in Barlow Condensed.
- **Don't** round corners past 4px except avatars, status dots, the About status chip's pill and die-cut achievement icons (6px).
- **Don't** put violet or GOTM red on an achievement surface; a game tint that happens to be red or violet is content, not a track.
- **Don't** say sticker, album, pack or pull in the UI. The binder is a visual metaphor; the copy keeps the glossary terms.
- **Don't** call the GOTM history "Back issues".
- **Don't** use done green or the desk stamps outside the staff desk (done green's only member uses are the Roadmap's Shipped marks and the About status chip), or red for a destructive action.
- **Don't** fill a panel with a solid News ink (the News tile's faint ink panel is the one wash), or use one on a surface that is not about news.
- **Don't** let a Challenge tint or a Format ink leave Challenges surfaces, fill anything with a Format ink, or set anything but paper type on a tint fill.
