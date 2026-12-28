
import { SearchX, AlertCircle } from "lucide-react";

import { MAX_QUERY_LENGTH } from "../services/searchService";

interface EmptyStateProps {
  query: string;
  isQueryTooLong: boolean;
  onClear: () => void;
}

export default function EmptyState({
  query,
  isQueryTooLong,
  onClear,
}: EmptyStateProps) {

  if (isQueryTooLong) {

    return (
      <section className="empty-state">

        <AlertCircle
          size={42}
          aria-hidden="true"
        />

        <h2>Search input is too long</h2>

        <p>
          Your search contains {query.length} characters.
          The maximum allowed is {MAX_QUERY_LENGTH}.
        </p>

        <p>
          Try entering a shorter company name
          or company number.
        </p>

        <button type="button" onClick={onClear}>
          Clear search
        </button>

      </section>
    );
  }

  return (
    <section className="empty-state">

      <SearchX
        size={42}
        aria-hidden="true"
      />

      <h2>No matching companies</h2>

      <p>
        We couldn't find any companies matching
        "{query.trim()}".
      </p>

      <p>Here are a few things you can try:</p>

      <ul className="search-suggestions">
        <li>Check the spelling of the company name.</li>
        <li>Try using a shorter company name.</li>
        <li>Search using the previous company name.</li>
        <li>Search using the company number.</li>
      </ul>

      <button type="button" onClick={onClear}>
        Browse all companies
      </button>

    </section>
  );
}
