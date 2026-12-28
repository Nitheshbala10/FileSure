import {
  StrictMode,
  Profiler,
} from "react";

import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.tsx";

import ErrorBoundary from "./components/ErrorBoundary";

import {
  runSearchBenchmark,
} from "./benchmarks/searchBenchmark";

import {
  createCompanySearchIndex,
} from "./services/searchIndex";

import {
  searchCompanies,
} from "./services/searchService";

createRoot(
  document.getElementById("root")!
).render(

  <StrictMode>

    <ErrorBoundary>

      <Profiler
        id="FileSure"
        onRender={(
          id,
          phase,
          actualDuration,
          baseDuration
        ) => {

          if (import.meta.env.DEV) {

            console.table({

              component: id,

              phase,

              actualDuration:
                actualDuration.toFixed(2),

              baseDuration:
                baseDuration.toFixed(2),

            });

          }

        }}
      >

        <App />

      </Profiler>

    </ErrorBoundary>

  </StrictMode>

);

// Run the search benchmark only in development
// when the benchmark URL parameter is present.

if (
  import.meta.env.DEV &&
  new URLSearchParams(
    window.location.search
  ).has("benchmark")
) {

  runSearchBenchmark(
    companies => {

      const index =
        createCompanySearchIndex(companies);

      return query =>
        searchCompanies(index, query);

    }
  );

}