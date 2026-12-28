
export type CompanyStatus = string;

export interface Company {
  company_number: string;
  name: string;
  old_name: string | null;
  state: string;
  status: CompanyStatus;
  incorporated: string;
  paid_up_capital_inr: number;
}
