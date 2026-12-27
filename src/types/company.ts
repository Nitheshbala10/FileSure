
export type CompanyStatus =
  | "Active"
  | "Strike Off"
  | "Amalgamated"
  | "Under Liquidation";

export interface Company {
  company_number: string;
  name: string;
  old_name: string | null;
  state: string;
  incorporated: string;
  status: CompanyStatus;
  paid_up_capital_inr: number;
}
