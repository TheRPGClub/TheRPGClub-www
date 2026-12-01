import { describe, expect, it } from "vitest";

import { specimenHref, specimenPage, specimenSrc } from "./theme-preview";

describe("specimenPage", () => {
  it.each(["dashboard", "settings", "gotm"])("reads %s", (value) => {
    expect(specimenPage(value)).toBe(value);
  });

  it.each([undefined, null, "", "admin", "toString", "__proto__", ["gotm"]])("falls back to the dashboard for %j", (value) => {
    expect(specimenPage(value)).toBe("dashboard");
  });
});

describe("specimenSrc", () => {
  it("opens the page in the Theme", () => {
    expect(specimenSrc("gotm", "aero")).toBe("/gotm?theme-preview=aero");
    expect(specimenSrc("dashboard", "monthly-issue")).toBe("/dashboard?theme-preview=monthly-issue");
  });
});

describe("specimenHref", () => {
  it("keeps the pick in the desk's URL, the default without a param", () => {
    expect(specimenHref("dashboard")).toBe("/admin/themes");
    expect(specimenHref("settings")).toBe("/admin/themes?specimen=settings");
  });
});
