"use client";

import type { ComponentType } from "react";
import Backblaze from "@iconify-react/simple-icons/backblaze";
import Discorddotjs from "@iconify-react/simple-icons/discorddotjs";
import Flydotio from "@iconify-react/simple-icons/flydotio";
import Github from "@iconify-react/simple-icons/github";
import Igdb from "@iconify-react/simple-icons/igdb";
import Neon from "@iconify-react/simple-icons/neon";
import Nextdotjs from "@iconify-react/simple-icons/nextdotjs";
import Nodedotjs from "@iconify-react/simple-icons/nodedotjs";
import Playstation from "@iconify-react/simple-icons/playstation";
import Postgresql from "@iconify-react/simple-icons/postgresql";
import ReactMark from "@iconify-react/simple-icons/react";
import Retroachievements from "@iconify-react/simple-icons/retroachievements";
import Ruby from "@iconify-react/simple-icons/ruby";
import Rubyonrails from "@iconify-react/simple-icons/rubyonrails";
import Shadcnui from "@iconify-react/simple-icons/shadcnui";
import Sqlite from "@iconify-react/simple-icons/sqlite";
import Steam from "@iconify-react/simple-icons/steam";
import Tailwindcss from "@iconify-react/simple-icons/tailwindcss";
import Typescript from "@iconify-react/simple-icons/typescript";
import Vercel from "@iconify-react/simple-icons/vercel";
import { cn } from "@/lib/utils";
import { DRAWN_MARKS } from "@/components/about/drawn-marks";

type Glyph = ComponentType<{ width?: string; height?: string; className?: string; "aria-hidden"?: boolean }>;

// Brand marks by Simple Icons key, one colour (the current text colour).
const ICONS: Record<string, Glyph> = {
  backblaze: Backblaze, discorddotjs: Discorddotjs, flydotio: Flydotio, github: Github, igdb: Igdb,
  neon: Neon, nextdotjs: Nextdotjs, nodedotjs: Nodedotjs, playstation: Playstation, postgresql: Postgresql,
  react: ReactMark, retroachievements: Retroachievements, ruby: Ruby, rubyonrails: Rubyonrails,
  shadcnui: Shadcnui, sqlite: Sqlite, steam: Steam, tailwindcss: Tailwindcss, typescript: Typescript,
  vercel: Vercel,
};

// A brand mark in the current text colour: Simple Icons first, then the
// marks drawn from their projects. An unknown key draws nothing.
export function TechIcon({ icon, size = 20, className }: { icon: string; size?: number; className?: string }) {
  const Drawn = DRAWN_MARKS[icon];
  if (Drawn) return <Drawn size={size} className={cn("shrink-0", className)} />;
  const Glyph = ICONS[icon];
  if (!Glyph) return null;
  return <Glyph width={`${size}`} height={`${size}`} aria-hidden className={cn("shrink-0", className)} />;
}
