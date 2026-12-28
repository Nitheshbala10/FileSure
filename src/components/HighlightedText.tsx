import { getHighlightParts } from "../utils/highlight";

interface HighlightedTextProps {
  text: string;
  query: string;
}

export default function HighlightedText({
  text,
  query,
}: HighlightedTextProps) {
  const parts = getHighlightParts(text, query);

  return (
    <>
      {parts.map((part, index) =>
        part.matched ? (
          <mark
            key={index}
            className="search-highlight"
          >
            {part.text}
          </mark>
        ) : (
          <span key={index}>
            {part.text}
          </span>
        )
      )}
    </>
  );
}