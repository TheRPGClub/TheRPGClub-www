import { describe, expect, it } from "vitest";

import { TOOL_GROUPS } from "@/lib/about";
import { BRAND_HEX, DARK_GROUND, LIGHT_GROUND, brandColors, contrast } from "@/lib/brand-colors";

const hex = (color: string | undefined) => color?.replace("#", "") ?? "";

describe("brandColors", () => {
  it("gives a black mark the Theme's type colour on dark and keeps it black on light", () => {
    expect(brandColors("nextdotjs")).toEqual({ dark: undefined, light: "#000000" });
  });

  it("keeps a brand hex that clears 3:1 on both grounds", () => {
    expect(brandColors("typescript")).toEqual({ dark: "#3178C6", light: "#3178C6" });
  });

  it("darkens a pale mark on light until it clears 3:1, and keeps it on dark", () => {
    const { dark, light } = brandColors("react");
    expect(dark).toBe("#61DAFB");
    expect(light).not.toBe("#61DAFB");
    expect(contrast(hex(light), LIGHT_GROUND)).toBeGreaterThanOrEqual(3);
  });

  it("lightens a deep mark on dark until it clears 3:1", () => {
    const { dark } = brandColors("sqlite");
    expect(dark).not.toBe("#003B57");
    expect(contrast(hex(dark), DARK_GROUND)).toBeGreaterThanOrEqual(3);
  });

  it("leaves an unknown mark to the Theme's type colour", () => {
    expect(brandColors("nothing")).toEqual({});
  });

  it("knows the brand colour of every tool on the page, and each clears 3:1 where it has one", () => {
    for (const tool of TOOL_GROUPS.flatMap((g) => g.tools)) {
      expect(BRAND_HEX[tool.mark], tool.name).toBeDefined();
      const { dark, light } = brandColors(tool.mark);
      if (dark) expect(contrast(hex(dark), DARK_GROUND), tool.name).toBeGreaterThanOrEqual(3);
      if (light) expect(contrast(hex(light), LIGHT_GROUND), tool.name).toBeGreaterThanOrEqual(3);
    }
  });
});
