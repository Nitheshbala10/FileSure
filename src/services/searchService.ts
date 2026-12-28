import type {
  IndexedCompany,
  MatchField,
  MatchType,
  SearchResult,
} from "../types/search";

import type {
  CompanySearchIndex,
} from "./searchIndex";

import {
  validateSearchQuery,
} from "../utils/validateSearchQuery";

import {
  normalizeText,
  normalizeCompanyName,
  normalizeCompanyNumber,
} from "../utils/normalize";

import {
  MAX_QUERY_LENGTH,
  MIN_FUZZY_QUERY_LENGTH,
} from "../constants/searchConfig";

export {
  MAX_QUERY_LENGTH,
} from "../constants/searchConfig";

const MAX_FUZZY_RESULTS = 30;

const FIELD_WEIGHTS = {
  name: {
    exact: 95,
    prefix: 80,
    partial: 60,
  },

  old_name: {
    exact: 90,
    prefix: 75,
    partial: 55,
  },

  company_number: {
    exact: 100,
    prefix: 70,
    partial: 50,
  },
};

type DirectMatchType = Exclude<
  MatchType,
  "browse" | "fuzzy"
>;

function matchCompany(
  record: IndexedCompany,
  nameQuery: string,
  numberQuery: string
): SearchResult | null {

  const fields: MatchField[] = [
    "name",
    "old_name",
    "company_number",
  ];

  let bestMatch: SearchResult | null = null;

  for (const field of fields) {

    const value = record[field];

    const query =
      field === "company_number"
        ? numberQuery
        : nameQuery;

    if (!value || !query) {
      continue;
    }

    let matchType: DirectMatchType;

    if (value === query) {

      matchType = "exact";

    } else if (value.startsWith(query)) {

      matchType = "prefix";

    } else if (value.includes(query)) {

      matchType = "partial";

    } else {

      continue;

    }

    const score =
      FIELD_WEIGHTS[field][matchType];

    if (!bestMatch || score > bestMatch.score) {

      bestMatch = {
        company: record.company,
        score,
        matchType,
        matchedField: field,
      };

    }
  }

  return bestMatch;
}

// Determine whether fuzzy searching is appropriate.

function shouldRunFuzzySearch(
  query: string
): boolean {

  // Prevent fuzzy searching for short queries.

  if (query.length < MIN_FUZZY_QUERY_LENGTH) {
    return false;
  }

  // Avoid approximate matching for queries
  // containing numbers or registration identifiers.

  if (/\p{N}/u.test(query)) {
    return false;
  }

  // Require at least one letter.

  return /\p{L}/u.test(query);
}

export function searchCompanies(
  index: CompanySearchIndex,
  rawQuery: string
): SearchResult[] {

  // Step 1: Validate the search query.

  const validation =
    validateSearchQuery(rawQuery);

  if (!validation.valid) {
    return [];
  }

  if (rawQuery.length > MAX_QUERY_LENGTH) {
    return [];
  }

  const normalizedQuery =
    normalizeText(rawQuery);

  // Step 2: Handle empty searches.

  if (!normalizedQuery) {

    return index.records.map(record => ({
      company: record.company,
      score: 0,
      matchType: "browse",
      matchedField: null,
    }));

  }

  // Step 3: Prepare field-specific queries.

  const nameQuery =
    normalizeCompanyName(normalizedQuery);

  const numberQuery =
    normalizeCompanyNumber(normalizedQuery);

  // Step 4: Store unique matching companies.

  const resultMap =
    new Map<string, SearchResult>();

  // Step 5: Perform direct searching.

  for (const record of index.records) {

    const result = matchCompany(
      record,
      nameQuery,
      numberQuery
    );

    if (result) {

      resultMap.set(
        result.company.company_number,
        result
      );

    }
  }

  // Step 6: Perform approximate searching.
  // Fuse.js runs only when the query satisfies
  // all fuzzy search requirements.

  const fuzzyResults =
    shouldRunFuzzySearch(nameQuery)
      ? index.fuse.search(nameQuery)
      : [];

  let addedFuzzyResults = 0;

  for (const fuzzyResult of fuzzyResults) {

    const company =
      fuzzyResult.item.company;

    const companyNumber =
      company.company_number;

    // Never replace a stronger direct match.

    if (resultMap.has(companyNumber)) {
      continue;
    }

    const fuzzyScore =
      fuzzyResult.score ?? 1;

    const score = Math.max(
      0,
      40 * (1 - fuzzyScore)
    );

    const matchedField: MatchField =
      fuzzyResult.matches?.some(
        match => match.key === "name"
      )
        ? "name"
        : "old_name";

    resultMap.set(companyNumber, {
      company,
      score,
      matchType: "fuzzy",
      matchedField,
      fuzzyScore,
    });

    addedFuzzyResults++;

    // Limit additional approximate matches.

    if (
      addedFuzzyResults >= MAX_FUZZY_RESULTS
    ) {
      break;
    }
  }

  // Step 7: Convert the Map into an array.

  const results =
    Array.from(resultMap.values());

  // Step 8: Rank all matching companies.

  return results.sort((a, b) => {

    // Highest relevance score first.

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    // Alphabetical ordering for equal scores.

    const nameComparison =
      a.company.name.localeCompare(
        b.company.name
      );

    if (nameComparison !== 0) {
      return nameComparison;
    }

    // Company number as the final tie-breaker.

    return a.company.company_number.localeCompare(
      b.company.company_number
    );

  });
}