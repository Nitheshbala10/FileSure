
import {
  describe,
  it,
  expect,
} from "vitest";

import {
  validateSearchQuery,
} from "../utils/validateSearchQuery";

import {
  generateCompanies,
} from "../benchmarks/generateCompanies";

describe("Advanced search input validation", () => {

  it("accepts an empty query", () => {

    expect(
      validateSearchQuery("")
    ).toEqual({

      valid: true,
      kind: "empty",
      query: "",

    });

  });

  it("accepts whitespace-only input", () => {

    expect(
      validateSearchQuery("   ").kind
    ).toBe("empty");

  });

  it("accepts exactly 150 characters", () => {

    expect(
      validateSearchQuery(
        "a".repeat(150)
      ).valid
    ).toBe(true);

  });

  it("rejects 151 characters", () => {

    expect(
      validateSearchQuery(
        "a".repeat(151)
      ).kind
    ).toBe("too-long");

  });

  it("rejects excessive whitespace input", () => {

    expect(
      validateSearchQuery(
        " ".repeat(151)
      ).kind
    ).toBe("too-long");

  });

  it("normalizes repeated whitespace", () => {

    expect(
      validateSearchQuery(
        "  Chandika   Textiles  "
      )
    ).toEqual({

      valid: true,
      kind: "search",
      query: "Chandika Textiles",

    });

  });

  it("normalizes compatible Unicode", () => {

    expect(
      validateSearchQuery("ＡＢＣ")
    ).toEqual({

      valid: true,
      kind: "search",
      query: "ABC",

    });

  });

  it("removes zero-width spaces", () => {

    expect(
      validateSearchQuery(
        "Chan\u200Bdika"
      )
    ).toEqual({

      valid: true,
      kind: "search",
      query: "Chandika",

    });

  });

  it("rejects invisible-only input", () => {

    expect(
      validateSearchQuery(
        "\u200B\u200B"
      ).kind
    ).toBe("invalid-content");

  });

  it("rejects emoji-only input", () => {

    expect(
      validateSearchQuery(
        "😀😀"
      ).kind
    ).toBe("invalid-content");

  });

  it("rejects symbols-only input", () => {

    expect(
      validateSearchQuery(
        "!@#$%^&*"
      ).kind
    ).toBe("invalid-content");

  });

  it("accepts numeric searches", () => {

    expect(
      validateSearchQuery(
        "100000"
      ).valid
    ).toBe(true);

  });

  it("accepts non-English letters", () => {

    expect(
      validateSearchQuery(
        "தமிழ்"
      ).valid
    ).toBe(true);

  });

  it("accepts ordinary punctuation", () => {

    expect(
      validateSearchQuery(
        "A & B Pvt. Ltd."
      ).valid
    ).toBe(true);

  });

  it("rejects normalization expansion", () => {

    expect(
      validateSearchQuery(
        "\uFB03".repeat(51)
      ).kind
    ).toBe("too-long");

  });

  it("preserves HTML-like input as text", () => {

    const query =
      "<script>alert(1)</script>";

    expect(
      validateSearchQuery(query)
    ).toEqual({

      valid: true,
      kind: "search",
      query,

    });

  });

});

describe("Synthetic company datasets", () => {

  it("generates the requested record count", () => {

    expect(
      generateCompanies(600)
    ).toHaveLength(600);

  });

  it("generates unique company numbers", () => {

    const companies =
      generateCompanies(1000);

    const numbers = new Set(

      companies.map(
        company => company.company_number
      )

    );

    expect(numbers.size).toBe(1000);

  });

  it("includes missing previous names", () => {

    expect(

      generateCompanies(600).some(
        company => company.old_name === null
      )

    ).toBe(true);

  });

  it("includes duplicate current names", () => {

    const companies =
      generateCompanies(600);

    const names = new Set(

      companies.map(
        company => company.name
      )

    );

    expect(names.size).toBeLessThan(
      companies.length
    );

  });

  it("generates deterministic records", () => {

    expect(
      generateCompanies(20)
    ).toEqual(
      generateCompanies(20)
    );

  });

  it("rejects invalid dataset sizes", () => {

    expect(
      () => generateCompanies(-1)
    ).toThrow();

  });

  it("rejects oversized datasets", () => {

    expect(
      () => generateCompanies(100_001)
    ).toThrow();

  });

  it("supports an empty synthetic dataset", () => {

    expect(
      generateCompanies(0)
    ).toEqual([]);

  });

});
