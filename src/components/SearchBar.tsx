
import { Search, X } from "lucide-react";

import { MAX_QUERY_LENGTH } from "../services/searchService";

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isQueryTooLong: boolean;
}

export default function SearchBar({
  query,
  onChange,
  onClear,
  isQueryTooLong,
}: SearchBarProps) {

  return (

    <div className="search-section">

      <label htmlFor="company-search">
        Search companies
      </label>

      <div className="search-input-wrapper">

        <Search size={21} aria-hidden="true" />

        <input
          id="company-search"
          type="search"
          value={query}
          onChange={event => onChange(event.target.value)}
          placeholder="Company name or registration number"
          autoComplete="off"
          aria-invalid={isQueryTooLong}
          aria-describedby="search-help"
        />

        {query.length > 0 && (

          <button
            type="button"
            className="clear-button"
            onClick={onClear}
            aria-label="Clear search"
          >
            <X size={20} aria-hidden="true" />
          </button>

        )}

      </div>

      <p id="search-help" className="search-help">

        {isQueryTooLong
          ? `Please use ${MAX_QUERY_LENGTH} characters or fewer.`
          :"Search by current name, previous name or company number. Minor spelling mistakes are supported."}

      </p>

    </div>
  );
}
