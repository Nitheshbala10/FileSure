
import { useEffect, useState } from "react";

import type { Company } from "./types/company";

import type {
  CompanyFilters,
  SortOption,
} from "./types/filter";

import {
  loadCompanies,
} from "./services/companyService";

import {
  useCompanySearch,
} from "./hooks/useCompanySearch";

import {
  useCompanyFilters,
} from "./hooks/useCompanyFilters";

import SearchBar from "./components/SearchBar";

import CompanyCard from "./components/CompanyCard";

import EmptyState from "./components/EmptyState";

import SearchSuggestion from "./components/SearchSuggestion";

import FilterBar from "./components/FilterBar";

import ActiveFilters from "./components/ActiveFilters";

import FilteredEmptyState from "./components/FilteredEmptyState";

import "./App.css";

const PAGE_SIZE = 20;

function App() {

  const [companies, setCompanies] =
    useState<Company[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [attempt, setAttempt] =
    useState(0);

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  // Step 1: Perform hybrid searching.

  const {
    query,
    setQuery,
    results: searchResults,
    clearSearch,
    isQueryTooLong,
    isEmptyQuery,
  } = useCompanySearch(companies);

  // Step 2: Filter and sort search results.

  const {

    filters,
    facets,
    results,

    setState,
    setStatus,
    setSortBy,
    resetFilters,

    activeFilterCount,
    hasActiveFilters,
    hasCustomSort,
    hasFilteredOutResults,

    totalSearchResults,

  } = useCompanyFilters(
    companies,
    searchResults
  );

  // Step 3: Calculate match information
  // using the filtered results.

  const fuzzyMatchCount = results.filter(
    result => result.matchType === "fuzzy"
  ).length;

  const directMatchCount = results.filter(
    result =>
      result.matchType !== "fuzzy" &&
      result.matchType !== "browse"
  ).length;

  const hasOnlyFuzzyMatches =
    fuzzyMatchCount > 0 &&
    directMatchCount === 0;

  // Find the strongest visible fuzzy match
  // regardless of the selected sorting option.

  const topFuzzyResult = results.reduce<
    (typeof results)[number] | undefined
  >((best, result) => {

    if (result.matchType !== "fuzzy") {
      return best;
    }

    if (!best || result.score > best.score) {
      return result;
    }

    return best;

  }, undefined);

  const suggestedName =
    topFuzzyResult?.matchedField === "old_name"

      ? topFuzzyResult.company.old_name ??
        topFuzzyResult.company.name

      : topFuzzyResult?.company.name ?? "";

  // Load the CSV dataset.

  useEffect(() => {

    let cancelled = false;

    async function initializeData() {

      setLoading(true);
      setError("");

      try {

        const data = await loadCompanies();

        if (!cancelled) {
          setCompanies(data);
        }

      } catch (error) {

        if (!cancelled) {

          setError(
            error instanceof Error
              ? error.message
              : "Something went wrong"
          );
        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    initializeData();

    return () => {
      cancelled = true;
    };

  }, [attempt]);

  // Search event handlers.

  function handleQueryChange(value: string) {

    setQuery(value);

    setVisibleCount(PAGE_SIZE);
  }

  function handleClearSearch() {

    clearSearch();

    setVisibleCount(PAGE_SIZE);
  }

  // Filter event handlers.

  function handleStateChange(state: string) {

    setState(state);

    setVisibleCount(PAGE_SIZE);
  }

  function handleStatusChange(
    status: CompanyFilters["status"]
  ) {

    setStatus(status);

    setVisibleCount(PAGE_SIZE);
  }

  function handleSortChange(
    sortBy: SortOption
  ) {

    setSortBy(sortBy);

    setVisibleCount(PAGE_SIZE);
  }

  function handleResetFilters() {

    resetFilters();

    setVisibleCount(PAGE_SIZE);
  }

  function handleResetAll() {

    clearSearch();

    resetFilters();

    setVisibleCount(PAGE_SIZE);
  }

  // Loading state.

  if (loading) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="status">
          Loading company data...
        </p>

      </main>
    );
  }

  // Dataset error state.

  if (error) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="alert">
          Unable to load company data.
        </p>

        <p>{error}</p>

        <button
          type="button"
          onClick={() => setAttempt(a => a + 1)}
        >
          Try again
        </button>

      </main>
    );
  }

  // Main application.

  return (

    <main className="container">

      <header className="page-header">

        <h1>FileSure</h1>

        <p>Intelligent Company Search</p>

      </header>

      <section className="search-panel">

        <h2>Find a company</h2>

        <SearchBar
          query={query}
          onChange={handleQueryChange}
          onClear={handleClearSearch}
          isQueryTooLong={isQueryTooLong}
        />

        <FilterBar

          filters={filters}

          facets={facets}

          activeFilterCount={activeFilterCount}

          hasCustomSort={hasCustomSort}

          onStateChange={handleStateChange}

          onStatusChange={handleStatusChange}

          onSortChange={handleSortChange}

          onReset={handleResetFilters}

          disabled={isQueryTooLong}

        />

        <ActiveFilters

          filters={filters}

          onRemoveState={() =>
            handleStateChange("all")
          }

          onRemoveStatus={() =>
            handleStatusChange("all")
          }

          onReset={handleResetFilters}

        />

      </section>

      <section
        className="results-section"
        aria-label="Company search results"
      >

        <div className="results-toolbar">

          <div
            className="results-header"
            role="status"
          >

            {isQueryTooLong ? (

              <p>Search input is too long</p>

            ) : isEmptyQuery &&
                !hasActiveFilters ? (

              <div>

                <h2>Browse companies</h2>

                <p>
                  <strong>
                    {companies.length}
                  </strong>

                  {" "}companies available.
                </p>

              </div>

            ) : (

              <div>

                <p>

                  <strong>
                    {results.length}
                  </strong>

                  {" "}

                  {results.length === 1
                    ? "company"
                    : "companies"}

                  {" "}found

                </p>

                {hasActiveFilters && (

                  <p className="filter-summary">

                    Showing {results.length} of{" "}
                    {totalSearchResults} matching
                    companies after filtering.

                  </p>

                )}

              </div>

            )}

          </div>

          {(query.length > 0 ||
            hasActiveFilters ||
            hasCustomSort) && (

            <button
              type="button"
              className="reset-all-button"
              onClick={handleResetAll}
            >
              Reset all
            </button>

          )}

        </div>

        {hasOnlyFuzzyMatches &&
          suggestedName && (

          <SearchSuggestion

            suggestion={suggestedName}

            onSelect={handleQueryChange}

          />

        )}

        {!hasOnlyFuzzyMatches &&
          fuzzyMatchCount > 0 && (

          <p className="similar-results-note">

            Includes {fuzzyMatchCount} similar
            company{" "}

            {fuzzyMatchCount === 1
              ? "match"
              : "matches"}.

          </p>

        )}

        {isQueryTooLong ? (

          <EmptyState

            query={query}

            isQueryTooLong={true}

            onClear={handleClearSearch}

          />

        ) : hasFilteredOutResults ? (

          <FilteredEmptyState

            totalSearchResults={
              totalSearchResults
            }

            onResetFilters={
              handleResetFilters
            }

            onResetAll={handleResetAll}

          />

        ) : results.length === 0 ? (

          <EmptyState

            query={query}

            isQueryTooLong={false}

            onClear={handleResetAll}

          />

        ) : (

          <>

            <div className="company-list">

              {results
                .slice(0, visibleCount)
                .map(result => (

                  <CompanyCard

                    key={
                      result.company.company_number
                    }

                    result={result}

                  />

                ))}

            </div>

            <div className="pagination">

              <p>

                Showing{" "}

                {Math.min(
                  visibleCount,
                  results.length
                )}

                {" "}of {results.length} companies

              </p>

              {visibleCount < results.length && (

                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount(
                      count => count + PAGE_SIZE
                    )
                  }
                >
                  Load more companies
                </button>

              )}

            </div>

          </>

        )}

      </section>

    </main>
  );
}

export default App;
