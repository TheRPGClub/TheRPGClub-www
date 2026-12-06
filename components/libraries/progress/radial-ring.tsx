import { NOTCH_STATES, RADIAL, type RadialRing } from "@/lib/libraries/radial";
import type { hoverHandlers } from "@/components/libraries/progress/radial-hover";

// One arc of the Radial dial: its notches (or, too fine to draw apart, its
// bands) in the dial's gradients, over a wide clear stroke that takes the
// press. Pressing it picks its genre (the Library's arc clears the pick);
// while one is picked the other arcs fade. The one under the pointer (or
// under its label or list row) glows and the rest fade.
export function Ring({
  ring,
  gradient,
  picked,
  faded,
  hovered,
  hoverProps,
  onPick,
}: {
  ring: RadialRing;
  gradient: string;
  picked: boolean;
  faded: boolean;
  hovered: boolean;
  hoverProps: ReturnType<typeof hoverHandlers>;
  onPick: () => void;
}) {
  const { notch } = ring;
  return (
    <g
      data-slot="radial-ring"
      data-ring={ring.key === "library" ? "library" : "term"}
      data-picked={picked || undefined}
      data-faded={faded || undefined}
      data-hovered={hovered || undefined}
      onClick={onPick}
      {...hoverProps}
      className="cursor-pointer transition-[opacity,filter] duration-200 data-faded:opacity-30 group-data-hovering/radial:opacity-35 data-hovered:opacity-100! data-hovered:brightness-160"
      style={{ "--notch-r": `${notch.width / 2}px` } as React.CSSProperties}
    >
      <circle
        data-slot="radial-hit"
        cx={RADIAL.cx}
        cy={RADIAL.cy}
        r={ring.outer - ring.thickness / 2}
        fill="none"
        stroke="transparent"
        strokeWidth={ring.thickness + 3}
        pointerEvents="stroke"
      />
      {ring.notches &&
        NOTCH_STATES.map((state) => (
          <g
            key={state}
            data-slot="radial-notches"
            data-state={state}
            data-done={state === "done" || undefined}
            fill={`url(#${gradient}-${state})`}
          >
            {ring.notches!
              .filter((n) => n.state === state)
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
        NOTCH_STATES.map(
          (part) =>
            ring.band![part] && (
              <path
                key={part}
                d={ring.band![part]!}
                data-slot="radial-band"
                data-state={part}
                data-done={part === "done" || undefined}
                fill="none"
                strokeWidth={ring.thickness}
                stroke={`url(#${gradient}-${part})`}
              />
            ),
        )}
    </g>
  );
}
