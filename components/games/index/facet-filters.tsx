import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchFacetOptions } from "@/lib/games/games-index";
import { gamesIndexHref, type WinnerFilter } from "@/lib/games/index-href";
import { anyFacet, FACETS, type Facets } from "@/lib/games/index-facets";
import { FacetFilter } from "@/components/games/index/facet-filter";

// The row of facet filters under the search, with a way back to every game
// once one is on. A facet with no options (its read failed) isn't offered.
// Each picked Platform links to its page (www#279), whole Library and all.
export async function FacetFilters({
  q,
  winner,
  facets,
}: {
  q: string;
  winner: WinnerFilter;
  facets: Facets;
}) {
  const options = await fetchFacetOptions();
  const platforms = options.platform.filter((o) => facets.platform.includes(o.id));
  return (
    <div role="group" aria-label="Filter games" className="flex flex-wrap items-center gap-2">
      {FACETS.filter(({ key }) => options[key].length > 0).map(({ key, label }) => (
        <FacetFilter
          key={key}
          facet={key}
          label={label}
          options={options[key]}
          q={q}
          winner={winner}
          facets={facets}
        />
      ))}
      {platforms.map((p) => (
        <Link key={p.id} href={`/platforms/${p.id}`} className={`${LINK} inline-flex items-center gap-1`}>
          {p.name} Library
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      ))}
      {anyFacet(facets) && (
        <Link
          href={gamesIndexHref({ q, winner })}
          className={LINK}
        >
          Clear filters
        </Link>
      )}
    </div>
  );
}

const LINK = "font-label ml-1 text-sm text-foreground underline decoration-gotm decoration-2 underline-offset-4 hover:text-highlight";
