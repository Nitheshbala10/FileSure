import { memo } from "react";

import {
  Building2,
  CalendarDays,
  MapPin,
  IndianRupee,
  History,
  Search,
} from "lucide-react";

import type {
  SearchResult,
} from "../types/search";

import {
  formatCurrency,
  formatDate,
} from "../utils/formatters";

import StatusBadge from "./StatusBadge";

import HighlightedText from "./HighlightedText";

interface CompanyCardProps {
  result: SearchResult;
  query: string;
}

function CompanyCard({
  result,
  query,
}: CompanyCardProps) {

  const { company } = result;

  function getMatchLabel(): string {

    if (result.matchType === "browse") {
      return "";
    }

    if (result.matchType === "fuzzy") {
      return "Approximate match";
    }

    if (result.matchedField === "old_name") {
      return "Previous name match";
    }

    if (
      result.matchedField === "company_number"
    ) {
      return "Company number match";
    }

    return "Company name match";
  }

  const matchLabel = getMatchLabel();

  return (

    <article
      className="company-card"
      data-testid="company-card"
      aria-labelledby={`company-name-${company.company_number} company-number-${company.company_number}`}
    >

      <div className="company-card-header">

        <div className="company-identity">

          <div className="company-icon">

            <Building2
              size={24}
              aria-hidden="true"
            />

          </div>

          <div className="company-title-group">

            <h3
              id={`company-name-${company.company_number}`}
              className="company-name"
              tabIndex={-1}
            >

              <HighlightedText
                text={company.name}
                query={query}
              />

            </h3>

            <p
              id={`company-number-${company.company_number}`}
              className="company-number"
            >

              <HighlightedText
                text={company.company_number}
                query={query}
              />

            </p>

          </div>

        </div>

        <StatusBadge
          status={company.status}
        />

      </div>

      {company.old_name && (

        <div className="previous-name">

          <History
            size={16}
            aria-hidden="true"
          />

          <span>

            <strong>Formerly: </strong>

            <HighlightedText
              text={company.old_name}
              query={query}
            />

          </span>

        </div>

      )}

      {matchLabel && (

        <div className="match-indicator">

          <Search
            size={13}
            aria-hidden="true"
          />

          {matchLabel}

        </div>

      )}

      <dl className="company-details">

        <div className="company-detail">

          <dt>

            <MapPin
              size={15}
              aria-hidden="true"
            />

            Registration state

          </dt>

          <dd>{company.state}</dd>

        </div>

        <div className="company-detail">

          <dt>

            <CalendarDays
              size={15}
              aria-hidden="true"
            />

            Incorporated

          </dt>

          <dd>
            {formatDate(company.incorporated)}
          </dd>

        </div>

        <div className="company-detail">

          <dt>

            <IndianRupee
              size={15}
              aria-hidden="true"
            />

            Paid-up capital

          </dt>

          <dd>
            {formatCurrency(
              company.paid_up_capital_inr
            )}
          </dd>

        </div>

      </dl>

    </article>
  );
}

export default memo(CompanyCard);