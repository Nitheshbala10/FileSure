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

  function handleRemoveState() {

    document
      .getElementById("state-filter")
      ?.focus();

    onRemoveState();
  }

  function handleRemoveStatus() {

    document
      .getElementById("status-filter")
      ?.focus();

    onRemoveStatus();
  }

  function handleReset() {

    document
      .getElementById("state-filter")
      ?.focus();

    onReset();
  }

  if (!hasState && !hasStatus) {
    return null;
  }

  return (

    <div
      className="active-filters"
      role="group"
      aria-label="Applied filters"
    >

      <span className="active-filter-label">
        Applied filters:
      </span>

      {hasState && (

        <button
          type="button"
          className="filter-chip"
          onClick={handleRemoveState}
          aria-label={`Remove state filter: ${filters.state}`}
        >

          {filters.state}

          <X size={16} aria-hidden="true" />

        </button>

      )}

      {hasStatus && (

        <button
          type="button"
          className="filter-chip"
          onClick={handleRemoveStatus}
          aria-label={`Remove status filter: ${filters.status}`}
        >

          {filters.status}

          <X size={16} aria-hidden="true" />

        </button>

      )}

      <button
        type="button"
        className="clear-filter-link"
        onClick={handleReset}
      >
        Clear filters
      </button>

    </div>
  );
}