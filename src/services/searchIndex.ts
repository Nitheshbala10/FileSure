
import Fuse from "fuse.js";

import type { Company } from "../types/company";
import type { IndexedCompany } from "../types/search";

import {
  normalizeCompanyName,
  normalizeCompanyNumber,
} from "../utils/normalize";

export const FUZZY_THRESHOLD = 0.3;

export interface CompanySearchIndex {
  records: IndexedCompany[];
  fuse: Fuse<IndexedCompany>;
}

export function createCompanySearchIndex(
  companies: Company[]
): CompanySearchIndex {

  const records: IndexedCompany[] = companies.map(
    company => ({

      company,

      name: normalizeCompanyName(company.name),

      old_name: normalizeCompanyName(company.old_name),

      company_number: normalizeCompanyNumber(
        company.company_number
      ),
    })
  );

  const fuse = new Fuse<IndexedCompany>(records, {

    keys: [
      {
        name: "name",
        weight: 0.7,
      },
      {
        name: "old_name",
        weight: 0.3,
      },
    ],

    includeScore: true,

    includeMatches: true,

    threshold: FUZZY_THRESHOLD,

    ignoreLocation: true,

    minMatchCharLength: 3,

    shouldSort: true,

  });

  return {
    records,
    fuse,
  };
}
