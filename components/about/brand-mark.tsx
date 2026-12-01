import type { CSSProperties } from "react";
import type { Tool } from "@/lib/about";
import { brandColors } from "@/lib/brand-colors";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TechIcon } from "@/components/about/tech-icon";

// The mark's box; a wide, short mark is drawn at `scale` of it so every mark
// reads about the same size.
const BOX = 64;

// The mark's colours for a dark and a light ground as custom properties; the
// site stylesheet picks one by the Theme's mode (app/globals.css).
function markColors(mark: string): CSSProperties {
  const { dark, light } = brandColors(mark);
  return { ...(dark && { "--mark-dark": dark }), ...(light && { "--mark-light": light }) } as CSSProperties;
}

// One tool as its bare brand mark, no name under it: it links to the tool's
// own site, and its name and what it does for the club are the tooltip and
// the accessible name.
export function BrandMark({ tool }: { tool: Tool }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={tool.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${tool.name}: ${tool.purpose}`}
            data-slot="brand-mark"
            style={markColors(tool.mark)}
            className="inline-grid shrink-0 place-items-center rounded-[3px] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight motion-safe:hover:-translate-y-1 motion-safe:hover:scale-110"
          >
            <span style={{ width: BOX, height: BOX }} className="grid place-items-center">
              <TechIcon icon={tool.mark} size={Math.round(BOX * (tool.scale ?? 1))} />
            </span>
          </a>
        }
      />
      <TooltipContent>
        <span className="flex max-w-[16rem] flex-col gap-0.5 py-0.5">
          <span className="font-semibold">{tool.name}</span>
          <span>{tool.purpose}</span>
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
