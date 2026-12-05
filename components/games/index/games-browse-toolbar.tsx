import { fetchFacetOptions } from "@/lib/games/games-index";
import { FACETS, type Facets } from "@/lib/games/index-facets";
import type { BrowseFilterSection } from "@/lib/browse/toolbar";
import { BrowseToolbar } from "@/components/browse/browse-toolbar";

// /games' shared browse toolbar: Winners (where Voting & GOTM is shown) and
// every facet with options in the one Filter popover, multi-select, with a
// selected Platform's Library links. No sort.
export async function GamesBrowseToolbar({
  q,
  facets,
  gotm,
  clubTotal,
}: {
  q: string;
  facets: Facets;
  gotm: boolean;
  clubTotal: string | null;
}) {
  const options = await fetchFacetOptions();
  const filters: BrowseFilterSection[] = [];

  if (gotm) {
    filters.push({
      param: "winner",
      label: "Winners",
      defaultValue: "",
      options: [
        { value: "", label: "All games" },
        { value: "gotm", label: "GOTM winners", shortLabel: "GOTM" },
        { value: "nr_gotm", label: "NR-GOTM winners", shortLabel: "NR-GOTM" },
      ],
    });
  }

  for (const { key, label } of FACETS) {
    if (options[key].length === 0) continue;
    const links =
      key === "platform"
        ? options.platform
            .filter((o) => facets.platform.includes(o.id))
            .map((o) => ({ label: `${o.name} Library`, href: `/platforms/${o.id}` }))
        : [];
    filters.push({
      param: key,
      label,
      multiple: true,
      options: options[key].map((o) => ({ value: String(o.id), label: o.name })),
      ...(links.length > 0 ? { links } : {}),
    });
  }

  return (
    <BrowseToolbar
      search={{
        id: "games-search",
        label: "Search games",
        placeholder: clubTotal ? `Search ${clubTotal} games…` : "Search games…",
        defaultValue: q,
      }}
      filters={filters}
    />
  );
}
