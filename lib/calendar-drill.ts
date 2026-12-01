// The calendar's drill-down (owner pick, 2026-12-01): the month's name opens
// a 3x4 grid of years, a year opens a 3x4 grid of months, and a month opens
// its days. Escape steps back one level (months, years, days) before the
// popover closes. Pure and client-safe: the calendar primitive draws what
// these return.

export type CalendarView = "days" | "months" | "years";

// The first and last months that can be reached, each the 1st of its month.
export interface CalendarBounds {
  from: Date;
  to: Date;
}

export interface DrillCell {
  value: number;
  disabled: boolean;
  // The year or month on show.
  current: boolean;
  // Holds the picked day.
  selected: boolean;
  // Holds today.
  today: boolean;
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// How far back the calendar reaches when nothing sets a first day, and how
// far forward when nothing sets a last one.
export const YEARS_BACK = 50;
export const YEARS_AHEAD = 10;
export const PAGE = 12;

export function firstOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

// min..max at month precision; else YEARS_BACK before the last month, and
// YEARS_AHEAD past today when nothing caps it.
export function boundsOf(start: Date | undefined, end: Date | undefined, today: Date): CalendarBounds {
  const to = end ? firstOfMonth(end) : new Date(today.getFullYear() + YEARS_AHEAD, 11, 1);
  const from = start ? firstOfMonth(start) : new Date(to.getFullYear() - YEARS_BACK, 0, 1);
  return { from, to };
}

const key = (year: number, month: number) => year * 12 + month;
const keyOf = (date: Date) => key(date.getFullYear(), date.getMonth());

export function reachable(bounds: CalendarBounds, year: number, month: number): boolean {
  return key(year, month) >= keyOf(bounds.from) && key(year, month) <= keyOf(bounds.to);
}

// The month a jump lands on, pulled back inside the bounds.
export function clampMonth(bounds: CalendarBounds, year: number, month: number): Date {
  const k = Math.min(Math.max(key(year, month), keyOf(bounds.from)), keyOf(bounds.to));
  return new Date(Math.floor(k / 12), k % 12, 1);
}

// Pages of twelve years end on the last reachable year, so the first page
// is the most recent twelve. The last year of the page holding `year`.
export function yearPageEnd(bounds: CalendarBounds, year: number): number {
  const last = bounds.to.getFullYear();
  return last - PAGE * Math.max(0, Math.floor((last - year) / PAGE));
}

export function yearPageMoves(bounds: CalendarBounds, pageEnd: number) {
  return {
    prev: pageEnd - PAGE + 1 > bounds.from.getFullYear(),
    next: pageEnd < bounds.to.getFullYear(),
  };
}

export function yearCells(bounds: CalendarBounds, pageEnd: number, month: Date, selected: Date | undefined, today: Date): DrillCell[] {
  return Array.from({ length: PAGE }, (_, i) => {
    const year = pageEnd - PAGE + 1 + i;
    return {
      value: year,
      disabled: year < bounds.from.getFullYear() || year > bounds.to.getFullYear(),
      current: year === month.getFullYear(),
      selected: selected?.getFullYear() === year,
      today: today.getFullYear() === year,
    };
  });
}

export function monthCells(bounds: CalendarBounds, month: Date, selected: Date | undefined, today: Date): DrillCell[] {
  const year = month.getFullYear();
  const holds = (date: Date | undefined, i: number) => date?.getFullYear() === year && date.getMonth() === i;
  return MONTH_NAMES.map((_, i) => ({
    value: i,
    disabled: !reachable(bounds, year, i),
    current: month.getMonth() === i,
    selected: holds(selected, i),
    today: holds(today, i),
  }));
}

// The months view's ‹ › step a year, kept inside the bounds.
export function yearMoves(bounds: CalendarBounds, month: Date) {
  const year = month.getFullYear();
  return { prev: year > bounds.from.getFullYear(), next: year < bounds.to.getFullYear() };
}

export interface DrillState {
  view: CalendarView;
  month: Date;
}

// The heading opens the years.
export function openDrill(state: DrillState): DrillState {
  return { ...state, view: "years" };
}

// A year opens its months, on the same month where it can.
export function pickYear(bounds: CalendarBounds, state: DrillState, year: number): DrillState {
  return { view: "months", month: clampMonth(bounds, year, state.month.getMonth()) };
}

// A month opens its days.
export function pickMonth(state: DrillState, month: number): DrillState {
  return { view: "days", month: new Date(state.month.getFullYear(), month, 1) };
}

// Escape steps back one level: months to years, years to days. Null on the
// days, where Escape closes the popover.
export function escapeDrill(state: DrillState): DrillState | null {
  if (state.view === "months") return { ...state, view: "years" };
  if (state.view === "years") return { ...state, view: "days" };
  return null;
}
