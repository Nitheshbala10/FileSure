
import Papa from "papaparse";

import type { Company } from "../types/company";

import {
  validateCompany,
  REQUIRED_COLUMNS,
} from "../utils/validateCompany";

export async function loadCompanies(): Promise<Company[]> {
  const response = await fetch(
    `${import.meta.env.BASE_URL}data/companies.csv`
  );

  if (!response.ok) {
    throw new Error("Unable to load the company dataset");
  }

  const csvText = await response.text();

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) => header.trim(),
  });

  const parsingError = parsed.errors[0];

  if (parsingError) {
    throw new Error(
      `CSV parsing failed: ${parsingError.message}`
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

      if (companyNumbers.has(company.company_number)) {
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
    throw new Error("The company dataset is empty");
  }

  return companies;
}
