
import { describe, it, expect } from "vitest";

import type { Company } from "../types/company";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import {
  searchCompanies,
} from "../services/searchService";

import {
  normalizeCompanyName,
} from "../utils/normalize";

const companies: Company[] = [

  {
    company_number: "U63241UP2023PTC100000",
    name: "Chandika Textiles Private Limited",
    old_name: null,
    state: "Uttar Pradesh",
    incorporated: "2023-07-22",
    status: "Strike Off",
    paid_up_capital_inr: 14200000,
  },

  {
    company_number: "U26441RJ1988PLC100137",
    name: "Bluepeak Infra India Limited",
    old_name: null,
    state: "Rajasthan",
    incorporated: "1988-03-18",
    status: "Active",
    paid_up_capital_inr: 1500000,
  },

  {
    company_number: "U91543WB1991PTC100411",
    name: "Quillon Agro India Private Limited",
    old_name: "Everline Foods Pvt Ltd",
    state: "West Bengal",
    incorporated: "1991-10-04",
    status: "Active",
    paid_up_capital_inr: 47400000,
  },

];

const index = createCompanySearchIndex(companies);

describe("Company name normalization", () => {

  it("expands company abbreviations", () => {

    expect(
      normalizeCompanyName("ABC Pvt. Ltd.")
    ).toBe("abc private limited");

  });

  it("normalizes uppercase and spaces", () => {

    expect(
      normalizeCompanyName("  ABC   PVT LTD  ")
    ).toBe("abc private limited");

  });

  it("handles missing previous names", () => {

    expect(
      normalizeCompanyName(null)
    ).toBe("");

  });

});

describe("Hybrid company search", () => {

  it("returns all companies for empty input", () => {

    expect(
      searchCompanies(index, "")
    ).toHaveLength(3);

  });

  it("returns all companies for spaces", () => {

    expect(
      searchCompanies(index, "   ")
    ).toHaveLength(3);

  });

  it("finds an exact company name", () => {

    const results = searchCompanies(
      index,
      "Chandika Textiles Private Limited"
    );

    expect(results[0].company.company_number)
      .toBe(companies[0].company_number);

    expect(results[0].matchType)
      .toBe("exact");

  });

  it("supports case-insensitive search", () => {

    const results = searchCompanies(
      index,
      "CHANDIKA"
    );

    expect(results[0].company.name)
      .toBe(companies[0].name);

  });

  it("supports partial name matching", () => {

    const results = searchCompanies(
      index,
      "Textiles"
    );

    expect(results[0].matchType)
      .toBe("partial");

  });

  it("supports previous-name search", () => {

    const results = searchCompanies(
      index,
      "Everline Foods"
    );

    expect(results[0].company.name)
      .toBe(companies[2].name);

    expect(results[0].matchedField)
      .toBe("old_name");

  });

  it("supports exact company numbers", () => {

    const results = searchCompanies(
      index,
      companies[0].company_number
    );

    expect(results[0].score).toBe(100);

    expect(results[0].matchedField)
      .toBe("company_number");

  });

  it("supports abbreviated company names", () => {

    const results = searchCompanies(
      index,
      "Chandika Textiles Pvt Ltd"
    );

    expect(results[0].matchType)
      .toBe("exact");

    expect(results[0].company.name)
      .toBe(companies[0].name);

  });

  it("supports spelling mistakes", () => {

    const results = searchCompanies(
      index,
      "Chandka"
    );

    expect(
      results.some(result =>
        result.company.company_number ===
          companies[0].company_number &&
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("supports previous-name spelling mistakes", () => {

    const results = searchCompanies(
      index,
      "Everlne Foods"
    );

    expect(
      results.some(result =>
        result.company.company_number ===
          companies[2].company_number &&
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("rejects unrelated alphanumeric input", () => {

    expect(
      searchCompanies(index, "xyz123random")
    ).toHaveLength(0);

  });

  it("rejects unrelated alphabetic input", () => {

    expect(
      searchCompanies(index, "zzzzzzzz")
    ).toHaveLength(0);

  });

  it("rejects excessively long input", () => {

    expect(
      searchCompanies(index, "a".repeat(151))
    ).toHaveLength(0);

  });

  it("rejects long whitespace input", () => {

    expect(
      searchCompanies(index, " ".repeat(151))
    ).toHaveLength(0);

  });

  it("does not return duplicate company numbers", () => {

    const results = searchCompanies(
      index,
      "Private Limited"
    );

    const numbers = results.map(
      result => result.company.company_number
    );

    expect(new Set(numbers).size)
      .toBe(numbers.length);

  });

  it("keeps direct matches above fuzzy matches", () => {

    const rankingIndex = createCompanySearchIndex([
      companies[0],
      {
        ...companies[0],
        company_number: "TEST002",
        name: "Chandka Industries Limited",
      },
    ]);

    const results = searchCompanies(
      rankingIndex,
      "Chandka"
    );

    expect(results[0].company.company_number)
      .toBe("TEST002");

    expect(results[0].matchType)
      .toBe("prefix");

    expect(
      results.some(result =>
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("does not fuzzy match incorrect company numbers", () => {

    expect(
      searchCompanies(
        index,
        "U63241UP2023PTC100009"
      )
    ).toHaveLength(0);

  });

  it("does not match punctuation-only input", () => {

    expect(
      searchCompanies(index, "!!!")
    ).toHaveLength(0);

  });

});
