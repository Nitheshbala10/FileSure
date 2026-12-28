
import type {
  Company,
} from "../types/company";

import {
  generateCompanies,
} from "./generateCompanies";



import {
  calculateStatistics,
  measureOperation,
} from "../utils/performance";

import {
  BENCHMARK_ITERATIONS,
} from "../constants/searchConfig";

type SearchFunction =
  (query: string) => readonly unknown[];

type SearchFactory =
  (companies: Company[]) => SearchFunction;

export function runSearchBenchmark(
  createSearch: SearchFactory,

  sizes: number[] = [
    600,
    10_000,
  ],

  iterations = BENCHMARK_ITERATIONS
) {

  if (
    !Number.isSafeInteger(iterations) ||
    iterations < 1
  ) {

    throw new Error(
      "Invalid benchmark iteration count"
    );

  }

  const reports = [];

  for (const size of sizes) {

    const companies =
      generateCompanies(size);

    const queries = [

      companies[0]?.name ??
        "Chandika Textiles",

      companies[0]?.company_number ??
        "UNKNOWN",

      "Textiles",

      "Chandka",

      "Everline Solutions",

      "Chandika Pvt Ltd",

      "xyz123random",

      "",

    ];

    const indexMeasurement =
      measureOperation(
        () => createSearch(companies)
      );

    const search =
      indexMeasurement.result;

    for (const query of queries) {

      // Warm up the search operation.

      for (let i = 0; i < 3; i++) {

        search(query);

      }

      const samples: number[] = [];

      let resultCount = 0;

      for (
        let i = 0;
        i < iterations;
        i++
      ) {

        const measurement =
          measureOperation(
            () => search(query)
          );

        samples.push(
          measurement.duration
        );

        resultCount =
          measurement.result.length;

      }

      const statistics =
        calculateStatistics(samples);

      reports.push({

        records: size,

        query: query || "(browse)",

        results: resultCount,

        indexMs: Number(
          indexMeasurement.duration.toFixed(2)
        ),

        averageMs: Number(
          statistics.average.toFixed(3)
        ),

        medianMs: Number(
          statistics.median.toFixed(3)
        ),

        p95Ms: Number(
          statistics.p95.toFixed(3)
        ),

        maxMs: Number(
          statistics.maximum.toFixed(3)
        ),

      });

    }

  }

  console.table(reports);

  return reports;
}
