
import {
  SlidersHorizontal,
  RotateCcw,
  ArrowDownUp,
} from "lucide-react";

import type {
  CompanyFilters,
  FilterFacets,
  SortOption,
} from "../types/filter";

interface FilterBarProps {

  filters: CompanyFilters;

  facets: FilterFacets;

  activeFilterCount: number;

  hasCustomSort: boolean;

  onStateChange: (state: string) => void;

  onStatusChange: (
    status: CompanyFilters["status"]
  ) => void;

  onSortChange: (sortBy: SortOption) => void;

  onReset: () => void;

  disabled?: boolean;
}

const SORT_OPTIONS: {
  value: SortOption;
  label: string;
}[] = [

  {
    value: "relevance",
    label: "Most relevant",
  },

  {
    value: "name-asc",
    label: "Company name: A-Z",
  },

  {
    value: "name-desc",
    label: "Company name: Z-A",
  },

  {
    value: "date-desc",
    label: "Newest companies",
  },

  {
    value: "date-asc",
    label: "Oldest companies",
  },

  {
    value: "capital-desc",
    label: "Highest paid-up capital",
  },

  {
    value: "capital-asc",
    label: "Lowest paid-up capital",
  },

];

export default function FilterBar({

  filters,
  facets,
  activeFilterCount,
  hasCustomSort,
  onStateChange,
  onStatusChange,
  onSortChange,
  onReset,
  disabled = false,

}: FilterBarProps) {

  return (

    <section
      className="filter-panel"
      aria-label="Company filters"
    >

      <div className="filter-header">

        <h3>

          <SlidersHorizontal
            size={19}
            aria-hidden="true"
          />

          Filters

          {activeFilterCount > 0 && (
            <span className="filter-count">
              {activeFilterCount}
            </span>
          )}

        </h3>

        <button
          type="button"
          className="reset-filter-button"
          onClick={onReset}
          disabled={
            activeFilterCount === 0 &&
            !hasCustomSort
          }
        >

          <RotateCcw
            size={15}
            aria-hidden="true"
          />

          Reset filters

        </button>

      </div>

      <div className="filter-grid">

        <div className="filter-field">

          <label htmlFor="state-filter">
            Registration state
          </label>

          <select
            id="state-filter"
            value={filters.state}
            onChange={event =>
              onStateChange(event.target.value)
            }
            disabled={disabled}
          >

            {facets.states.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label} ({option.count})

              </option>

            ))}

          </select>

        </div>

        <div className="filter-field">

          <label htmlFor="status-filter">
            Company status
          </label>

          <select
            id="status-filter"
            value={filters.status}
            onChange={event =>
              onStatusChange(
                event.target.value as
                  CompanyFilters["status"]
              )
            }
            disabled={disabled}
          >

            {facets.statuses.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label} ({option.count})

              </option>

            ))}

          </select>

        </div>

        <div className="filter-field">

          <label htmlFor="sort-filter">

            <ArrowDownUp
              size={14}
              aria-hidden="true"
            />

            Sort by

          </label>

          <select
            id="sort-filter"
            value={filters.sortBy}
            onChange={event =>
              onSortChange(
                event.target.value as SortOption
              )
            }
            disabled={disabled}
          >

            {SORT_OPTIONS.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label}

              </option>

            ))}

          </select>

        </div>

      </div>

    </section>
  );
}
