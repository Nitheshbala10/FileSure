
import {
  describe,
  it,
  expect,
} from "vitest";

import {
  getHighlightParts,
} from "../utils/highlight";

import {
  formatCurrency,
  formatDate,
} from "../utils/formatters";

describe("Search highlighting", () => {

  it("highlights an exact text match", () => {

    expect(
      getHighlightParts(
        "Chandika Textiles",
        "Chandika"
      )
    ).toEqual([
      {
        text: "Chandika",
        matched: true,
      },
      {
        text: " Textiles",
        matched: false,
      },
    ]);

  });

  it("supports case-insensitive matching", () => {

    const parts = getHighlightParts(
      "Chandika Textiles",
      "CHANDIKA"
    );

    expect(parts[0]).toEqual({
      text: "Chandika",
      matched: true,
    });

  });

  it("does not highlight an empty query", () => {

    expect(
      getHighlightParts("Chandika", "")
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("does not highlight whitespace-only input", () => {

    expect(
      getHighlightParts("Chandika", "   ")
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("preserves text when there is no match", () => {

    expect(
      getHighlightParts(
        "Chandika",
        "xyz123random"
      )
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("supports abbreviation equivalents", () => {

    const parts = getHighlightParts(
      "Chandika Private Limited",
      "Pvt Ltd"
    );

    expect(
      parts
        .filter(part => part.matched)
        .map(part => part.text)
    ).toEqual([
      "Private",
      "Limited",
    ]);

  });

  it("highlights company numbers", () => {

    const parts = getHighlightParts(
      "U63241UP2023PTC100000",
      "u63241"
    );

    expect(parts[0]).toEqual({
      text: "U63241",
      matched: true,
    });

  });

  it("treats regex characters as literal text", () => {

    const parts = getHighlightParts(
      "A.B Company",
      "."
    );

    expect(
      parts.filter(part => part.matched)
    ).toEqual([
      {
        text: ".",
        matched: true,
      },
    ]);

  });

  it("does not highlight excessively long queries", () => {

    const parts = getHighlightParts(
      "Chandika",
      "a".repeat(151)
    );

    expect(parts).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("preserves the original text after segmentation", () => {

    const original =
      "Chandika Textiles Private Limited";

    const parts = getHighlightParts(
      original,
      "Textiles Pvt Ltd"
    );

    expect(
      parts.map(part => part.text).join("")
    ).toBe(original);

  });

});

describe("Display formatting", () => {

  it("formats currency using Indian grouping", () => {

    expect(
      formatCurrency(14200000)
    ).toBe("₹1,42,00,000");

  });

  it("formats incorporation dates consistently", () => {

    expect(
      formatDate("2023-07-22")
    ).toBe("22 Jul 2023");

  });

});
