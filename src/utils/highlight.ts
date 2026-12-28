
export interface HighlightPart {
  text: string;
  matched: boolean;
}

const ABBREVIATIONS: Record<string, string[]> = {
  pvt: ["pvt", "private"],
  private: ["private", "pvt"],

  ltd: ["ltd", "limited"],
  limited: ["limited", "ltd"],

  co: ["co", "company"],
  company: ["company", "co"],

  corp: ["corp", "corporation"],
  corporation: ["corporation", "corp"],
};

function escapeRegex(value: string): string {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

export function getHighlightParts(
  text: string,
  query: string
): HighlightPart[] {

  const cleanQuery = query.trim();

  if (
    !text ||
    !cleanQuery ||
    cleanQuery.length > 150
  ) {
    return [
      {
        text,
        matched: false,
      },
    ];
  }

  const tokens =
    cleanQuery.match(/[a-zA-Z0-9]+/g) ?? [];

  const patterns = new Set<string>();

  // Match the complete literal query.

  patterns.add(
    escapeRegex(cleanQuery)
  );

  for (const token of tokens) {

    const normalizedToken =
      token.toLowerCase();

    const equivalents =
      ABBREVIATIONS[normalizedToken];

    if (equivalents) {

      for (const equivalent of equivalents) {

        patterns.add(
          `\\b${escapeRegex(equivalent)}\\b`
        );

      }

    } else if (token.length >= 2) {

      patterns.add(
        escapeRegex(token)
      );

    }
  }

  const pattern = Array.from(patterns)
    .sort((a, b) => b.length - a.length)
    .join("|");

  const regex = new RegExp(pattern, "gi");

  const parts: HighlightPart[] = [];

  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {

    const index = match.index ?? 0;

    if (index > lastIndex) {

      parts.push({
        text: text.slice(lastIndex, index),
        matched: false,
      });

    }

    parts.push({
      text: match[0],
      matched: true,
    });

    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {

    parts.push({
      text: text.slice(lastIndex),
      matched: false,
    });

  }

  return parts;
}
