import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ThemeReleaseEntry } from "@/lib/theme-releases";
import { ThemeSpecimen } from "./theme-specimen";
import { ThemeStrip, type StripState } from "./theme-strip";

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
const idle: StripState = { confirming: false, busy: false, shown: true, error: null };
const noop = () => {};

const render = (entry: ThemeReleaseEntry, state: Partial<StripState> = {}) =>
  renderToStaticMarkup(
    <ThemeStrip
      entry={entry}
      state={{ ...idle, shown: entry.released, ...state }}
      defaultName="Monthly Issue"
      headingId="t"
      onPick={noop}
      onConfirm={noop}
      onCancel={noop}
    />,
  );

describe("ThemeStrip", () => {
  it("locks the club default: a stamp, no control", () => {
    const html = render(monthly);
    expect(html).toContain('data-slot="desk-stamp"');
    expect(html).toContain("Club default");
    expect(html).not.toContain('data-slot="toggle-group-item"');
  });

  it("shows a released Theme's release and its Released / Unreleased control", () => {
    const html = render(aero);
    expect(html).toContain('<span class="whitespace-nowrap">Released <strong>30 Nov 2026</strong> by <strong>Ana</strong></span>');
    expect(html).toContain("<strong>12 Members</strong>");
    const items = html.match(/<button[^>]*data-slot="toggle-group-item"[^>]*>/g) ?? [];
    expect(items).toHaveLength(2);
    expect(items[1]).toContain('aria-pressed="true"');
    expect(items[1]).toContain('data-tone="live"');
    expect(html).not.toContain("<fieldset");
  });

  it("opens the unrelease confirm with who it reaches", () => {
    const html = render(aero, { confirming: true });
    expect(html).toContain("<fieldset");
    expect(html).toContain("Unrelease Frutiger Aero?");
    expect(html).toContain("Chosen by 12 Members. They&#x27;ll see Monthly Issue until it&#x27;s released again.");
    expect(html).toMatch(/aria-expanded="true"[^>]*>Unreleased/);
  });

  it("says a Theme the seed released was released at launch, naming no one", () => {
    const html = render({ ...aero, released_by: "system", released_by_name: null });
    expect(html).toContain('<span class="whitespace-nowrap">Released at launch, <strong>30 Nov 2026</strong></span>');
    expect(html).not.toContain("System");
    expect(html).not.toContain("</strong> by");
  });

  it("says an unreleased Theme isn't released", () => {
    const html = render({ ...aero, released: false, released_by: null, released_at: null, chosen_count: 1 });
    expect(html).toContain(
      '<span class="whitespace-nowrap">Not released</span> · <span class="whitespace-nowrap">chosen by <strong>1 Member</strong></span>',
    );
  });

  it("marks a saved release for the Theme's stamp, and nothing before", () => {
    expect(render(aero)).not.toContain("data-moment");
    expect(render(aero, { stamped: true })).toContain('data-moment="released"');
  });

  it("shows a save's error", () => {
    expect(render(aero, { error: "Nope." })).toContain('role="alert"');
  });
});

describe("ThemeSpecimen", () => {
  // The frame itself is drawn only in the browser, once the box is measured.
  it("holds a muted box of desktop's shape, a picture only", () => {
    const html = renderToStaticMarkup(<ThemeSpecimen theme="aero" page="gotm" />);
    expect(html).toMatch(/^<div data-slot="theme-specimen-frame" aria-hidden="true" class="[^"]*aspect-\[1440\/900\][^"]*bg-muted/);
    expect(html).not.toContain("<iframe");
  });
});
