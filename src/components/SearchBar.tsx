import { useRef } from "react";

import {
  Search,
  X,
} from "lucide-react";

import {
  MAX_QUERY_LENGTH,
} from "../services/searchService";

interface SearchBarProps {
  query: string;

  onChange: (value: string) => void;

  onClear: () => void;

  isQueryTooLong: boolean;

  isInvalidQuery?: boolean;

  validationMessage?: string;
}

export default function SearchBar({
  query,
  onChange,
  onClear,
  isQueryTooLong,
  isInvalidQuery = isQueryTooLong,
  validationMessage = "",
}: SearchBarProps) {

  const inputRef =
    useRef<HTMLInputElement>(null);

  function handleClear() {

    // Move focus before the clear button
    // disappears from the DOM.

    inputRef.current?.focus();

    onClear();
  }

  return (

    <div
      className="search-section"
      role="search"
      aria-label="Company directory search"
    >

      <label htmlFor="company-search">

        Company name or registration number

      </label>

      <div className="search-input-wrapper">

        <Search
          size={20}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          id="company-search"
          type="search"
          value={query}

          onChange={event =>
            onChange(event.target.value)
          }

          placeholder="e.g. Chandika Textiles"

          autoComplete="off"

          aria-invalid={isInvalidQuery}

          aria-describedby={
            isInvalidQuery
              ? "search-help search-error"
              : "search-help"
          }
        />

        {query.length > 0 && (

          <button
            type="button"
            className="clear-button"
            aria-label="Clear search"
            onClick={handleClear}
          >

            <X
              size={20}
              aria-hidden="true"
            />

          </button>

        )}

      </div>

      <p
        id="search-help"
        className="search-help"
      >

        Search by current name, previous name
        or company number. Spelling variations
        are supported.

      </p>

      {isInvalidQuery && (

        <p
          id="search-error"
          className="search-error"
        >

          {validationMessage ||
            `Please enter ${MAX_QUERY_LENGTH} characters or fewer.`}

        </p>

      )}

    </div>

  );
}