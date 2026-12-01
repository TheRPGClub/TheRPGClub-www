import { describe, expect, it } from "vitest";

import {
  isThemeKey,
  membersText,
  releaseDate,
  releasedCount,
  releasedAtLaunch,
  releaserName,
  releaseReachNote,
  releaseStep,
  themesText,
  unreleaseWarning,
  type ThemeReleaseEntry,
} from "./theme-releases";

const aero: ThemeReleaseEntry = {
  key: "aero",
  name: "Frutiger Aero",
  default: false,
  released: true,
  released_by: "123",
  released_by_name: "Ana",
  released_at: "2026-11-30T12:00:00Z",
  chosen_count: 12,
};
const monthly: ThemeReleaseEntry = { ...aero, key: "monthly-issue", name: "Monthly Issue", default: true };

describe("releaseStep", () => {
  it("asks before unreleasing a Theme Members have chosen", () => {
    expect(releaseStep(aero, false)).toBe("confirm");
  });

  it("unreleases at once when nobody chose it", () => {
    expect(releaseStep({ ...aero, chosen_count: 0 }, false)).toBe("save");
  });

  it("releases in one click, whatever the count", () => {
    expect(releaseStep({ ...aero, released: false }, true)).toBe("save");
    expect(releaseStep({ ...aero, released: false, chosen_count: 0 }, true)).toBe("save");
  });

  it("does nothing for the club default or the state it already has", () => {
    expect(releaseStep(monthly, false)).toBe("none");
    expect(releaseStep(aero, true)).toBe("none");
  });
});

describe("the desk's words", () => {
  it("counts Members and released Themes", () => {
    expect(membersText(1)).toBe("1 Member");
    expect(membersText(0)).toBe("0 Members");
    expect(releasedCount([monthly, aero, { ...aero, released: false }])).toBe(2);
  });

  it("warns who an unrelease reaches", () => {
    expect(unreleaseWarning(12, "Monthly Issue")).toBe(
      "Chosen by 12 Members. They'll see Monthly Issue until it's released again.",
    );
  });

  it("names the releaser and the date", () => {
    expect(releaserName(aero)).toBe("Ana");
    expect(releaserName({ released_by: "system", released_by_name: null })).toBeNull();
    expect(releaserName({ released_by: "42", released_by_name: null })).toBe("42");
    expect(releaserName({ released_by: null, released_by_name: null })).toBeNull();
    expect(releaseDate("2026-11-30T23:30:00Z")).toBe("30 Nov 2026");
    expect(releaseDate(null)).toBeNull();
  });

  it("knows a Theme the seed released at launch", () => {
    expect(releasedAtLaunch({ released_by: "system" })).toBe(true);
    expect(releasedAtLaunch(aero)).toBe(false);
    expect(releasedAtLaunch({ released_by: null })).toBe(false);
  });

  it("takes only key-shaped Theme keys", () => {
    expect(isThemeKey("monthly-issue")).toBe(true);
    expect(isThemeKey("../x")).toBe(false);
    expect(isThemeKey(3)).toBe(false);
  });
});

describe("themesText", () => {
  it("counts one Theme and many Themes", () => {
    expect(themesText(1)).toBe("1 Theme");
    expect(themesText(2)).toBe("2 Themes");
  });
});

describe("releaseReachNote", () => {
  it("says changes reach Members on their next page only while Themes is Live", () => {
    expect(releaseReachNote("live")).toBe("Changes reach Members on their next page");
    expect(releaseReachNote("preview")).toBe("Releases reach Members once Themes is Live");
    expect(releaseReachNote("off")).toBe("Releases reach Members once Themes is Live");
    expect(releaseReachNote(null)).toBe("Releases reach Members only while Themes is Live");
  });
});
