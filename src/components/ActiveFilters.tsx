
import { X } from "lucide-react";

import type {
  CompanyFilters,
} from "../types/filter";

interface ActiveFiltersProps {

  filters: CompanyFilters;

  onRemoveState: () => void;

  onRemoveStatus: () => void;

  onReset: () => void;
}

export default function ActiveFilters({

  filters,
  onRemoveState,
  onRemoveStatus,
  onReset,

}: ActiveFiltersProps) {

  const hasState =
    filters.state !== "all";

  const hasStatus =
    filters.status !== "all";

  if (!hasState && !hasStatus) {
    return null;
  }

  return (

    <div
      className="active-filters"
      aria-label="Applied filters"
    >

      <span className="active-filter-label">
        Applied filters:
      </span>

      {hasState && (

        <button
          type="button"
          className="filter-chip"
          onClick={onRemoveState}
          aria-label={`Remove state filter: ${filters.state}`}
        >

          {filters.state}

          <X size={14} aria-hidden="true" />

        </button>

      )}

      {hasStatus && (

        <button
          type="button"
          className="filter-chip"
          onClick={onRemoveStatus}
          aria-label={`Remove status filter: ${filters.status}`}
        >

          {filters.status}

          <X size={14} aria-hidden="true" />

        </button>

      )}

      <button
        type="button"
        className="clear-filter-link"
        onClick={onReset}
      >
        Clear filters
      </button>

    </div>
  );
}
