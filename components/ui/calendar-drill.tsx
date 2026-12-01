"use client"

import * as React from "react"
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  MONTH_NAMES,
  monthCells,
  pickMonth,
  pickYear,
  yearCells,
  yearMoves,
  yearPageEnd,
  yearPageMoves,
  type CalendarBounds,
  type DrillCell,
  type DrillState,
} from "@/lib/calendar-drill"

// The calendar's drill-down parts (lib/calendar-drill.ts holds the rules):
// the month's name as a button, and the year and month grids drawn in place
// of the days. Each part carries a data-slot for the Themes (api ADR-0008):
// calendar-drill (the heading button), calendar-cells (a grid) and
// calendar-cell, flagged data-current, data-selected, data-today and
// data-disabled.

export interface CalendarDrillState {
  heading?: React.ReactNode
  drill: DrillState
  setDrill: (next: DrillState, focus?: "heading" | "days") => void
  bounds: CalendarBounds
  selected?: Date
  today: Date
  focusHeading: boolean
}

export const CalendarDrillContext = React.createContext<CalendarDrillState | null>(null)

function useDrill(): CalendarDrillState {
  const state = React.useContext(CalendarDrillContext)
  if (!state) throw new Error("A calendar drill part sits outside its Calendar.")
  return state
}

// The day grid's heading: "November 2026", opening the years.
export function CalendarDrillHeading() {
  const { drill, setDrill, focusHeading } = useDrill()
  const ref = React.useRef<HTMLButtonElement>(null)
  // Back from the years by Escape, focus lands where the drill began.
  React.useEffect(() => {
    if (focusHeading) ref.current?.focus()
  }, [focusHeading])
  const name = `${MONTH_NAMES[drill.month.getMonth()]} ${drill.month.getFullYear()}`
  return (
    <DrillButton ref={ref} aria-label={`${name}: choose month and year`} onClick={() => setDrill({ ...drill, view: "years" })}>
      {name}
    </DrillButton>
  )
}

function DrillButton({ children, className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="calendar-drill"
      className={cn("inline-flex w-fit min-w-0 items-center gap-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronDownIcon aria-hidden className="size-4 shrink-0" />
    </button>
  )
}

// The year or month grid, in place of the days.
export function CalendarDrillPanel({ className }: { className?: string }) {
  const { drill } = useDrill()
  return (
    <div data-slot="calendar" data-view={drill.view} className={cn("w-full", className)}>
      {drill.view === "years" ? <YearGrid /> : <MonthGrid />}
    </div>
  )
}

function YearGrid() {
  const { drill, setDrill, bounds, selected, today } = useDrill()
  const [pageEnd, setPageEnd] = React.useState(() => yearPageEnd(bounds, drill.month.getFullYear()))
  const moves = yearPageMoves(bounds, pageEnd)
  const cells = yearCells(bounds, pageEnd, drill.month, selected, today)
  return (
    <>
      <PanelHead
        title={<span data-slot="calendar-caption-label">{`${cells[0].value} – ${pageEnd}`}</span>}
        prev={moves.prev ? () => setPageEnd(pageEnd - 12) : undefined}
        next={moves.next ? () => setPageEnd(pageEnd + 12) : undefined}
        prevLabel="Previous twelve years"
        nextLabel="Next twelve years"
      />
      <CellGrid label="Years">
        {cells.map((cell) => (
          <Cell key={cell.value} cell={cell} onClick={() => setDrill(pickYear(bounds, drill, cell.value))}>
            {cell.value}
          </Cell>
        ))}
      </CellGrid>
    </>
  )
}

function MonthGrid() {
  const { drill, setDrill, bounds, selected, today } = useDrill()
  const year = drill.month.getFullYear()
  const moves = yearMoves(bounds, drill.month)
  const step = (by: number) => setDrill(pickYear(bounds, drill, year + by))
  return (
    <>
      <PanelHead
        title={
          <DrillButton aria-label={`${year}: choose another year`} onClick={() => setDrill({ ...drill, view: "years" })}>
            {year}
          </DrillButton>
        }
        prev={moves.prev ? () => step(-1) : undefined}
        next={moves.next ? () => step(1) : undefined}
        prevLabel="Previous year"
        nextLabel="Next year"
      />
      <CellGrid label={`Months of ${year}`}>
        {monthCells(bounds, drill.month, selected, today).map((cell) => (
          <Cell key={cell.value} cell={cell} aria-label={`${MONTH_NAMES[cell.value]} ${year}`} onClick={() => setDrill(pickMonth(drill, cell.value), "days")}>
            {MONTH_NAMES[cell.value].slice(0, 3)}
          </Cell>
        ))}
      </CellGrid>
    </>
  )
}

function PanelHead({ title, prev, next, prevLabel, nextLabel }: { title: React.ReactNode; prev?: () => void; next?: () => void; prevLabel: string; nextLabel: string }) {
  const { heading } = useDrill()
  return (
    <div data-slot="calendar-caption" className="relative flex min-h-10 w-full items-end pr-18">
      <div className="flex min-w-0 flex-col gap-1">
        {heading && <span data-slot="calendar-heading">{heading}</span>}
        {title}
      </div>
      <div className="absolute top-0 right-0 flex items-center gap-0.5">
        <CalendarNavButton aria-label={prevLabel} disabled={!prev} onClick={prev}>
          <ChevronLeftIcon aria-hidden className="size-4" />
        </CalendarNavButton>
        <CalendarNavButton aria-label={nextLabel} disabled={!next} onClick={next}>
          <ChevronRightIcon aria-hidden className="size-4" />
        </CalendarNavButton>
      </div>
    </div>
  )
}

// A 3x4 grid; the arrow keys move between its enabled cells.
function CellGrid({ label, children }: { label: string; children: React.ReactNode }) {
  const move = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 } as Record<string, number>)[event.key]
    if (!step) return
    const cells = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-slot=calendar-cell]")]
    let i = cells.indexOf(document.activeElement as HTMLButtonElement)
    if (i < 0) return
    event.preventDefault()
    for (i += step; i >= 0 && i < cells.length; i += step) {
      if (!cells[i].disabled) return cells[i].focus()
    }
  }
  return (
    <div role="group" aria-label={label} data-slot="calendar-cells" onKeyDown={move} className="mt-3 grid grid-cols-3 gap-1.5">
      {children}
    </div>
  )
}

function Cell({ cell, ...props }: React.ComponentProps<"button"> & { cell: DrillCell }) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const onShow = cell.current
  // Land on the year or month on show, so the keyboard picks up from there.
  React.useEffect(() => {
    if (onShow) ref.current?.focus()
  }, [onShow])
  return (
    <button
      ref={ref}
      type="button"
      data-slot="calendar-cell"
      data-current={cell.current ? "" : undefined}
      data-selected={cell.selected ? "" : undefined}
      data-today={cell.today ? "" : undefined}
      data-disabled={cell.disabled ? "" : undefined}
      disabled={cell.disabled}
      aria-pressed={cell.selected}
      aria-current={cell.today ? "date" : undefined}
      className="relative flex h-14 items-center justify-center outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none"
      {...props}
    />
  )
}

export function CalendarNavButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="calendar-nav"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none aria-disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}
