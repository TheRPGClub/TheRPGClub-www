// About's brand mark colours (spec api#535): each mark carries its brand
// colour for a dark ground and for a light ground, and the site stylesheet
// picks one by <html data-mode> (app/globals.css), so Themes stay CSS only
// (api ADR 0008). Client-safe.

// Simple Icons' brand hex per mark (simple-icons data, 2026-12). The marks
// drawn from their projects (Base UI, Plate, discordx, HowLongToBeat) and
// Solid Queue's glyph take the colour their project draws them in.
export const BRAND_HEX: Readonly<Record<string, string>> = {
  nextdotjs: "000000", react: "61DAFB", typescript: "3178C6", tailwindcss: "06B6D4", shadcnui: "000000",
  baseui: "000000", plate: "000000",
  rubyonrails: "D30001", ruby: "CC342D", postgresql: "4169E1", sqlite: "003B57", solidqueue: "000000",
  nodedotjs: "5FA04E", discorddotjs: "5865F2", discordx: "5865F2",
  vercel: "000000", flydotio: "24175B", neon: "34D59A", backblaze: "E21E29",
  igdb: "9147FF", hltb: "000000", retroachievements: "1065DF", steam: "000000", playstation: "0070D1",
};

// The grounds the rule measures against: the dark Theme's ink and the light
// Theme's white glass.
export const DARK_GROUND = "0b0b0d";
export const LIGHT_GROUND = "ffffff";

// The non-text contrast floor (WCAG 1.4.11).
const FLOOR = 3;

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Mix toward white (t > 0) or black (t < 0).
function mix(hex: string, t: number): string {
  return [0, 2, 4]
    .map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16);
      const v = t >= 0 ? c * (1 - t) + 255 * t : c * (1 + t);
      return Math.round(v).toString(16).padStart(2, "0");
    })
    .join("");
}

// A mark's colour on one ground: its brand hex when it clears 3:1; the
// Theme's type colour (undefined) for a mark as dark as a dark ground or as
// light as a light one (black marks on ink, white marks on glass); otherwise
// the hex nudged lighter (on dark) or darker (on light) until it clears.
function onGround(hex: string, ground: string, dark: boolean): string | undefined {
  if (contrast(hex, ground) >= FLOOR) return `#${hex}`;
  if (dark ? luminance(hex) < 0.012 : luminance(hex) > 0.8) return undefined;
  let t = 0;
  while (contrast(mix(hex, dark ? t : -t), ground) < FLOOR && t < 1) t += 0.05;
  return `#${mix(hex, dark ? t : -t)}`;
}

// Both colours of a mark. An unknown mark has neither and takes the Theme's
// type colour on both grounds.
export function brandColors(mark: string): { dark?: string; light?: string } {
  const hex = BRAND_HEX[mark];
  if (!hex) return {};
  return { dark: onGround(hex, DARK_GROUND, true), light: onGround(hex, LIGHT_GROUND, false) };
}
