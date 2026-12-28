
import { Info } from "lucide-react";

interface SearchSuggestionProps {
  suggestion: string;
  onSelect: (value: string) => void;
}

export default function SearchSuggestion({
  suggestion,
  onSelect,
}: SearchSuggestionProps) {

  return (

    <aside
      className="search-suggestion"
      aria-label="Search suggestion"
    >

      <Info
        size={22}
        aria-hidden="true"
      />

      <div>

        <strong>
          Showing similar companies
        </strong>

        <p>
          No exact or partial matches were found.
          These results may match your intended search.
        </p>

        <p>
          Did you mean{" "}

          <button
            type="button"
            className="suggestion-button"
            onClick={() => onSelect(suggestion)}
          >
            {suggestion}
          </button>

          ?

        </p>

      </div>

    </aside>
  );
}
