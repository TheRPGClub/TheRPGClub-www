import { describe, expect, it } from "vitest";
import { liveIconUrl } from "./icon-url";

const LIVE =
  "https://shared.akamai.steamstatic.com/community_assets/images/apps/1799840/cc346c6502e52936ff24342c05fd54f6f7f8b5ee.jpg";

describe("liveIconUrl", () => {
  it("rewrites a legacy Steam Achievement icon onto the live community_assets host", () => {
    expect(
      liveIconUrl(
        "https://steamcdn-a.akamaihd.net/steamcommunity/public/images/apps/1799840/cc346c6502e52936ff24342c05fd54f6f7f8b5ee.jpg",
      ),
    ).toBe(LIVE);
  });

  it("rewrites the other retired hosts and http, keeping named files", () => {
    expect(
      liveIconUrl("http://media.steampowered.com/steamcommunity/public/images/apps/620/WAKE_UP.jpg"),
    ).toBe("https://shared.akamai.steamstatic.com/community_assets/images/apps/620/WAKE_UP.jpg");
  });

  it("passes an already-live Steam URL through unchanged", () => {
    expect(liveIconUrl(LIVE)).toBe(LIVE);
    const fastly =
      "https://shared.fastly.steamstatic.com/community_assets/images/apps/620/BLUE_GEL_BW.jpg";
    expect(liveIconUrl(fastly)).toBe(fastly);
  });

  it("passes other Providers' and foreign URLs through unchanged", () => {
    for (const url of [
      "https://media.retroachievements.org/Images/014402.png",
      "https://image.api.playstation.com/NPWR20188_00.png",
      "https://cdn.example/wake.jpg",
    ]) {
      expect(liveIconUrl(url)).toBe(url);
    }
  });

  it("leaves a non-icon Steam path alone", () => {
    const url = "https://steamcommunity.com/stats/620/achievements/";
    expect(liveIconUrl(url)).toBe(url);
  });

  it("returns null for a missing or blank URL", () => {
    expect(liveIconUrl(null)).toBeNull();
    expect(liveIconUrl(undefined)).toBeNull();
    expect(liveIconUrl("")).toBeNull();
    expect(liveIconUrl("  ")).toBeNull();
  });
});
