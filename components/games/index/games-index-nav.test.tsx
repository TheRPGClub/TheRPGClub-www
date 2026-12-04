import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GamesIndexNav, type GamesIndexSection } from "./games-index-nav";

const SECTIONS: readonly { key: GamesIndexSection; href: string }[] = [
  { key: "games", href: "/games" },
  { key: "franchises", href: "/franchises" },
  { key: "platforms", href: "/platforms" },
  { key: "companies", href: "/companies" },
];

const html = (current: GamesIndexSection = "games") =>
  renderToStaticMarkup(<GamesIndexNav current={current} />);
const cells = (current: GamesIndexSection = "games") =>
  [...html(current).matchAll(/<a\b[^>]*class="([^"]*)"/g)].map((match) => match[1]);

describe("GamesIndexNav", () => {
  it("links the four GameDB sections in order", () => {
    const markup = html();
    expect(markup).toMatch(/<nav[^>]*aria-label="GameDB sections"/);

    const hrefs = [...markup.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map((match) => match[1]);
    expect(hrefs).toEqual(["/games", "/franchises", "/platforms", "/companies"]);
  });

  it.each(SECTIONS)("marks only the $key cell current on its route", ({ key, href }) => {
    const markup = html(key);
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);

    const currentHrefs = [...markup.matchAll(/<a\b([^>]*)>/g)]
      .map((match) => match[1])
      .filter((attributes) => attributes.includes('aria-current="page"'))
      .map((attributes) => /href="([^"]*)"/.exec(attributes)?.[1]);
    expect(currentHrefs).toEqual([href]);
  });

  it("puts the approved decorative 16px icon before every label", () => {
    const markup = html();
    const icons = [...markup.matchAll(/<svg[^>]*class="([^"]*)"[^>]*>/g)].map((match) => match[1]);
    expect(icons).toHaveLength(4);
    expect(icons.every((icon) => icon.includes("size-4"))).toBe(true);
    expect(markup.match(/aria-hidden="true"/g)).toHaveLength(4);

    const names = markup.match(/lucide-(?:gamepad2|library|monitor|building2)\b/g);
    expect(names).toEqual(["lucide-gamepad2", "lucide-library", "lucide-monitor", "lucide-building2"]);
  });

  it("keeps 48px cells and a visible focus outline", () => {
    const markup = html();
    const classes = cells();
    expect(classes).toHaveLength(4);
    classes.forEach((className) => expect(className.split(/\s+/)).toContain("h-12"));

    expect(markup).toContain("focus-visible:outline-2");
    expect(markup).toContain("focus-visible:outline-solid");
    expect(markup).toMatch(/focus-visible:(?:-outline-offset|outline-offset-\[?-)/);
  });
});
