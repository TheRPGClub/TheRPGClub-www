"use client";

import type { ComponentType } from "react";
import Github from "@iconify-react/simple-icons/github";
import { cn } from "@/lib/utils";

type Glyph = ComponentType<{ width?: string; height?: string; className?: string; "aria-hidden"?: boolean }>;

// Brand marks by Simple Icons key, one colour (the current text colour).
// The About bands add their tools' marks here (www#273).
const ICONS: Record<string, Glyph> = {
  github: Github,
};

export function TechIcon({ icon, size = 20, className }: { icon: string; size?: number; className?: string }) {
  const Glyph = ICONS[icon];
  if (!Glyph) return null;
  return <Glyph width={`${size}`} height={`${size}`} aria-hidden className={cn("shrink-0", className)} />;
}
