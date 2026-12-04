import Link from "next/link";
import { Building2, Gamepad2, Library, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

// The GameDB's Contents strip: one ruled band across the page, four equal
// cells on hairlines like an issue's contents line; the open cell carries the
// 3px you-are-here bar on its top edge. Two by two on a phone. Aero restyles
// it as one glass window with a blue tint on the open cell (games.css).
const SECTIONS = [
  { key: "games", label: "Games", href: "/games", icon: Gamepad2 },
  { key: "franchises", label: "Franchises", href: "/franchises", icon: Library },
  { key: "platforms", label: "Platforms", href: "/platforms", icon: Monitor },
  { key: "companies", label: "Companies", href: "/companies", icon: Building2 },
] as const;

export type GamesIndexSection = (typeof SECTIONS)[number]["key"];

export function GamesIndexNav({ current }: { current: GamesIndexSection }) {
  return (
    <nav
      data-slot="games-index-nav"
      aria-label="GameDB sections"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4"
    >
      {SECTIONS.map(({ key, label, href, icon: Icon }) => {
        const on = key === current;
        return (
          <Link
            key={href}
            data-slot="games-index-nav-cell"
            href={href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "font-label flex h-12 items-center justify-center gap-2 bg-card px-3 text-[0.95rem] whitespace-nowrap transition-colors outline-none",
              "focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-highlight",
              on
                ? "text-foreground shadow-[inset_0_3px_0_var(--color-gotm)]"
                : "text-faint-foreground hover:bg-muted hover:text-dim-foreground",
            )}
          >
            <Icon aria-hidden className="size-4 shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
