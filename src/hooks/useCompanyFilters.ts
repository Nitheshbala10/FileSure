
import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import type {
  CompanyFilters,
  SortOption,
} from "../types/filter";

import {
  DEFAULT_FILTERS,
} from "../types/filter";

import {
  getAvailableStates,
  filterCompanies,
  calculateFacets,
  sortCompanies,
} from "../services/filterService";

export function useCompanyFilters(
  companies: Company[],
  searchResults: SearchResult[]
) {

  const [filters, setFilters] =
    useState<CompanyFilters>({
      ...DEFAULT_FILTERS,
    });

  const availableStates = useMemo(() => {

    return getAvailableStates(companies);

  }, [companies]);

  const facets = useMemo(() => {

    return calculateFacets(
      searchResults,
      availableStates,
      filters
    );

  }, [searchResults, availableStates, filters]);

  const filteredResults = useMemo(() => {

    return filterCompanies(
      searchResults,
      filters
    );

  }, [searchResults, filters]);

  const sortedResults = useMemo(() => {

    return sortCompanies(
      filteredResults,
      filters.sortBy
    );

  }, [filteredResults, filters.sortBy]);

  function setState(state: string) {

    setFilters(previous => ({
      ...previous,
      state,
    }));
  }

  function setStatus(
    status: CompanyFilters["status"]
  ) {

    setFilters(previous => ({
      ...previous,
      status,
    }));
  }

  function setSortBy(sortBy: SortOption) {

    setFilters(previous => ({
      ...previous,
      sortBy,
    }));
  }

  function resetFilters() {

    setFilters({
      ...DEFAULT_FILTERS,
    });
  }

  const activeFilterCount =
    Number(filters.state !== "all") +
    Number(filters.status !== "all");

  const hasActiveFilters =
    activeFilterCount > 0;

  const hasCustomSort =
    filters.sortBy !== "relevance";

  const hasFilteredOutResults =
    searchResults.length > 0 &&
    sortedResults.length === 0;

  return {

    filters,
    facets,
    results: sortedResults,

    setState,
    setStatus,
    setSortBy,
    resetFilters,

    activeFilterCount,
    hasActiveFilters,
    hasCustomSort,
    hasFilteredOutResults,

    totalSearchResults: searchResults.length,

    totalFilteredResults: sortedResults.length,
  };
}
