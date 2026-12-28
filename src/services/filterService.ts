
import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import type {
  CompanyFilters,
  FilterFacets,
  SortOption,
} from "../types/filter";

import {
  VALID_STATUSES,
} from "../utils/validateCompany";

export function getAvailableStates(
  companies: Company[]
): string[] {

  return Array.from(
    new Set(
      companies.map(company => company.state)
    )
  ).sort((a, b) => a.localeCompare(b));
}

export function filterCompanies(
  results: SearchResult[],
  filters: CompanyFilters
): SearchResult[] {

  return results.filter(({ company }) => {

    const matchesState =
      filters.state === "all" ||
      company.state === filters.state;

    const matchesStatus =
      filters.status === "all" ||
      company.status === filters.status;

    return matchesState && matchesStatus;

  });
}

export function calculateFacets(
  results: SearchResult[],
  availableStates: string[],
  filters: CompanyFilters
): FilterFacets {

  const stateCounts = new Map<string, number>();

  const statusCounts = new Map<string, number>();

  let allStatesCount = 0;

  let allStatusesCount = 0;

  for (const { company } of results) {

    // State counts respect the selected status.

    if (
      filters.status === "all" ||
      company.status === filters.status
    ) {

      stateCounts.set(
        company.state,
        (stateCounts.get(company.state) ?? 0) + 1
      );

      allStatesCount++;
    }

    // Status counts respect the selected state.

    if (
      filters.state === "all" ||
      company.state === filters.state
    ) {

      statusCounts.set(
        company.status,
        (statusCounts.get(company.status) ?? 0) + 1
      );

      allStatusesCount++;
    }
  }

  return {

    states: [

      {
        value: "all",
        label: "All states",
        count: allStatesCount,
      },

      ...availableStates.map(state => ({

        value: state,
        label: state,
        count: stateCounts.get(state) ?? 0,

      })),

    ],

    statuses: [

      {
        value: "all",
        label: "All statuses",
        count: allStatusesCount,
      },

      ...VALID_STATUSES.map(status => ({

        value: status,
        label: status,
        count: statusCounts.get(status) ?? 0,

      })),

    ],
  };
}

export function sortCompanies(
  results: SearchResult[],
  sortBy: SortOption
): SearchResult[] {

  const sortedResults = [...results];

  // Preserve the existing hybrid search order.

  if (sortBy === "relevance") {
    return sortedResults;
  }

  return sortedResults.sort((a, b) => {

    let comparison = 0;

    switch (sortBy) {

      case "name-asc":

        comparison = a.company.name.localeCompare(
          b.company.name
        );

        break;

      case "name-desc":

        comparison = b.company.name.localeCompare(
          a.company.name
        );

        break;

      case "date-asc":

        comparison =
          a.company.incorporated.localeCompare(
            b.company.incorporated
          );

        break;

      case "date-desc":

        comparison =
          b.company.incorporated.localeCompare(
            a.company.incorporated
          );

        break;

      case "capital-asc":

        comparison =
          a.company.paid_up_capital_inr -
          b.company.paid_up_capital_inr;

        break;

      case "capital-desc":

        comparison =
          b.company.paid_up_capital_inr -
          a.company.paid_up_capital_inr;

        break;
    }

    if (comparison !== 0) {
      return comparison;
    }

    // Prefer stronger search matches when
    // the selected sorting values are equal.

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    const nameComparison =
      a.company.name.localeCompare(b.company.name);

    if (nameComparison !== 0) {
      return nameComparison;
    }

    return a.company.company_number.localeCompare(
      b.company.company_number
    );

  });
}
