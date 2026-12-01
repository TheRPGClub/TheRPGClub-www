"use client"

import * as React from "react"
import { DayPicker, type DayButtonProps, type MonthCaptionProps } from "react-day-picker"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { boundsOf, escapeDrill, firstOfMonth, type DrillState } from "@/lib/calendar-drill"
import {
  CalendarDrillContext,
  CalendarDrillHeading,
  CalendarDrillPanel,
  CalendarNavButton,
  type CalendarDrillState,
} from "@/components/ui/calendar-drill"

// The shadcn calendar (react-day-picker), one month at day precision (spec
// api#451). Its look is the Theme's (api ADR-0008): every part carries a
// data-slot, and a day button carries a data attribute for each modifier it
// has (data-selected, data-today, data-outside, data-disabled, and any
// custom modifier the caller passes, such as data-span for the days between
// two picked ones, or data-anchor for the other end of that span).
//
// The month's name opens a drill-down (owner pick, 2026-12-01): a 3x4 grid
// of years, then of months, then the days, so a far day takes three picks
// instead of paging back month by month. Escape steps back one level before
// the popover closes. The months reached keep to startMonth..endMonth (else
// fifty years back; see lib/calendar-drill.ts).

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  heading,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  // A small line above the month's name (what is being picked: "Started").
  heading?: React.ReactNode
}) {
  const { defaultMonth, startMonth, endMonth, today, onMonthChange } = props
  const selected = "selected" in props && props.selected instanceof Date ? props.selected : undefined
  const now = today ?? new Date()
  const bounds = boundsOf(startMonth, endMonth, now)
  const [drill, setDrillState] = React.useState<DrillState>(() => ({
    view: "days",
    month: firstOfMonth(defaultMonth ?? now),
  }))
  // Where focus goes when the days come back: the heading (by Escape) or the
  // day grid (after picking a month).
  const [focus, setFocus] = React.useState<"heading" | "days" | null>(null)
  const setDrill = (next: DrillState, then?: "heading" | "days") => {
    setFocus(next.view === "days" ? (then ?? null) : null)
    if (next.month.getTime() !== drill.month.getTime()) onMonthChange?.(next.month)
    setDrillState(next)
  }
  const state: CalendarDrillState = {
    heading, drill, setDrill, bounds, selected, today: now, focusHeading: focus === "heading",
  }
  // Escape in the years or months steps back a level, and stops there so
  // the popover stays open; on the days it closes the popover as before.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Escape") return
    const back = escapeDrill(drill)
    if (!back) return
    event.preventDefault()
    event.stopPropagation()
    setDrill(back, "heading")
  }

  return (
    <CalendarDrillContext.Provider value={state}>
      <div onKeyDown={onKeyDown} className="contents">
        {drill.view !== "days" ? (
          <CalendarDrillPanel className={className} />
        ) : (
          <DayPicker
            showOutsideDays={showOutsideDays}
            weekStartsOn={1}
            className={cn("group/calendar w-full", className)}
            autoFocus={focus === "days" || undefined}
            classNames={{
              root: "w-full",
              months: "relative flex flex-col",
              month: "flex w-full flex-col gap-1.5",
              nav: "absolute top-0 right-0 flex items-center gap-0.5",
              month_caption: "flex min-h-10 w-full items-end pr-18",
              month_grid: "w-full border-collapse",
              weekdays: "grid grid-cols-7 gap-0.5",
              week: "mt-0.5 grid grid-cols-7 gap-0.5",
              day: "relative p-0 text-center",
              hidden: "invisible",
              ...classNames,
            }}
            components={{
              Root: CalendarRoot,
              MonthCaption: CalendarCaption,
              PreviousMonthButton: CalendarNavButton,
              NextMonthButton: CalendarNavButton,
              Chevron: CalendarChevron,
              Weekday: CalendarWeekday,
              DayButton: CalendarDayButton,
              ...components,
            }}
            {...props}
            month={drill.month}
            onMonthChange={(month) => setDrill({ view: "days", month })}
            startMonth={bounds.from}
            endMonth={bounds.to}
          />
        )}
      </div>
    </CalendarDrillContext.Provider>
  )
}

// Module-level parts, so a re-render never remounts them (focus stays put).
function CalendarRoot({ className, rootRef, ...props }: React.ComponentProps<"div"> & { rootRef?: React.Ref<HTMLDivElement> }) {
  return <div data-slot="calendar" ref={rootRef} className={className} {...props} />
}

function CalendarCaption({ calendarMonth, displayIndex, children, ...props }: MonthCaptionProps) {
  // Day-picker's own props and its caption label: the drill's heading
  // button names the month instead.
  void calendarMonth
  void displayIndex
  void children
  const { heading } = React.useContext(CalendarDrillContext) ?? {}
  return (
    <div data-slot="calendar-caption" {...props}>
      <div className="flex w-full min-w-0 flex-col gap-1">
        {heading && <span data-slot="calendar-heading">{heading}</span>}
        <CalendarDrillHeading />
      </div>
    </div>
  )
}

function CalendarChevron({ className, orientation }: { className?: string; orientation?: "up" | "down" | "left" | "right" }) {
  const Icon = orientation === "left" ? ChevronLeftIcon : orientation === "right" ? ChevronRightIcon : ChevronDownIcon
  return <Icon aria-hidden className={cn("size-4", className)} />
}

function CalendarWeekday(props: React.ComponentProps<"th">) {
  return <th data-slot="calendar-weekday" {...props} className="py-1" />
}

function CalendarDayButton({ className, day, modifiers, ...props }: DayButtonProps) {
  void day
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  // data-selected, data-today, data-span... for each modifier the day has.
  const flags = Object.fromEntries(
    Object.entries(modifiers)
      .filter(([name, on]) => on && name !== "focused")
      .map(([name]) => [`data-${name.replaceAll("_", "-")}`, ""])
  )

  return (
    <button
      ref={ref}
      type="button"
      data-slot="calendar-day"
      {...flags}
      className={cn(
        "relative flex h-9 w-full items-center justify-center outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
