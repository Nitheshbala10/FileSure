import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import {
  searchCompanies,
} from "../services/searchService";

import {
  runSearchBenchmark,
} from "./searchBenchmark";

runSearchBenchmark(
  companies => {

    const index =
      createCompanySearchIndex(companies);

    return query =>
      searchCompanies(index, query);

  },

  [100_000],

  3
);