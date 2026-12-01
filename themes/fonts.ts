import { aeroFonts } from "./aero/fonts";
import { monthlyIssueFonts } from "./monthly-issue/fonts";

// Each Theme's font-variable classes, from its own fonts.ts. The root layout
// puts the page's Theme's on <html>; a picture of another Theme (the
// Settings swatch, the desk's specimen) carries that Theme's on its own
// data-theme element, so it draws in its own type on any page. A Theme
// without fonts (the test Theme) uses system faces. Client-safe.
export const THEME_FONTS: Record<string, string> = {
  "monthly-issue": monthlyIssueFonts,
  "aero": aeroFonts,
};
