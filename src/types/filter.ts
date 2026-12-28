
import type { CompanyStatus } from "./company";

export type SortOption =
  | "relevance"
  | "name-asc"
  | "name-desc"
  | "date-asc"
  | "date-desc"
  | "capital-asc"
  | "capital-desc";

export interface CompanyFilters {
  state: string;
  status: CompanyStatus | "all";
  sortBy: SortOption;
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface FilterFacets {
  states: FilterOption[];
  statuses: FilterOption[];
}

export const DEFAULT_FILTERS: CompanyFilters = {
  state: "all",
  status: "all",
  sortBy: "relevance",
};
