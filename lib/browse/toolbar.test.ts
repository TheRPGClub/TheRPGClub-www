import { describe, expect, it } from "vitest";
import {
  activeFilterCount,
  browseHref,
  clearFilters,
  filterSummary,
  filterValues,
  isFilterActive,
  setQuery,
  setSort,
  sortLabel,
  sortValue,
  toggleFilter,
  type BrowseFilterSection,
  type BrowseSort,
} from "./toolbar";

const params = (qs = "") => new URLSearchParams(qs);

const genre: BrowseFilterSection = {
  param: "genre",
  label: "Genre",
  multiple: true,
  options: [
    { value: "1", label: "RPG" },
    { value: "2", label: "Action" },
    { value: "3", label: "Strategy" },
  ],
};

const role: BrowseFilterSection = {
  param: "role",
  label: "Games",
  defaultValue: "developed",
  options: [
    { value: "all", label: "All" },
    { value: "developed", label: "Developed" },
    { value: "published", label: "Published" },
  ],
};

const winner: BrowseFilterSection = {
  param: "winner",
  label: "Winners",
  defaultValue: "",
  options: [
    { value: "", label: "All games" },
    { value: "gotm", label: "GOTM winners", shortLabel: "GOTM" },
  ],
};

const sort: BrowseSort = {
  param: "sort",
  defaultValue: "az",
  options: [
    { value: "az", label: "A–Z" },
    { value: "games", label: "Most games" },
  ],
};

describe("filterValues", () => {
  it("returns the single section's default when the URL says nothing", () => {
    expect(filterValues(params(), role)).toEqual(["developed"]);
    expect(filterValues(params(), winner)).toEqual([""]);
  });

  it("returns a single section's URL value", () => {
    expect(filterValues(params("role=published"), role)).toEqual(["published"]);
  });

  it("comma-splits a multi section and drops empty parts", () => {
    expect(filterValues(params("genre=1,2"), genre)).toEqual(["1", "2"]);
    expect(filterValues(params("genre="), genre)).toEqual([]);
    expect(filterValues(params(), genre)).toEqual([]);
  });
});

describe("isFilterActive", () => {
  it("ignores a default", () => {
    expect(isFilterActive(params(), role)).toBe(false);
    expect(isFilterActive(params(), winner)).toBe(false);
    expect(isFilterActive(params("role=published"), role)).toBe(true);
    expect(isFilterActive(params("winner=gotm"), winner)).toBe(true);
  });

  it("is on for a multi section with any value", () => {
    expect(isFilterActive(params(), genre)).toBe(false);
    expect(isFilterActive(params("genre=2"), genre)).toBe(true);
  });
});

describe("activeFilterCount", () => {
  it("counts sections, not values", () => {
    expect(activeFilterCount(params(), [role, genre])).toBe(0);
    expect(activeFilterCount(params("genre=1,2"), [role, genre])).toBe(1);
    expect(
      activeFilterCount(params("genre=1,2&role=published"), [role, genre]),
    ).toBe(2);
  });
});

describe("toggleFilter", () => {
  it("sets a single value and deletes it on the second click", () => {
    const once = toggleFilter(params(), role, "published");
    expect(once.get("role")).toBe("published");
    expect(toggleFilter(once, role, "published").has("role")).toBe(false);
  });

  it("deletes a single section's default or empty value", () => {
    expect(toggleFilter(params("role=published"), role, "developed").has("role")).toBe(false);
    expect(toggleFilter(params("winner=gotm"), winner, "").has("winner")).toBe(false);
  });

  it("toggles a multi value and removes the param when the last goes", () => {
    const one = toggleFilter(params(), genre, "1");
    expect(one.get("genre")).toBe("1");
    const two = toggleFilter(one, genre, "2");
    expect(two.get("genre")).toBe("1,2");
    const back = toggleFilter(two, genre, "1");
    expect(back.get("genre")).toBe("2");
    expect(toggleFilter(back, genre, "2").has("genre")).toBe(false);
  });
});

describe("URL bookkeeping", () => {
  it("deletes page and keeps the search, sort and unknown params on a filter pick", () => {
    const next = toggleFilter(params("q=ff&sort=games&view=grid&page=3"), genre, "1");
    expect(next.toString()).toBe("q=ff&sort=games&view=grid&genre=1");
  });

  it("clears every filter but keeps the search, sort and unknown params", () => {
    const next = clearFilters(
      params("q=ff&winner=gotm&genre=1,2&sort=games&page=3&view=grid"),
      [winner, genre],
    );
    expect(next.toString()).toBe("q=ff&sort=games&view=grid");
  });

  it("deletes the sort default and page, keeping the search and filters", () => {
    const next = setSort(params("q=ff&genre=1&sort=games&page=2"), sort, "az");
    expect(next.toString()).toBe("q=ff&genre=1");
    expect(setSort(params("q=ff"), sort, "games").toString()).toBe("q=ff&sort=games");
  });

  it("trims a search, deletes an empty one and always deletes page", () => {
    expect(setQuery(params("q=x&sort=games&page=2"), "q", "  zelda  ").toString()).toBe(
      "q=zelda&sort=games",
    );
    expect(setQuery(params("q=x&sort=games&page=2"), "q", "   ").toString()).toBe(
      "sort=games",
    );
  });
});

describe("filterSummary", () => {
  it("reads Filter when nothing is on", () => {
    expect(filterSummary(params(), [role, genre])).toBe("Filter");
  });

  it("reads a lone value, preferring its short label", () => {
    expect(filterSummary(params("winner=gotm"), [winner, genre])).toBe("GOTM");
    expect(filterSummary(params("role=published"), [role, genre])).toBe("Published");
  });

  it("counts one section's values", () => {
    expect(filterSummary(params("genre=1,2"), [role, genre])).toBe("Genre · 2");
  });

  it("counts several active sections", () => {
    expect(
      filterSummary(params("role=published&genre=1,2"), [role, genre]),
    ).toBe("Filters · 2");
  });
});

describe("sort", () => {
  it("falls back to the default", () => {
    expect(sortValue(params(), sort)).toBe("az");
    expect(sortLabel(params(), sort)).toBe("A–Z");
  });

  it("reads the URL's value and its label", () => {
    expect(sortValue(params("sort=games"), sort)).toBe("games");
    expect(sortLabel(params("sort=games"), sort)).toBe("Most games");
  });
});

describe("browseHref", () => {
  it("omits an empty query", () => {
    expect(browseHref("/games", params())).toBe("/games");
  });

  it("appends the query", () => {
    expect(browseHref("/franchises", params("q=tales&sort=games"))).toBe(
      "/franchises?q=tales&sort=games",
    );
  });
});
