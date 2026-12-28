
import { FilterX } from "lucide-react";

interface FilteredEmptyStateProps {

  totalSearchResults: number;

  onResetFilters: () => void;

  onResetAll: () => void;
}

export default function FilteredEmptyState({

  totalSearchResults,
  onResetFilters,
  onResetAll,

}: FilteredEmptyStateProps) {

  return (

    <section className="empty-state">

      <FilterX
        size={42}
        aria-hidden="true"
      />

      <h2>No companies match your filters</h2>

      <p>

        We found {totalSearchResults}{" "}

        {totalSearchResults === 1
          ? "company"
          : "companies"}

        {" "}matching your search, but none match
        the selected filters.

      </p>

      <p>
        Try choosing a different state or
        company status.
      </p>

      <div className="empty-state-actions">

        <button
          type="button"
          onClick={onResetFilters}
        >
          Clear filters
        </button>

        <button
          type="button"
          className="secondary-action"
          onClick={onResetAll}
        >
          Reset search and filters
        </button>

      </div>

    </section>
  );
}
