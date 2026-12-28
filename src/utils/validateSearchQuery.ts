
import {
  MAX_QUERY_LENGTH,
} from "../constants/searchConfig";

export type SearchValidationResult =
  | {
      valid: true;
      kind: "empty" | "search";
      query: string;
    }
  | {
      valid: false;
      kind: "too-long" | "invalid-content";
      message: string;
    };

export function validateSearchQuery(
  rawQuery: string
): SearchValidationResult {

  // Check raw length before normalization.

  if (rawQuery.length > MAX_QUERY_LENGTH) {

    return {
      valid: false,
      kind: "too-long",
      message:
        `Search input is too long. ` +
        `Please enter ${MAX_QUERY_LENGTH} ` +
        `characters or fewer.`,
    };

  }

  // A genuinely empty search means browse.

  if (rawQuery.trim().length === 0) {

    return {
      valid: true,
      kind: "empty",
      query: "",
    };

  }

  // Normalize compatible Unicode characters.

  const cleanedQuery = rawQuery

    .normalize("NFKC")

    .replace(
      /[\u200B-\u200D\u2060\uFEFF]/gu,
      ""
    )

    .replace(/\s+/gu, " ")

    .trim();

  // Normalization can expand some characters.

  if (cleanedQuery.length > MAX_QUERY_LENGTH) {

    return {
      valid: false,
      kind: "too-long",
      message:
        "The normalized search input " +
        "exceeds the maximum allowed length.",
    };

  }

  // Require at least one Unicode letter or number.

  if (!/[\p{L}\p{N}]/u.test(cleanedQuery)) {

    return {
      valid: false,
      kind: "invalid-content",
      message:
        "Enter a valid company name " +
        "or registration number.",
    };

  }

  return {
    valid: true,
    kind: "search",
    query: cleanedQuery,
  };
}
