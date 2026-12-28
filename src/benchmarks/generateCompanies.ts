
import type {
  Company,
  CompanyStatus,
} from "../types/company";

const STATES = [

  { name: "Tamil Nadu", code: "TN" },

  { name: "Karnataka", code: "KA" },

  { name: "Maharashtra", code: "MH" },

  { name: "Delhi", code: "DL" },

  { name: "Gujarat", code: "GJ" },

  { name: "Uttar Pradesh", code: "UP" },

  { name: "Kerala", code: "KL" },

  { name: "Telangana", code: "TG" },

  { name: "Rajasthan", code: "RJ" },

  { name: "West Bengal", code: "WB" },

];

const PREFIXES = [

  "Chandika",
  "Bluepeak",
  "Kaveriya",
  "Quillon",
  "Everline",
  "Parvatiya",
  "Nova",
  "Vertex",
  "Silverline",
  "Greenfield",
  "Aster",
  "Meridian",

];

const INDUSTRIES = [

  "Textiles",
  "Technology",
  "Infrastructure",
  "Foods",
  "Trading",
  "Industries",
  "Logistics",
  "Energy",
  "Agro",
  "Consulting",

];

const STATUSES: CompanyStatus[] = [

  "Active",
  "Strike Off",
  "Amalgamated",
  "Under Liquidation",

];

export function generateCompanies(
  count: number
): Company[] {

  if (
    !Number.isSafeInteger(count) ||
    count < 0 ||
    count > 100_000
  ) {

    throw new Error(
      "Invalid benchmark dataset size"
    );

  }

  return Array.from(
    { length: count },

    (_, index): Company => {

      const state =
        STATES[index % STATES.length];

      const prefix =
        PREFIXES[index % PREFIXES.length];

      const industry =
        INDUSTRIES[
          Math.floor(
            index / PREFIXES.length
          ) % INDUSTRIES.length
        ];

      const year =
        1980 + (index % 47);

      const serial =
        String(index + 1).padStart(6, "0");

      const suffix =
        index % 3 === 0
          ? "Limited"
          : "Private Limited";

      const companyType =
        suffix === "Limited"
          ? "PLC"
          : "PTC";

      return {

        company_number:
          `U62000${state.code}` +
          `${year}${companyType}${serial}`,

        name:
          `${prefix} ${industry} ${suffix}`,

        old_name:
          index % 7 === 0
            ? `${prefix} Solutions Pvt Ltd`
            : null,

        state: state.name,

        incorporated:
          `${year}-01-15`,

        status:
          index % 10 < 6

            ? "Active"

            : STATUSES[
                1 + (index % 3)
              ],

        paid_up_capital_inr:
          100_000 +
          (index % 1000) * 50_000,

      };

    }
  );
}
