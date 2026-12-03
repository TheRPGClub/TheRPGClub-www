import type { PointerEvent } from "react";

// What the pointer rests on in the Radial (an arc, its label or its list
// row, by the row's key), so all three light together. Mouse only: a tap
// on a phone is a press, never a lingering hover.
export interface RadialHover {
  hovered: string | null;
  onHover: (key: string | null) => void;
}

export function hoverHandlers({ onHover }: RadialHover, key: string) {
  return {
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && onHover(key),
    onPointerLeave: (e: PointerEvent) => e.pointerType === "mouse" && onHover(null),
  };
}
