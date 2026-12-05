// The shared GameDB browse toolbar's URL and labels (www cohesive-browse):
// one search, filter popovers and sort popovers over /games, /franchises,
// /platforms and /companies. Pure and client-safe; the components live in
// components/browse.

export type BrowseOption = {
  value: string;
  label: string;
  shortLabel?: string;
  ariaLabel?: string;
};

export type BrowseLink = { label: string; href: string };

export type BrowseFilterSection = {
  param: string;
  label: string;
  options: BrowseOption[];
  multiple?: boolean;
  defaultValue?: string;
  layout?: "list" | "grid";
  links?: BrowseLink[];
};

export type BrowseSort = {
  param: string;
  options: BrowseOption[];
  defaultValue: string;
};

export type BrowseSearchConfig = {
  param?: string;
  id: string;
  label: string;
  placeholder: string;
  defaultValue: string;
};

export type BrowseToolbarProps = {
  search: BrowseSearchConfig;
  filters?: BrowseFilterSection[];
  sort?: BrowseSort;
};

// A section's picked values: the single URL value or its default (so an
// empty default picks the "" option), or a multi section's comma list.
export function filterValues(params: URLSearchParams, section: BrowseFilterSection): string[] {
  if (section.multiple) {
    return (params.get(section.param) ?? "").split(",").filter(Boolean);
  }
  return [params.get(section.param) ?? section.defaultValue ?? ""];
}

// A default is not an active filter; a multi section is on with any value.
export function isFilterActive(params: URLSearchParams, section: BrowseFilterSection): boolean {
  return section.multiple
    ? filterValues(params, section).length > 0
    : params.has(section.param);
}

export function activeFilterCount(
  params: URLSearchParams,
  sections: BrowseFilterSection[],
): number {
  return sections.filter((section) => isFilterActive(params, section)).length;
}

// The Filter key's label: "Filter" closed; the picked value (or short label)
// alone; one section's value count; or the number of active sections.
export function filterSummary(params: URLSearchParams, sections: BrowseFilterSection[]): string {
  const active = sections.filter((section) => isFilterActive(params, section));
  if (active.length === 0) return "Filter";
  if (active.length > 1) return `Filters · ${active.length}`;
  const section = active[0];
  const values = filterValues(params, section);
  if (values.length > 1) return `${section.label} · ${values.length}`;
  const option = section.options.find((o) => o.value === values[0]);
  return option?.shortLabel ?? option?.label ?? values[0];
}

export function sortValue(params: URLSearchParams, sort: BrowseSort): string {
  return params.get(sort.param) ?? sort.defaultValue;
}

export function sortLabel(params: URLSearchParams, sort: BrowseSort): string {
  const value = sortValue(params, sort);
  return (
    sort.options.find((o) => o.value === value)?.label ??
    sort.options.find((o) => o.value === sort.defaultValue)?.label ??
    value
  );
}

// A pick starts from page one and keeps every other part of the address.
export function toggleFilter(
  params: URLSearchParams,
  section: BrowseFilterSection,
  value: string,
): URLSearchParams {
  const next = new URLSearchParams(params);
  next.delete("page");
  if (section.multiple) {
    const values = filterValues(params, section);
    const kept = values.includes(value)
      ? values.filter((v) => v !== value)
      : [...values, value];
    if (kept.length) next.set(section.param, kept.join(","));
    else next.delete(section.param);
    return next;
  }
  const current = params.get(section.param) ?? section.defaultValue ?? "";
  if (current === value || value === section.defaultValue || value === "") {
    next.delete(section.param);
  } else {
    next.set(section.param, value);
  }
  return next;
}

// Clears every filter section (not the search, the sort or unknown params).
export function clearFilters(
  params: URLSearchParams,
  sections: BrowseFilterSection[],
): URLSearchParams {
  const next = new URLSearchParams(params);
  for (const section of sections) next.delete(section.param);
  next.delete("page");
  return next;
}

export function setSort(params: URLSearchParams, sort: BrowseSort, value: string): URLSearchParams {
  const next = new URLSearchParams(params);
  next.delete("page");
  if (value === sort.defaultValue) next.delete(sort.param);
  else next.set(sort.param, value);
  return next;
}

export function setQuery(
  params: URLSearchParams,
  param: string,
  value: string,
): URLSearchParams {
  const next = new URLSearchParams(params);
  next.delete("page");
  const trimmed = value.trim();
  if (trimmed) next.set(param, trimmed);
  else next.delete(param);
  return next;
}

export function browseHref(pathname: string, params: URLSearchParams): string {
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
