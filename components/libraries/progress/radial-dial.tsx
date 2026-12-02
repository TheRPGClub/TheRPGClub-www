import { useId } from "react";
import { RADIAL, radialDial, type RadialRing } from "@/lib/libraries/radial";
import type { MeterPanel } from "@/lib/libraries/progress";
import { RadialLabels } from "@/components/libraries/progress/radial-labels";

// The Radial dial (design pick www#277, "Meters"): the Library's notched
// arc outside, the six biggest genres (or themes) nested inside on the same
// scale, all from the zero line at 12 o'clock counterclockwise, completed
// notches first. The labels and the centre's total sit over the drawing as
// type. The list beside it carries the same numbers, so the dial is
// decoration to assistive tech. Colours come from the Theme by `data-slot`
// (Monthly Issue: highlight notches on border-strong; Aero: amber and pearl
// gel pills round a pearl hub).
export function RadialDial({ panel }: { panel: MeterPanel }) {
  const id = useId().replace(/:/g, "");
  const dial = radialDial(panel.library.meter, panel.shown.map((r) => r.meter));
  return (
    <div data-slot="radial-dial" aria-hidden className="@container/radial relative mx-auto w-full max-w-[540px]">
      <svg viewBox={`0 0 ${RADIAL.width} ${RADIAL.height}`} className="block h-auto w-full overflow-visible">
        <defs>
          {(["on", "off"] as const).map((state) => (
            <linearGradient key={state} id={`${id}-${state}`} x1="0" x2="1" y1="0" y2="0">
              {[0, 0.3, 0.5, 0.7, 1].map((offset, i) => (
                <stop
                  key={offset}
                  offset={offset}
                  data-slot="radial-stop"
                  data-at={`${state}-${i}`}
                  className={state === "on" ? "[stop-color:var(--color-highlight)]" : "[stop-color:var(--color-border-strong)]"}
                />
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
        {dial.rings.map((ring) => (
          <Ring key={ring.key} ring={ring} gradient={id} />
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
      <RadialLabels panel={panel} rings={dial.rings} />
    </div>
  );
}

function Ring({ ring, gradient }: { ring: RadialRing; gradient: string }) {
  const { notch } = ring;
  return (
    <g
      data-slot="radial-ring"
      data-ring={ring.key === "library" ? "library" : "term"}
      style={{ "--notch-r": `${notch.width / 2}px` } as React.CSSProperties}
    >
      {ring.notches &&
        [true, false].map((on) => (
          <g key={String(on)} data-slot="radial-notches" data-done={on || undefined} fill={`url(#${gradient}-${on ? "on" : "off"})`}>
            {ring.notches!
              .filter((n) => n.on === on)
              .map((n) =>
                n.d ? (
                  <path key={n.angle} d={n.d} data-shape="sector" />
                ) : (
                  <rect
                    key={n.angle}
                    x={notch.x}
                    y={notch.y}
                    width={notch.width}
                    height={notch.height}
                    rx={0.6}
                    transform={`rotate(${n.angle} ${RADIAL.cx} ${RADIAL.cy})`}
                  />
                ),
              )}
          </g>
        ))}
      {ring.band &&
        (["done", "rest"] as const).map(
          (part) =>
            ring.band![part] && (
              <path
                key={part}
                d={ring.band![part]!}
                data-slot="radial-band"
                data-done={part === "done" || undefined}
                fill="none"
                strokeWidth={ring.thickness}
                stroke={`url(#${gradient}-${part === "done" ? "on" : "off"})`}
              />
            ),
        )}
    </g>
  );
}
