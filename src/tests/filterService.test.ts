
import { describe, it, expect } from "vitest";

import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import {
  DEFAULT_FILTERS,
} from "../types/filter";

import {
  getAvailableStates,
  filterCompanies,
  calculateFacets,
  sortCompanies,
} from "../services/filterService";

const companies: Company[] = [

  {
    company_number: "TEST001",
    name: "Alpha Technologies Private Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2020-01-01",
    status: "Active",
    paid_up_capital_inr: 500000,
  },

  {
    company_number: "TEST002",
    name: "Beta Technologies Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2010-01-01",
    status: "Strike Off",
    paid_up_capital_inr: 100000,
  },

  {
    company_number: "TEST003",
    name: "Gamma Industries Limited",
    old_name: null,
    state: "Kerala",
    incorporated: "2024-01-01",
    status: "Active",
    paid_up_capital_inr: 900000,
  },

  {
    company_number: "TEST004",
    name: "Delta Industries Limited",
    old_name: null,
    state: "Karnataka",
    incorporated: "2015-01-01",
    status: "Amalgamated",
    paid_up_capital_inr: 300000,
  },

];

const results: SearchResult[] = companies.map(
  (company, index) => ({

    company,

    score: 100 - index * 10,

    matchType: "partial",

    matchedField: "name",

  })
);

const states = getAvailableStates(companies);

describe("Available states", () => {

  it("returns unique states in alphabetical order", () => {

    expect(states).toEqual([
      "Karnataka",
      "Kerala",
      "Tamil Nadu",
    ]);

  });

  it("handles an empty company dataset", () => {

    expect(getAvailableStates([]))
      .toEqual([]);

  });

});

describe("Company filtering", () => {

  it("returns all results with default filters", () => {

    expect(
      filterCompanies(results, DEFAULT_FILTERS)
    ).toHaveLength(4);

  });

  it("filters companies by state", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

    });

    expect(filtered).toHaveLength(2);

    expect(
      filtered.every(
        result =>
          result.company.state === "Tamil Nadu"
      )
    ).toBe(true);

  });

  it("filters companies by status", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      status: "Active",

    });

    expect(filtered).toHaveLength(2);

  });

  it("combines state and status using AND", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

      status: "Active",

    });

    expect(filtered).toHaveLength(1);

    expect(filtered[0].company.company_number)
      .toBe("TEST001");

  });

  it("returns no results for incompatible filters", () => {

    expect(
      filterCompanies(results, {

        ...DEFAULT_FILTERS,

        state: "Kerala",

        status: "Strike Off",

      })
    ).toHaveLength(0);

  });

  it("does not modify original search results", () => {

    filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

    });

    expect(results).toHaveLength(4);

  });

});

describe("Dynamic facet counts", () => {

  it("calculates initial state counts", () => {

    const facets = calculateFacets(
      results,
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.states.find(
        option => option.value === "Tamil Nadu"
      )?.count
    ).toBe(2);

  });

  it("calculates initial status counts", () => {

    const facets = calculateFacets(
      results,
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.statuses.find(
        option => option.value === "Active"
      )?.count
    ).toBe(2);

  });

  it("updates state counts using selected status", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        status: "Active",

      }
    );

    expect(
      facets.states.find(
        option => option.value === "Tamil Nadu"
      )?.count
    ).toBe(1);

    expect(
      facets.states.find(
        option => option.value === "Karnataka"
      )?.count
    ).toBe(0);

  });

  it("updates status counts using selected state", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        state: "Tamil Nadu",

      }
    );

    expect(
      facets.statuses.find(
        option => option.value === "Active"
      )?.count
    ).toBe(1);

    expect(
      facets.statuses.find(
        option => option.value === "Strike Off"
      )?.count
    ).toBe(1);

  });

  it("keeps alternative states available", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        state: "Tamil Nadu",

        status: "Active",

      }
    );

    expect(
      facets.states.find(
        option => option.value === "Kerala"
      )?.count
    ).toBe(1);

  });

  it("returns zero counts for empty search results", () => {

    const facets = calculateFacets(
      [],
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.states.every(
        option => option.count === 0
      )
    ).toBe(true);

    expect(
      facets.statuses.every(
        option => option.count === 0
      )
    ).toBe(true);

  });

});

describe("Company sorting", () => {

  it("preserves existing relevance order", () => {

    expect(
      sortCompanies(results, "relevance")
    ).toEqual(results);

  });

  it("sorts company names from A to Z", () => {

    const sorted = sortCompanies(
      results,
      "name-asc"
    );

    expect(
      sorted.map(
        result => result.company.company_number
      )
    ).toEqual([
      "TEST001",
      "TEST002",
      "TEST004",
      "TEST003",
    ]);

  });

  it("sorts company names from Z to A", () => {

    const sorted = sortCompanies(
      results,
      "name-desc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST003");

  });

  it("sorts newest companies first", () => {

    const sorted = sortCompanies(
      results,
      "date-desc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST003");

  });

  it("sorts oldest companies first", () => {

    const sorted = sortCompanies(
      results,
      "date-asc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST002");

  });

  it("sorts capital in both directions without mutation", () => {

    const originalOrder = results.map(
      result => result.company.company_number
    );

    const highest = sortCompanies(
      results,
      "capital-desc"
    );

    const lowest = sortCompanies(
      results,
      "capital-asc"
    );

    expect(highest[0].company.company_number)
      .toBe("TEST003");

    expect(lowest[0].company.company_number)
      .toBe("TEST002");

    expect(
      results.map(
        result => result.company.company_number
      )
    ).toEqual(originalOrder);

  });

});
