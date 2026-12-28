
import { useMemo } from "react";

import {
  Building2,
  CircleCheck,
  MapPin,
} from "lucide-react";

import type { Company } from "../types/company";

interface DirectoryStatsProps {
  companies: Company[];
}

export default function DirectoryStats({
  companies,
}: DirectoryStatsProps) {

  const stats = useMemo(() => {

    const activeCompanies = companies.filter(
      company => company.status === "Active"
    ).length;

    const stateCount = new Set(
      companies.map(company => company.state)
    ).size;

    return [
      {
        label: "Company records",
        value: companies.length,
        Icon: Building2,
      },
      {
        label: "Active companies",
        value: activeCompanies,
        Icon: CircleCheck,
      },
      {
        label: "Registration states",
        value: stateCount,
        Icon: MapPin,
      },
    ];

  }, [companies]);

  return (
    <section
      className="directory-stats"
      aria-label="Directory overview"
    >

      {stats.map(({ label, value, Icon }) => (

        <article
          className="stat-card"
          key={label}
        >

          <div className="stat-icon">
            <Icon size={21} aria-hidden="true" />
          </div>

          <div>
            <p className="stat-label">
              {label}
            </p>

            <p className="stat-value">
              {value.toLocaleString("en-IN")}
            </p>
          </div>

        </article>

      ))}

    </section>
  );
}
