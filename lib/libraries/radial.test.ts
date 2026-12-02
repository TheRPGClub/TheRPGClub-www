import { describe, expect, it } from "vitest";
import { RADIAL, radialDial, radialPercent, scaleStep } from "./radial";

describe("radialDial", () => {
  it("draws one notch per game on one scale, completed ones from the zero line", () => {
    const dial = radialDial({ done: 31, total: 91 }, [{ done: 26, total: 74 }, { done: 0, total: 12 }]);
    const [library, rpg, small] = dial.rings;
    expect(dial.empty).toBe(false);
    expect(library.notches).toHaveLength(91);
    expect(rpg.notches).toHaveLength(74);
    expect(small.notches).toHaveLength(12);
    // Every notch the same angle: 270 / 91 degrees, counterclockwise.
    const step = 270 / 91;
    expect(library.notches![0].angle).toBeCloseTo(-step / 2, 1);
    expect(rpg.notches![1].angle).toBeCloseTo(-step * 1.5, 1);
    expect(library.notches![90].angle).toBeCloseTo(-270 + step / 2, 1);
    expect(library.notches!.filter((n) => n.on)).toHaveLength(31);
    expect(library.notches![30].on).toBe(true);
    expect(library.notches![31].on).toBe(false);
    expect(small.notches!.some((n) => n.on)).toBe(false);
  });

  it("runs the played notches after the completed ones, then the rest", () => {
    const dial = radialDial({ done: 2, played: 3, total: 40 }, [{ done: 1, played: 1, total: 4 }]);
    const [library, term] = dial.rings;
    expect(library.notches!.slice(0, 6).map((n) => n.state)).toEqual(["done", "done", "played", "played", "played", "rest"]);
    expect(library.notches!.filter((n) => n.state === "played")).toHaveLength(3);
    expect(library.notches![2].on).toBe(false);
    expect(term.notches!.map((n) => n.state)).toEqual(["done", "played", "rest", "rest"]);
  });

  it("keeps played within what is left, and reads none when absent", () => {
    const dial = radialDial({ done: 3, played: 9, total: 4 }, [{ done: 0, total: 2 }]);
    expect(dial.rings[0].notches!.map((n) => n.state)).toEqual(["done", "done", "done", "played"]);
    expect(dial.rings[1].notches!.every((n) => n.state === "rest")).toBe(true);
  });

  it("nests the term arcs inside the Library arc, labels at each ring", () => {
    const dial = radialDial({ done: 1, total: 10 }, Array.from({ length: 8 }, () => ({ done: 0, total: 2 })));
    // Six term arcs at most.
    expect(dial.rings).toHaveLength(7);
    const outers = dial.rings.map((r) => r.outer);
    expect([...outers].sort((a, b) => b - a)).toEqual(outers);
    expect(dial.rings[0].labelY).toBe(RADIAL.cy - 256 + 10);
    expect(dial.zero.y1).toBeLessThan(dial.rings[0].notch.y);
    expect(dial.hub).toBeGreaterThan(40);
  });

  it("draws ticks for a Library of 34 games or more", () => {
    const dial = radialDial({ done: 1, total: 34 }, [{ done: 0, total: 5 }]);
    expect(dial.rings.map((r) => r.shape)).toEqual(["tick", "tick"]);
    expect(dial.rings[0].notches![0].d).toBeNull();
  });

  it("draws a small Library's notches as arc blocks on every ring", () => {
    const dial = radialDial({ done: 2, total: 3 }, [{ done: 2, total: 3 }]);
    expect(dial.rings.map((r) => r.shape)).toEqual(["sector", "sector"]);
    const [first, second] = dial.rings[0].notches!;
    expect(first.d).toMatch(/^M 267\.\d+ 12\.\d+ A 256 256 0 0 0 .* L .* A 236 236 0 0 1 .* Z$/);
    expect(second.d).not.toEqual(first.d);
    expect(dial.scale.map((s) => s.value)).toEqual([1, 2, 3]);
    // One game: a block of most of the sweep takes the large arc.
    expect(radialDial({ done: 0, total: 1 }, []).rings[0].notches![0].d).toMatch(/A 256 256 0 1 0 /);
  });

  it("merges notches too fine to draw apart into a band", () => {
    const dial = radialDial({ done: 0, total: 900 }, [{ done: 100, total: 800 }]);
    expect(dial.rings[0].notches).toBeNull();
    expect(dial.rings[0].band).toEqual({ done: null, played: null, rest: expect.stringMatching(/^M /) });
    expect(dial.rings[1].band?.done).toMatch(/ 0 0 0 /);
    expect(dial.rings[1].band?.rest).toMatch(/ 0 1 0 /);
  });

  it("gives a band its played arc between the completed part and the rest", () => {
    const dial = radialDial({ done: 100, played: 50, total: 900 }, []);
    const band = dial.rings[0].band!;
    const end = (d: string) => d.split(" ").slice(-2).join(" ");
    const start = (d: string) => d.split(" ").slice(1, 3).join(" ");
    expect(start(band.played!)).toBe(end(band.done!));
    expect(start(band.rest!)).toBe(end(band.played!));
  });

  it("caps a term's count at the Library's and counts done within it", () => {
    const dial = radialDial({ done: 5, total: 4 }, [{ done: 9, total: 9 }]);
    expect(dial.rings[0].notches!.filter((n) => n.on)).toHaveLength(4);
    expect(dial.rings[1].notches).toHaveLength(4);
  });

  it("is empty for an empty Library, without term arcs or scale", () => {
    const dial = radialDial({ done: 0, total: 0 }, [{ done: 0, total: 0 }]);
    expect(dial.empty).toBe(true);
    expect(dial.rings).toHaveLength(1);
    expect(dial.rings[0].notches).toEqual([]);
    expect(dial.scale).toEqual([]);
  });

  it("numbers the scale every 1, 2 or 5 times ten, about ten round", () => {
    expect(radialDial({ done: 0, total: 91 }, []).scale.map((s) => s.value)).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90]);
    const ten = radialDial({ done: 0, total: 91 }, []).scale[0];
    // The sketch's "10": up and left of the centre, between the arcs.
    expect(ten.x).toBeCloseTo(157.9, 0);
    expect(ten.y).toBeCloseTo(71.2, 0);
  });
});

describe("scaleStep", () => {
  it.each([
    [3, 1],
    [19, 2],
    [40, 5],
    [91, 10],
    [101, 10],
    [156, 20],
    [400, 50],
    [1200, 100],
  ])("%i games step %i", (total, step) => {
    expect(scaleStep(total)).toBe(step);
  });
});

describe("radialPercent", () => {
  it("places a drawing point as a share of the box", () => {
    expect(radialPercent(270, "x")).toBe("50%");
    expect(radialPercent(268, "y")).toBe("50%");
  });
});
