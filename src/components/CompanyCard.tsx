
import type { SearchResult } from "../types/search";

interface CompanyCardProps {
  result: SearchResult;
}

export default function CompanyCard({
  result,
}: CompanyCardProps) {
  const { company, matchedField, matchType } = result;

  const formattedCapital =
    company.paid_up_capital_inr.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  return (
    <article className="company-card">
      <div className="company-header">
        <h3>{company.name}</h3>

        <span
          className={
            company.status === "Active"
              ? "status status-active"
              : "status status-inactive"
          }
        >
          {company.status}
        </span>
      </div>

      <p className="company-number">
        {company.company_number}
      </p>

      {company.old_name && (
        <p>Formerly: {company.old_name}</p>
      )}

      <div className="company-details">
        <p>
          <strong>State:</strong> {company.state}
        </p>

        <p>
          <strong>Incorporated:</strong>{" "}
          {company.incorporated}
        </p>

        <p>
          <strong>Paid-up Capital:</strong>{" "}
          {formattedCapital}
        </p>
      </div>

      {matchType === "fuzzy" ? (
        <div className="fuzzy-match-label">
          {matchedField === "old_name"
            ? "Approximate match to previous name"
            : "Approximate company name match"}
        </div>
      ) : matchedField === "old_name" ? (
        <p className="match-information">
          Matched previous company name
        </p>
      ) : matchedField === "company_number" ? (
        <p className="match-information">
          Matched company number
        </p>
      ) : null}
    </article>
  );
}
