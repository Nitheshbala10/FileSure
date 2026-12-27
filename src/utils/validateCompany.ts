
import type { Company, CompanyStatus } from "../types/company";

export const VALID_STATUSES: CompanyStatus[] = [
  "Active",
  "Strike Off",
  "Amalgamated",
  "Under Liquidation",
];

export const REQUIRED_COLUMNS = [
  "company_number",
  "name",
  "old_name",
  "state",
  "incorporated",
  "status",
  "paid_up_capital_inr",
];

export function validateCompany(
  row: Record<string, string>
): Company {

  const companyNumber = (row.company_number ?? "")
    .trim()
    .toUpperCase();

  const name = (row.name ?? "").trim();
  const oldName = (row.old_name ?? "").trim();
  const state = (row.state ?? "").trim();
  const incorporated = (row.incorporated ?? "").trim();
  const status = (row.status ?? "").trim();
  const rawCapital = (row.paid_up_capital_inr ?? "").trim();

  if (!companyNumber || !name || !state) {
    throw new Error("Missing required company information");
  }

  if (!VALID_STATUSES.includes(status as CompanyStatus)) {
    throw new Error(`Invalid company status: ${status}`);
  }

  const date = new Date(incorporated);

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(incorporated) ||
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== incorporated
  ) {
    throw new Error(`Invalid incorporation date: ${incorporated}`);
  }

  const capital = Number(rawCapital);

  if (
    !/^\d+$/.test(rawCapital) ||
    !Number.isSafeInteger(capital) ||
    capital < 0
  ) {
    throw new Error(`Invalid paid-up capital: ${rawCapital}`);
  }

  return {
    company_number: companyNumber,
    name,
    old_name: oldName || null,
    state,
    incorporated,
    status: status as CompanyStatus,
    paid_up_capital_inr: capital,
  };
}
