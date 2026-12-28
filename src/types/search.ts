
import type { Company } from "./company";

export type MatchType =
  | "exact"
  | "prefix"
  | "partial"
  | "fuzzy"
  | "browse";

export type MatchField =
  | "name"
  | "old_name"
  | "company_number";

export interface SearchResult {
  company: Company;
  score: number;
  matchType: MatchType;
  matchedField: MatchField | null;
  fuzzyScore?: number;
}

export interface IndexedCompany {
  company: Company;
  name: string;
  old_name: string;
  company_number: string;
}
