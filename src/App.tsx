
import { useEffect, useState } from "react";

import type { Company } from "./types/company";

import { loadCompanies } from "./services/companyService";
import { useCompanySearch } from "./hooks/useCompanySearch";

import SearchBar from "./components/SearchBar";
import CompanyCard from "./components/CompanyCard";
import EmptyState from "./components/EmptyState";

import "./App.css";

const PAGE_SIZE = 20;

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    isEmptyQuery,
    hasNoResults,
    hasOnlyFuzzyMatches,
    fuzzyMatchCount,
    suggestedName,
  } = useCompanySearch(companies);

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

  function handleQueryChange(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleClearSearch() {
    clearSearch();
    setVisibleCount(PAGE_SIZE);
  }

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

  if (error) {
    return (
      <main className="container">
        <h1>FileSure</h1>

        <p role="alert">
          Unable to load company data.
        </p>

        <p>{error}</p>

        <button
          onClick={() => setAttempt(a => a + 1)}
        >
          Try again
        </button>
      </main>
    );
  }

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
      </section>

      <section
        className="results-section"
        aria-label="Company search results"
      >

        <div
          className="results-header"
          role="status"
        >

          {isQueryTooLong ? (

            <p>Search input is too long</p>

          ) : isEmptyQuery ? (

            <div>
              <h2>Browse companies</h2>

              <p>
                <strong>{companies.length}</strong>{" "}
                companies available.
              </p>
            </div>

          ) : (

            <p>
              <strong>{results.length}</strong>{" "}
              {results.length === 1
                ? "company"
                : "companies"}{" "}
              found
            </p>

          )}

        </div>

        {!isEmptyQuery &&
          !isQueryTooLong &&
          hasOnlyFuzzyMatches &&
          suggestedName && (

            <div
              className="search-suggestion"
              role="status"
            >
              <p>
                No direct matches found.
                Showing similar companies.
              </p>

              <p>
                Did you mean?{" "}

                <button
                  type="button"
                  onClick={() =>
                    handleQueryChange(suggestedName)
                  }
                >
                  {suggestedName}
                </button>
              </p>
            </div>

          )}

        {!isEmptyQuery &&
          !isQueryTooLong &&
          fuzzyMatchCount > 0 && (

            <p className="fuzzy-match-count">
              {fuzzyMatchCount}{" "}
              {fuzzyMatchCount === 1
                ? "approximate match"
                : "approximate matches"}{" "}
              found.
            </p>

          )}

        {isQueryTooLong || hasNoResults ? (

          <EmptyState
            query={query}
            isQueryTooLong={isQueryTooLong}
            onClear={handleClearSearch}
          />

        ) : (

          <>

            <div className="company-list">

              {results
                .slice(0, visibleCount)
                .map(result => (

                  <CompanyCard
                    key={result.company.company_number}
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
                )}{" "}
                of {results.length} companies
              </p>

              {visibleCount < results.length && (

                <button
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
