"use client";

import { useEffect, useRef, useState } from "react";
import { specimenSrc, type SpecimenPage } from "@/lib/theme-preview";
import { cn } from "@/lib/utils";

// The page is drawn at desktop size, then scaled down to the card.
const FRAME_W = 1440;
const FRAME_H = 900;

// The box every specimen sits in, whether it draws or not: desktop's
// shape at the card's width, so nothing moves as a frame arrives.
export const SPECIMEN_BOX = "relative w-full overflow-hidden aspect-[1440/900]";

// A Theme's specimen on the desk's Themes tool (spec api#530, owner pick
// 2026-11-30): a live window onto a real page of the site, worn in that
// Theme whatever the viewer wears (`?theme-preview=`, staff only; see
// lib/theme-preview.ts). It is a picture only: out of the tab order, hidden
// from assistive tech, and deaf to the pointer. Until the frame has loaded
// the box shows a muted fill of the same size.
export function ThemeSpecimen({ theme, page }: { theme: string; page: SpecimenPage }) {
  const src = specimenSrc(page, theme);
  const box = useRef<HTMLDivElement>(null);
  // Null until measured, so the frame is first drawn already at its scale
  // (and only in the browser, where its load is heard).
  const [scale, setScale] = useState<number | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / FRAME_W);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} data-slot="theme-specimen-frame" aria-hidden className={cn(SPECIMEN_BOX, "bg-muted")}>
      {scale !== null && (
        <iframe
          key={src}
          src={src}
          title=""
          tabIndex={-1}
          aria-hidden
          loading="lazy"
          onLoad={() => setLoadedSrc(src)}
          className={cn(
            "pointer-events-none absolute top-0 left-0 origin-top-left border-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-300",
            loadedSrc === src && "opacity-100",
          )}
          style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}
