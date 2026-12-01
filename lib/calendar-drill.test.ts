import { describe, expect, it } from "vitest";

import {
  boundsOf,
  clampMonth,
  escapeDrill,
  monthCells,
  openDrill,
  pickMonth,
  pickYear,
  yearCells,
  yearMoves,
  yearPageEnd,
  yearPageMoves,
  type DrillState,
} from "./calendar-drill";

const day = (y: number, m: number, d = 1) => new Date(y, m - 1, d);
const TODAY = day(2026, 11, 30);
// A Finished day: no earlier than Started (9 Mar 2019), no later than today.
const BOUNDS = boundsOf(day(2019, 3, 9), TODAY, TODAY);

describe("boundsOf", () => {
  it("reads min and max at month precision", () => {
    expect(BOUNDS).toEqual({ from: day(2019, 3), to: day(2026, 11) });
  });

  it("reaches fifty years back from max without a min, and ten years past today without a max", () => {
    expect(boundsOf(undefined, TODAY, TODAY)).toEqual({ from: day(1976, 1), to: day(2026, 11) });
    expect(boundsOf(undefined, undefined, TODAY).to).toEqual(day(2036, 12));
  });
});

describe("the drill order", () => {
  it("goes heading, years, months, days", () => {
    const start: DrillState = { view: "days", month: day(2026, 11) };
    const years = openDrill(start);
    expect(years.view).toBe("years");
    const months = pickYear(BOUNDS, years, 2022);
    expect(months).toEqual({ view: "months", month: day(2022, 11) });
    expect(pickMonth(months, 2)).toEqual({ view: "days", month: day(2022, 3) });
  });

  it("keeps the month when picking a year, pulled inside the range", () => {
    const state: DrillState = { view: "years", month: day(2026, 11) };
    expect(pickYear(BOUNDS, state, 2019).month).toEqual(day(2019, 11));
    expect(pickYear(BOUNDS, { view: "years", month: day(2025, 1) }, 2019).month).toEqual(day(2019, 3));
    expect(clampMonth(BOUNDS, 2027, 5)).toEqual(day(2026, 11));
  });
});

describe("Escape", () => {
  it("steps back months to years to days, then lets the popover close", () => {
    const months: DrillState = { view: "months", month: day(2024, 3) };
    const years = escapeDrill(months);
    expect(years).toEqual({ view: "years", month: day(2024, 3) });
    const days = escapeDrill(years!);
    expect(days).toEqual({ view: "days", month: day(2024, 3) });
    expect(escapeDrill(days!)).toBeNull();
  });
});

describe("year cells", () => {
  it("pages twelve years ending on the last reachable year", () => {
    expect(yearPageEnd(BOUNDS, 2026)).toBe(2026);
    expect(yearPageEnd(BOUNDS, 2015)).toBe(2026);
    expect(yearPageEnd(BOUNDS, 2014)).toBe(2014);
    expect(yearCells(BOUNDS, 2026, day(2026, 11), undefined, TODAY).map((c) => c.value)).toEqual(
      [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
    );
  });

  it("disables the years outside min..max and stops paging at them", () => {
    const cells = yearCells(BOUNDS, 2026, day(2026, 11), undefined, TODAY);
    expect(cells.filter((c) => c.disabled).map((c) => c.value)).toEqual([2015, 2016, 2017, 2018]);
    expect(yearPageMoves(BOUNDS, 2026)).toEqual({ prev: false, next: false });
    const wide = boundsOf(undefined, TODAY, TODAY);
    expect(yearPageMoves(wide, 2026)).toEqual({ prev: true, next: false });
    expect(yearPageMoves(wide, 2014)).toEqual({ prev: true, next: true });
  });

  it("marks the year on show, the picked one and today's", () => {
    const cells = yearCells(BOUNDS, 2026, day(2024, 3), day(2023, 6, 2), TODAY);
    const at = (y: number) => cells.find((c) => c.value === y)!;
    expect(at(2024).current).toBe(true);
    expect(at(2023).selected).toBe(true);
    expect(at(2026).today).toBe(true);
  });
});

describe("month cells", () => {
  it("disables the months before min and after max", () => {
    const first = monthCells(BOUNDS, day(2019, 6), undefined, TODAY);
    expect(first.filter((c) => c.disabled).map((c) => c.value)).toEqual([0, 1]);
    const last = monthCells(BOUNDS, day(2026, 6), undefined, TODAY);
    expect(last.filter((c) => c.disabled).map((c) => c.value)).toEqual([11]);
  });

  it("marks the month on show, the picked one and today's", () => {
    const cells = monthCells(BOUNDS, day(2026, 3), day(2026, 7, 4), TODAY);
    expect(cells.find((c) => c.current)?.value).toBe(2);
    expect(cells.find((c) => c.selected)?.value).toBe(6);
    expect(cells.find((c) => c.today)?.value).toBe(10);
  });

  it("steps a year only inside the range", () => {
    expect(yearMoves(BOUNDS, day(2019, 5))).toEqual({ prev: false, next: true });
    expect(yearMoves(BOUNDS, day(2026, 5))).toEqual({ prev: true, next: false });
  });
});
