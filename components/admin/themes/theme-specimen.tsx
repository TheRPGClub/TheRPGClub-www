import type { ThemeMode } from "@/themes/registry";
import { THEME_FONTS } from "@/themes/fonts";

const CHIPS = ["RPG", "PS5", "2024"];

// A Theme's specimen on the desk's Themes tool (spec api#530, sketch
// "specimen sheet"): a small issue page printed in that Theme's own look,
// whatever Theme the viewer wears. Like the Settings swatch, it sits under
// its own data-theme, so every token (colours, radius, type) resolves to
// that Theme's, and it carries that Theme's font classes. Each part has a
// slot; a Theme draws its specimen's shapes and scene in a rule scoped to
// the specimen's own data-theme ([data-theme="x"][data-slot="theme-specimen"]),
// never the page's, so the viewer's Theme can't reach in. It is a picture
// only: spans, no controls.
export function ThemeSpecimen({ theme, mode }: { theme: string; mode: ThemeMode }) {
  return (
    <div
      data-theme={theme}
      data-mode={mode}
      data-slot="theme-specimen"
      aria-hidden
      className={`relative h-[21.5rem] overflow-hidden bg-background p-5 sm:h-[19rem] text-foreground sm:p-6 lg:h-[23.75rem] lg:p-7 ${THEME_FONTS[theme] ?? ""}`}
    >
      <div data-slot="theme-specimen-page" className="relative flex h-full flex-col font-sans">
        <span data-slot="theme-specimen-cover-line" className="font-label text-[0.78rem] font-extrabold text-gotm">
          GOTM · Round 142
        </span>
        <span className="mt-3 flex items-start gap-4">
          <span data-slot="theme-specimen-numeral" className="font-headline text-[4rem] leading-[0.8] text-gotm sm:text-[5rem]">
            142
          </span>
          <span data-slot="theme-specimen-title" className="font-headline min-w-0 text-[1.75rem] leading-[0.95] sm:text-[2.4rem]">
            Metaphor:
            <span data-slot="theme-specimen-title-accent" className="block">
              ReFantazio
            </span>
          </span>
        </span>
        <span data-slot="theme-specimen-rule" className="mt-5 mb-3 block border-t-2 border-foreground" />
        <span data-slot="theme-specimen-dek" className="mb-3.5 line-clamp-2 shrink-0 max-w-[34ch] text-[0.92rem] leading-snug text-dim-foreground">
          Lead a band of rebels through a kingdom at war: the club&apos;s pick this month.
        </span>
        <span className="flex flex-wrap gap-1.5">
          {CHIPS.map((chip) => (
            <span
              key={chip}
              data-slot="theme-specimen-chip"
              className="font-label border border-border-strong px-2 py-1 text-[0.78rem] font-bold text-dim-foreground"
            >
              {chip}
            </span>
          ))}
        </span>
        <span className="mt-auto flex flex-wrap gap-2 pt-4">
          <span data-slot="theme-specimen-action" data-tone="gotm" className="font-label bg-gotm px-4.5 py-2.5 text-[0.92rem] font-extrabold text-gotm-foreground">
            View game
          </span>
          <span data-slot="theme-specimen-action" data-tone="nr" className="font-label bg-nr px-4.5 py-2.5 text-[0.92rem] font-extrabold text-nr-foreground">
            NR pick
          </span>
        </span>
      </div>
    </div>
  );
}
