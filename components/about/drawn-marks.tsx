import type { ReactElement } from "react";
import { ListOrdered } from "lucide-react";

type Mark = { size: number; className?: string };

// Marks Simple Icons lacks, drawn from each project's own repo or site, in
// the current text colour: Base UI (the mui/base-ui favicon), Plate (the
// udecode/plate favicon), discordx (the X of its wordmark,
// discordx-ts/discordx) and HowLongToBeat (its site's H). Solid Queue has
// no mark of its own: a plain Lucide glyph stands in.
export const DRAWN_MARKS: Record<string, (mark: Mark) => ReactElement> = {
  baseui: ({ size, className }) => (
    <svg viewBox="4 0 26 28" width={size} height={size} aria-hidden className={className} fill="currentColor">
      <path d="M18.6251 7.00119C18.2806 6.97886 18 7.27506 18 7.63782V28C23.5228 28 28 23.2948 28 17.4905C28 11.9069 23.8568 7.3403 18.6251 7.00119Z" />
      <path fillRule="evenodd" d="M16 11.2V14V28C10.4771 28 6 22.9856 6 16.8V14V0C11.5228 0 16 5.0144 16 11.2Z" />
    </svg>
  ),
  plate: ({ size, className }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className}>
      <rect width="24" height="24" rx="2" fill="currentColor" />
      <path d="M5 12h14" stroke="var(--background)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  discordx: ({ size, className }) => (
    <svg viewBox="2520 0 420 447.38" width={size} height={size} aria-hidden className={className} fill="currentColor">
      <path d="M2530.9,437.28v-5l147-209.49L2537.21,14.51V10.1h102.22l92.13,145.13L2824.32,10.1h102.85v4.41l-142,208.23,148.28,209.49v5H2830.63l-99.07-147-98.44,147Z" />
    </svg>
  ),
  hltb: ({ size, className }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className} fill="currentColor">
      <path fillRule="evenodd" d="M7.5 2h9v20h-9z M11.4 2h1.2v8.6h-1.2z M11.4 13.4h1.2V22h-1.2z" />
    </svg>
  ),
  solidqueue: ({ size, className }) => (
    <ListOrdered width={size} height={size} aria-hidden className={className} strokeWidth={1.75} />
  ),
};
