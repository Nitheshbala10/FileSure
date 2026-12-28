
import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import {
  searchCompanies,
  MAX_QUERY_LENGTH,
} from "../services/searchService";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import { normalizeText } from "../utils/normalize";

export function useCompanySearch(
  companies: Company[]
) {
  const [query, setQuery] = useState("");

  const normalizedQuery = normalizeText(query);

  const isQueryTooLong =
    query.length > MAX_QUERY_LENGTH;

  // Build the search index only when
  // the company dataset changes.

  const searchIndex = useMemo(() => {
    return createCompanySearchIndex(companies);
  }, [companies]);

  // Recalculate results when the query
  // or search index changes.

  const results = useMemo(() => {
    if (isQueryTooLong) {
      return [];
    }

    return searchCompanies(searchIndex, query);
  }, [searchIndex, query, isQueryTooLong]);

  const isEmptyQuery =
    !isQueryTooLong &&
    normalizedQuery.length === 0;

  const hasNoResults =
    !isQueryTooLong &&
    !isEmptyQuery &&
    results.length === 0;

  const directMatchCount = results.filter(
    result =>
      result.matchType !== "fuzzy" &&
      result.matchType !== "browse"
  ).length;

  const fuzzyMatchCount = results.filter(
    result => result.matchType === "fuzzy"
  ).length;

  const hasOnlyFuzzyMatches =
    fuzzyMatchCount > 0 &&
    directMatchCount === 0;

  const topResult = results[0];

  const suggestedName = hasOnlyFuzzyMatches
    ? topResult?.matchedField === "old_name"
      ? topResult.company.old_name ||
        topResult.company.name
      : topResult?.company.name ?? ""
    : "";

  function clearSearch() {
    setQuery("");
  }

  return {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    normalizedQuery,
    isEmptyQuery,
    hasNoResults,
    directMatchCount,
    fuzzyMatchCount,
    hasOnlyFuzzyMatches,
    suggestedName,
  };
}
