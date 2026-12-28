
import type { CompanyStatus } from "../types/company";

interface StatusBadgeProps {
  status: CompanyStatus;
}

const STATUS_CLASSES: Record<
  CompanyStatus,
  string
> = {
  Active: "status-active",
  "Strike Off": "status-strike-off",
  Amalgamated: "status-amalgamated",
  "Under Liquidation": "status-liquidation",
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {

  return (
    <span
      className={`status-badge ${STATUS_CLASSES[status]}`}
    >
      <span
        className="status-dot"
        aria-hidden="true"
      />

      {status}
    </span>
  );
}
