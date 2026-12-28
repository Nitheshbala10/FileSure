import Papa from "papaparse";

import type { Company } from "../types/company";

import {
  validateCompany,
  REQUIRED_COLUMNS,
} from "../utils/validateCompany";

const MAX_DATASET_BYTES =
  10 * 1024 * 1024;

const MAX_COMPANY_RECORDS =
  100_000;

const REQUEST_TIMEOUT_MS =
  15_000;

async function fetchCompanyCsv(): Promise<string> {

  const controller = new AbortController();

  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {

    const response = await fetch(
      `${import.meta.env.BASE_URL}data/companies.csv`,
      {
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      throw new Error(
        "Unable to load the company dataset"
      );
    }

    const contentLength =
      response.headers.get("content-length");

    if (
      contentLength !== null &&
      Number(contentLength) > MAX_DATASET_BYTES
    ) {
      throw new Error(
        "Company dataset is too large"
      );
    }

    const blob = await response.blob();

    if (blob.size > MAX_DATASET_BYTES) {
      throw new Error(
        "Company dataset is too large"
      );
    }

    return await blob.text();

  } catch (error) {

    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw new Error(
        "The company dataset request timed out",
        {
          cause: error,
        }
      );
    }

    throw error;

  } finally {

    window.clearTimeout(timeoutId);

  }

}

export async function loadCompanies(): Promise<Company[]> {

  const csvText = await fetchCompanyCsv();

  const parsed = Papa.parse<Record<string, string>>(
    csvText,
    {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (header) => header.trim(),
    }
  );

  const parsingError = parsed.errors[0];

  if (parsingError) {
    throw new Error(
      `CSV parsing failed: ${parsingError.message}`
    );
  }

  // Validate the maximum number of company records.

  if (parsed.data.length > MAX_COMPANY_RECORDS) {

    throw new Error(
      `Company dataset exceeds the maximum allowed limit of ${MAX_COMPANY_RECORDS.toLocaleString()} records`
    );

  }

  const headers = parsed.meta.fields ?? [];

  const missingColumns = REQUIRED_COLUMNS.filter(
    (column) => !headers.includes(column)
  );

  if (missingColumns.length > 0) {
    throw new Error(
      `Missing CSV columns: ${missingColumns.join(", ")}`
    );
  }

  const companies: Company[] = [];

  const companyNumbers = new Set<string>();

  for (const [index, row] of parsed.data.entries()) {

    try {

      const company = validateCompany(row);

      if (
        companyNumbers.has(company.company_number)
      ) {
        throw new Error(
          `Duplicate company number: ${company.company_number}`
        );
      }

      companyNumbers.add(company.company_number);

      companies.push(company);

    } catch (error) {

      const message =
        error instanceof Error
          ? error.message
          : "Invalid data";

      throw new Error(
        `CSV record ${index + 1}: ${message}`,
        {
          cause: error,
        }
      );

    }

  }

  if (companies.length === 0) {
    throw new Error(
      "The company dataset is empty"
    );
  }

  return companies;

}