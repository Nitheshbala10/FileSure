
import {
  describe,
  expect,
  it,
} from "vitest";

import {
  validateCompany,
  REQUIRED_COLUMNS,
  VALID_STATUSES,
} from "../utils/validateCompany";

function createValidRow(
  overrides: Record<string, string> = {}
): Record<string, string> {
  return {
    company_number: "U12345TN2020PTC000001",
    name: "Chandika Textiles Private Limited",
    old_name: "",
    state: "Tamil Nadu",
    incorporated: "2020-01-15",
    status: "Active",
    paid_up_capital_inr: "500000",
    ...overrides,
  };
}

describe("Company record validation", () => {
  it("validates a correct company record", () => {
    const company = validateCompany(
      createValidRow()
    );

    expect(company).toEqual({
      company_number: "U12345TN2020PTC000001",
      name: "Chandika Textiles Private Limited",
      old_name: null,
      state: "Tamil Nadu",
      incorporated: "2020-01-15",
      status: "Active",
      paid_up_capital_inr: 500000,
    });
  });

  it("normalizes company numbers to uppercase", () => {
    const company = validateCompany(
      createValidRow({
        company_number:
          "  u12345tn2020ptc000001  ",
      })
    );

    expect(company.company_number).toBe(
      "U12345TN2020PTC000001"
    );
  });

  it("trims whitespace from company information", () => {
    const company = validateCompany(
      createValidRow({
        name: "  Test Company  ",
        state: "  Tamil Nadu  ",
        old_name: "  Previous Company  ",
        status: "  Active  ",
        incorporated: "  2020-01-15  ",
        paid_up_capital_inr: "  500000  ",
      })
    );

    expect(company.name).toBe("Test Company");
    expect(company.state).toBe("Tamil Nadu");
    expect(company.old_name).toBe("Previous Company");
    expect(company.status).toBe("Active");
    expect(company.incorporated).toBe("2020-01-15");
    expect(company.paid_up_capital_inr).toBe(500000);
  });

  it("preserves a previous company name", () => {
    const company = validateCompany(
      createValidRow({
        old_name: "Chandika Industries",
      })
    );

    expect(company.old_name).toBe(
      "Chandika Industries"
    );
  });

  it("converts empty previous names to null", () => {
    const company = validateCompany(
      createValidRow({
        old_name: "   ",
      })
    );

    expect(company.old_name).toBeNull();
  });

  it("accepts an absent previous company name", () => {
    const row = createValidRow();

    delete row.old_name;

    expect(
      validateCompany(row).old_name
    ).toBeNull();
  });

  it.each([
    "company_number",
    "name",
    "state",
  ])("rejects an empty %s", (field) => {
    expect(() =>
      validateCompany(
        createValidRow({
          [field]: "",
        })
      )
    ).toThrow(
      "Missing required company information"
    );
  });

  it.each([
    "company_number",
    "name",
    "state",
  ])("rejects an absent %s", (field) => {
    const row = createValidRow();

    delete row[field];

    expect(() =>
      validateCompany(row)
    ).toThrow(
      "Missing required company information"
    );
  });

  it("rejects whitespace-only required information", () => {
    expect(() =>
      validateCompany(
        createValidRow({
          name: "    ",
        })
      )
    ).toThrow(
      "Missing required company information"
    );
  });

  it.each(VALID_STATUSES)(
    "accepts company status %s",
    (status) => {
      const company = validateCompany(
        createValidRow({ status })
      );

      expect(company.status).toBe(status);
    }
  );

  it.each([
    "",
    "Unknown",
    "Closed",
    "active",
  ])("rejects invalid status '%s'", (status) => {
    expect(() =>
      validateCompany(
        createValidRow({ status })
      )
    ).toThrow("Invalid company status");
  });

  it("rejects an absent company status", () => {
    const row = createValidRow();

    delete row.status;

    expect(() =>
      validateCompany(row)
    ).toThrow("Invalid company status");
  });

  it.each([
    "2020-02-29",
    "2024-02-29",
    "2000-01-01",
    "2025-12-31",
  ])("accepts valid date %s", (incorporated) => {
    const company = validateCompany(
      createValidRow({ incorporated })
    );

    expect(company.incorporated).toBe(
      incorporated
    );
  });

  it.each([
    "",
    "invalid-date",
    "15-01-2020",
    "2020/01/15",
    "2020-1-5",
    "2020-13-01",
    "2020-02-30",
    "2023-02-29",
    "2020-04-31",
  ])("rejects invalid date '%s'", (incorporated) => {
    expect(() =>
      validateCompany(
        createValidRow({ incorporated })
      )
    ).toThrow("Invalid incorporation date");
  });

  it("rejects an absent incorporation date", () => {
    const row = createValidRow();

    delete row.incorporated;

    expect(() =>
      validateCompany(row)
    ).toThrow("Invalid incorporation date");
  });

  it.each([
    ["0", 0],
    ["100", 100],
    ["500000", 500000],
    ["000100", 100],
    ["9007199254740991", Number.MAX_SAFE_INTEGER],
  ])(
    "accepts valid capital %s",
    (rawCapital, expectedCapital) => {
      const company = validateCompany(
        createValidRow({
          paid_up_capital_inr: rawCapital,
        })
      );

      expect(
        company.paid_up_capital_inr
      ).toBe(expectedCapital);
    }
  );

  it.each([
    "",
    "-100",
    "12.50",
    "abc",
    "Infinity",
    "NaN",
    "1e5",
    "5,00,000",
    "9007199254740992",
  ])("rejects invalid capital '%s'", (capital) => {
    expect(() =>
      validateCompany(
        createValidRow({
          paid_up_capital_inr: capital,
        })
      )
    ).toThrow("Invalid paid-up capital");
  });

  it("rejects absent paid-up capital", () => {
    const row = createValidRow();

    delete row.paid_up_capital_inr;

    expect(() =>
      validateCompany(row)
    ).toThrow("Invalid paid-up capital");
  });

  it("defines all required dataset columns", () => {
    expect(REQUIRED_COLUMNS).toEqual([
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ]);
  });

  it("defines all supported company statuses", () => {
    expect(VALID_STATUSES).toEqual([
      "Active",
      "Strike Off",
      "Amalgamated",
      "Under Liquidation",
    ]);
  });
});
