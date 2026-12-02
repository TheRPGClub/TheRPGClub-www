import { Search } from "lucide-react";
import { gameIndexHref, KIND_LABEL, yearSpan } from "@/lib/libraries/page";
import { INDEX_PATH, INDEX_TITLE } from "@/lib/libraries/index";
import type { LibraryPage } from "@/lib/libraries/types";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/templates/page-header";

// A Platform's or Company's head, as the Franchise page's: the way back to
// its index ("← Platforms", "← Companies"), the name in Anton
// with "Platform" or "Company" beside it, Find in Game Index (a Platform:
// the index's Platform facet), and the tally under the rule: games, Add-ons,
// Upcoming (each left out at none) and the years. A Company's tally follows
// its role switch.
export function LibraryHeader({ page }: { page: LibraryPage }) {
  const index = gameIndexHref(page.kind, page.id);
  const years = yearSpan(page);
  const parts: [number, string][] = [
    [page.games_count, page.games_count === 1 ? "Game" : "Games"],
    [page.add_ons_count, page.add_ons_count === 1 ? "Add-on" : "Add-ons"],
    [page.upcoming_count, "Upcoming"],
  ];
  return (
    <PageHeader
      back={{ href: INDEX_PATH[page.kind], label: INDEX_TITLE[page.kind] }}
      title={page.name}
      count={KIND_LABEL[page.kind]}
      actions={
        index && (
          <ButtonLink href={index} variant="outline">
            <Search data-icon="inline-start" />
            Find in Game Index
          </ButtonLink>
        )
      }
      description={
        <span data-slot="library-tally" className="font-label flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8rem] font-bold tracking-[0.08em] text-faint-foreground">
          {parts.filter(([n], i) => i === 0 || n > 0).map(([n, label]) => (
            <span key={label}>
              <b className="text-foreground">{n}</b> {label}
            </span>
          ))}
          {years && <b className="text-foreground">{years}</b>}
        </span>
      }
    />
  );
}
