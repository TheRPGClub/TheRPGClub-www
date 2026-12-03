"use client";

import { useId } from "react";
import { termFromKey } from "@/lib/libraries/filter";
import { NOTCH_STATES, RADIAL, radialDial, type NotchState } from "@/lib/libraries/radial";
import type { MeterPanel } from "@/lib/libraries/progress";
import { useLibraryFilter } from "@/components/libraries/filter/filter-context";
import { RadialLabels } from "@/components/libraries/progress/radial-labels";
import { Ring } from "@/components/libraries/progress/radial-ring";
import { hoverHandlers, type RadialHover } from "@/components/libraries/progress/radial-hover";

// The Radial dial (design pick www#277, "Meters"): the Library's notched
// arc outside, the six biggest genres (or themes) nested inside on the same
// scale, all from the zero line at 12 o'clock counterclockwise, completed
// notches first, then those played but not finished. The labels and the centre's total sit over the drawing as
// type. The list beside it carries the same numbers, so the dial is
// decoration to assistive tech. Colours come from the Theme by `data-slot`
// (Monthly Issue: highlight notches, the Franchise legend's faint grey for
// played, on border-strong; Aero: green, blue and pearl gel pills round a
// pearl hub, the Franchise dials' colours). Pressing an arc or its label
// filters the games below to that genre (the list's rows do the same for
// the keyboard); the other arcs fade while one is picked. Resting the
// pointer on an arc, its label or its list row lights the three together
// and fades the rest.
export function RadialDial({ panel, hover }: { panel: MeterPanel; hover: RadialHover }) {
  const id = useId().replace(/:/g, "");
  const dial = radialDial(panel.library.meter, panel.shown.map((r) => r.meter));
  const { current, toggle } = useLibraryFilter();
  const rows = [panel.library, ...panel.shown];
  return (
    <div
      data-slot="radial-dial"
      data-hovering={hover.hovered !== null || undefined}
      aria-hidden
      className="group/radial @container/radial relative mx-auto w-full max-w-[540px]"
    >
      <svg viewBox={`0 0 ${RADIAL.width} ${RADIAL.height}`} className="block h-auto w-full overflow-visible">
        <defs>
          {NOTCH_STATES.map((state) => (
            <linearGradient key={state} id={`${id}-${state}`} x1="0" x2="1" y1="0" y2="0">
              {[0, 0.3, 0.5, 0.7, 1].map((offset, i) => (
                <stop key={offset} offset={offset} data-slot="radial-stop" data-at={`${STOP[state]}-${i}`} className={STOP_COLOUR[state]} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <circle data-slot="radial-hub" className="hidden" cx={RADIAL.cx} cy={RADIAL.cy} r={dial.hub} />
        {dial.scale.map((s) => (
          <text
            key={s.value}
            x={s.x}
            y={s.y}
            textAnchor="middle"
            dominantBaseline="central"
            data-slot="radial-scale"
            className="font-label fill-faint-foreground text-[10px] font-bold max-sm:text-[13px]"
          >
            {s.value}
          </text>
        ))}
        {dial.rings.map((ring, i) => (
          <Ring
            key={ring.key}
            ring={ring}
            gradient={id}
            picked={rows[i].key === current}
            faded={current !== null && i > 0 && rows[i].key !== current}
            hovered={rows[i].key === hover.hovered}
            hoverProps={hoverHandlers(hover, rows[i].key)}
            onPick={() => toggle(termFromKey(rows[i].key))}
          />
        ))}
        <line
          data-slot="radial-zero"
          x1={RADIAL.cx}
          x2={RADIAL.cx}
          y1={dial.zero.y1}
          y2={dial.zero.y2}
          strokeWidth={2}
          className="stroke-foreground"
        />
      </svg>
      <RadialLabels panel={panel} rings={dial.rings} hover={hover} />
    </div>
  );
}

// The gradient stops' names (a Theme's `data-at`) and Monthly's colours.
const STOP: Record<NotchState, string> = { done: "on", played: "played", rest: "off" };
const STOP_COLOUR: Record<NotchState, string> = {
  done: "[stop-color:var(--color-highlight)]",
  played: "[stop-color:var(--color-faint-foreground)]",
  rest: "[stop-color:var(--color-border-strong)]",
};
