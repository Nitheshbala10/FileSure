
import {
  describe,
  expect,
  it,
} from "vitest";

import {
  testCompanies,
} from "./fixtures/companies";

import {
  searchCases,
} from "../evaluation/searchCases";

import {
  calculateSearchMetrics,
  precisionAtK,
  meanReciprocalRank,
} from "../evaluation/searchMetrics";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import {
  searchCompanies,
} from "../services/searchService";

const index =
  createCompanySearchIndex(testCompanies);

function retrieveIds(query: string): string[] {
  return searchCompanies(index, query).map(
    result => result.company.company_number
  );
}

describe("Search relevance evaluation", () => {
  it.each(searchCases)(
    "retrieves relevant companies for $category",
    ({ query, relevantIds }) => {

      const retrieved = retrieveIds(query);

      expect(
        new Set(retrieved).size
      ).toBe(retrieved.length);

      if (relevantIds.length === 0) {
        expect(retrieved).toHaveLength(0);
        return;
      }

      const metrics = calculateSearchMetrics(
        retrieved,
        relevantIds
      );

      expect(metrics.recall).toBe(1);

      expect(
        metrics.reciprocalRank
      ).toBeGreaterThanOrEqual(0.5);
    }
  );

  it("ranks an exact company identifier first", () => {
    const id = "U26441RJ1988PLC100137";

    const retrieved = retrieveIds(id);

    expect(retrieved[0]).toBe(id);

    expect(retrieved).toHaveLength(1);
  });

  it("generates a search relevance report", () => {
    const positiveCases = searchCases.filter(
      item => item.relevantIds.length > 0
    );

    const reports = positiveCases.map(
      item => {

        const retrieved =
          retrieveIds(item.query);

        const metrics =
          calculateSearchMetrics(
            retrieved,
            item.relevantIds
          );

        return {
          query: item.query,
          category: item.category,
          precision: metrics.precision,
          recall: metrics.recall,
          f1: metrics.f1,
          pAt5: precisionAtK(
            retrieved,
            item.relevantIds,
            5
          ),
          rr: metrics.reciprocalRank,
        };
      }
    );

    console.table(reports);

    const mrr = meanReciprocalRank(
      reports.map(report => report.rr)
    );

    console.log(
      "Mean Reciprocal Rank:",
      mrr.toFixed(4)
    );

    expect(mrr).toBeGreaterThanOrEqual(0.8);
  });
});
