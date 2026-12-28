import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { Company } from "./types/company";

import type {
  CompanyFilters,
  SortOption,
} from "./types/filter";

import { loadCompanies } from "./services/companyService";

import { useCompanySearch } from "./hooks/useCompanySearch";
import { useCompanyFilters } from "./hooks/useCompanyFilters";

import SkipLink from "./components/SkipLink";
import AccessibilityAnnouncer from "./components/AccessibilityAnnouncer";
import PageHeader from "./components/PageHeader";
import DirectoryStats from "./components/DirectoryStats";
import CompanyCardSkeleton from "./components/CompanyCardSkeleton";
import SearchBar from "./components/SearchBar";
import CompanyCard from "./components/CompanyCard";
import EmptyState from "./components/EmptyState";
import SearchSuggestion from "./components/SearchSuggestion";
import FilterBar from "./components/FilterBar";
import ActiveFilters from "./components/ActiveFilters";
import FilteredEmptyState from "./components/FilteredEmptyState";

import "./App.css";
import "./styles/responsive.css";
import "./styles/accessibility.css";

const PAGE_SIZE = 20;

function App() {

  const [companies, setCompanies] =
    useState<Company[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  const pendingFocusId =
    useRef<string | null>(null);

  // Restore focus after loading additional companies.

  useEffect(() => {

    const targetId = pendingFocusId.current;

    if (!targetId) {
      return;
    }

    pendingFocusId.current = null;

    document
      .getElementById(targetId)
      ?.focus();

  }, [visibleCount]);

  // Step 1: Perform hybrid searching.

  const {
    query,
    setQuery,
    results: searchResults,
    clearSearch,
    isQueryTooLong,
    isEmptyQuery,
    isInvalidQuery,
    validationMessage,
  } = useCompanySearch(companies);

  const hasInvalidInput =
    isInvalidQuery || isQueryTooLong;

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

  // Memoize the visible company results.

  const visibleResults = useMemo(
    () => results.slice(0, visibleCount),
    [results, visibleCount]
  );

  // Step 3: Calculate fuzzy match information.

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

  // Step 4: Generate accessibility announcements.

  function getAccessibilityMessage(): string {

    if (hasInvalidInput) {

      return (
        validationMessage ||
        (isQueryTooLong
          ? "Search input is too long."
          : "Invalid search input.")
      );

    }

    if (hasFilteredOutResults) {

      return (
        "No companies match the selected filters. " +
        "Try changing or resetting your filters."
      );

    }

    if (results.length === 0) {
      return "No matching companies found.";
    }

    const companyLabel =
      results.length === 1
        ? "company"
        : "companies";

    const searchDescription =
      isEmptyQuery
        ? "in the directory"
        : `for ${query.trim()}`;

    const filterDescription =
      hasActiveFilters
        ? ` after applying ${activeFilterCount} ` +
          `${activeFilterCount === 1
            ? "filter"
            : "filters"}`
        : "";

    const displayedCount =
      visibleResults.length;

    return (
      `${results.length} ${companyLabel} ` +
      `${searchDescription}${filterDescription}. ` +
      `Showing ${displayedCount} ` +
      `of ${results.length}.`
    );

  }

  const accessibilityMessage =
    getAccessibilityMessage();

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

    pendingFocusId.current = null;

    setQuery(value);
    setVisibleCount(PAGE_SIZE);

  }

  function handleClearSearch() {

    pendingFocusId.current = null;

    document
      .getElementById("company-search")
      ?.focus();

    clearSearch();
    setVisibleCount(PAGE_SIZE);

  }

  // Filter event handlers.

  function handleStateChange(state: string) {

    pendingFocusId.current = null;

    setState(state);
    setVisibleCount(PAGE_SIZE);

  }

  function handleStatusChange(
    status: CompanyFilters["status"]
  ) {

    pendingFocusId.current = null;

    setStatus(status);
    setVisibleCount(PAGE_SIZE);

  }

  function handleSortChange(sortBy: SortOption) {

    pendingFocusId.current = null;

    setSortBy(sortBy);
    setVisibleCount(PAGE_SIZE);

  }

  function handleResetFilters() {

    pendingFocusId.current = null;

    resetFilters();
    setVisibleCount(PAGE_SIZE);

  }

  function handleResetAll() {

    pendingFocusId.current = null;

    document
      .getElementById("company-search")
      ?.focus();

    clearSearch();
    resetFilters();
    setVisibleCount(PAGE_SIZE);

  }

  // Pagination event handler.

  function handleLoadMore() {

    const firstNewResult =
      results[visibleCount];

    if (!firstNewResult) {
      return;
    }

    pendingFocusId.current =
      `company-name-${
        firstNewResult.company.company_number
      }`;

    setVisibleCount(
      count => count + PAGE_SIZE
    );

  }

  // Loading state.

  if (loading) {

    return (

      <>

        <SkipLink />

        <PageHeader />

        <main
          id="main-content"
          className="container"
          tabIndex={-1}
          aria-busy="true"
        >

          <section className="hero">

            <p className="eyebrow">
              Company intelligence
            </p>

            <h1>Find the right company.</h1>

            <p role="status">
              Loading company directory...
            </p>

          </section>

          <div className="company-list">

            {[0, 1, 2].map(index => (
              <CompanyCardSkeleton key={index} />
            ))}

          </div>

        </main>

      </>

    );

  }

  // Dataset error state.

  if (error) {

    return (

      <>

        <SkipLink />

        <PageHeader />

        <main
          id="main-content"
          className="container"
          tabIndex={-1}
        >

          <section className="empty-state">

            <h1>
              Unable to load company data
            </h1>

            <p role="alert">{error}</p>

            <p>
              Please try loading the directory again.
            </p>

            <button
              type="button"
              onClick={() => setAttempt(a => a + 1)}
            >
              Try again
            </button>

          </section>

        </main>

      </>

    );

  }

  // Main application.

  return (

    <>

      <SkipLink />

      <PageHeader />

      <main
        id="main-content"
        className="container"
        tabIndex={-1}
      >

        {/* Accessibility announcements */}

        <AccessibilityAnnouncer
          message={accessibilityMessage}
        />

        {/* Hero section */}

        <section className="hero">

          <p className="eyebrow">
            Company intelligence
          </p>

          <h1>Find the right company.</h1>

          <p className="hero-description">

            Search registered companies by name,
            previous name or company number.
            Refine your results using state and
            company status.

          </p>

        </section>

        {/* Directory statistics */}

        <DirectoryStats companies={companies} />

        {/* Search and filter panel */}

        <section
          className="search-panel"
          aria-label="Search and filter companies"
        >

          <h2>Search companies</h2>

          <SearchBar
            query={query}
            onChange={handleQueryChange}
            onClear={handleClearSearch}
            isQueryTooLong={isQueryTooLong}
            isInvalidQuery={hasInvalidInput}
            validationMessage={validationMessage}
          />

          <p className="search-help">

            Supports company names, previous names,
            company numbers and spelling variations.

          </p>

          <FilterBar
            filters={filters}
            facets={facets}
            activeFilterCount={activeFilterCount}
            hasCustomSort={hasCustomSort}
            onStateChange={handleStateChange}
            onStatusChange={handleStatusChange}
            onSortChange={handleSortChange}
            onReset={handleResetFilters}
            disabled={hasInvalidInput}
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

        {/* Search results */}

        <section
          className="results-section"
          aria-labelledby="results-title"
        >

          <div className="results-toolbar">

            <div className="results-header">

              <h2 id="results-title">

                {isEmptyQuery &&
                  !hasActiveFilters &&
                  !hasInvalidInput
                  ? "Browse companies"
                  : "Company results"}

              </h2>

              {/* Visual result summary */}

              <div>

                {hasInvalidInput ? (

                  <p className="validation-message">

                    {validationMessage ||
                      (isQueryTooLong
                        ? "Search input is too long."
                        : "Invalid search input.")}

                  </p>

                ) : (

                  <p>

                    <strong>
                      {results.length}
                    </strong>

                    {" "}

                    {results.length === 1
                      ? "company"
                      : "companies"}

                    {" "}

                    {isEmptyQuery && !hasActiveFilters
                      ? "available"
                      : "found"}

                  </p>

                )}

                {!hasInvalidInput &&
                  hasActiveFilters && (

                    <p className="filter-summary">

                      Showing {results.length} of{" "}
                      {totalSearchResults} matching
                      companies after filtering.

                    </p>

                  )}

              </div>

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

          {/* Fuzzy search suggestion */}

          {!hasInvalidInput &&
            hasOnlyFuzzyMatches &&
            suggestedName && (

              <SearchSuggestion
                suggestion={suggestedName}
                onSelect={handleQueryChange}
              />

            )}

          {/* Similar company results */}

          {!hasInvalidInput &&
            !hasOnlyFuzzyMatches &&
            fuzzyMatchCount > 0 && (

              <p className="similar-results-note">

                Includes {fuzzyMatchCount} similar
                company{" "}

                {fuzzyMatchCount === 1
                  ? "match"
                  : "matches"}.

              </p>

            )}

          {/* Handle invalid input and empty results */}

          {isInvalidQuery && !isQueryTooLong ? (

            <section className="empty-state">

              <h2>Invalid search input</h2>

              <p>

                {validationMessage ||
                  "Please enter a valid search query."}

              </p>

              <button
                type="button"
                onClick={handleClearSearch}
              >

                Clear search

              </button>

            </section>

          ) : isQueryTooLong ? (

            <EmptyState
              query={query}
              isQueryTooLong={true}
              onClear={handleClearSearch}
            />

          ) : hasFilteredOutResults ? (

            <FilteredEmptyState
              totalSearchResults={totalSearchResults}
              onResetFilters={handleResetFilters}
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

              {/* Memoized company cards list */}

              <div className="company-list">

                {visibleResults.map(result => (

                  <CompanyCard
                    key={result.company.company_number}
                    result={result}
                    query={query}
                  />

                ))}

              </div>

              {/* Pagination */}

              <div className="pagination">

                <p>

                  Showing{" "}

                  {visibleResults.length}

                  {" "}of {results.length} companies

                </p>

                {visibleCount < results.length && (

                  <button
                    type="button"
                    onClick={handleLoadMore}
                  >

                    Load more companies

                  </button>

                )}

              </div>

            </>

          )}

        </section>

        {/* Footer */}

        <footer className="site-footer">

          <p>
            FileSure · Company Intelligence
          </p>

          <p>

            Demonstration directory using synthetic
            company records. Not an official company
            registry.

          </p>

        </footer>

      </main>

    </>

  );

}

export default App;