
import { useEffect, useState } from "react";

import type { Company } from "./types/company";
import { loadCompanies } from "./services/companyService";

import "./App.css";

function App() {

  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {

    let cancelled = false;

    async function initializeData() {

      setLoading(true);
      setError("");

      try {

        const data = await loadCompanies();

        if (!cancelled) {
          setCompanies(data);
          console.log("Total companies:", data.length);
          console.table(data.slice(0, 5));
        }

      } catch (error) {

        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Something went wrong"
          );
        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    initializeData();

    return () => {
      cancelled = true;
    };

  }, [attempt]);

  if (loading) {
    return (
      <main className="container">
        <h1>FileSure</h1>
        <p role="status">Loading company data...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <h1>FileSure</h1>
        <p role="alert">Unable to load company data.</p>
        <p>{error}</p>

        <button onClick={() => setAttempt(a => a + 1)}>
          Try again
        </button>
      </main>
    );
  }

  return (
    <main className="container">

      <h1>FileSure</h1>
      <p>Intelligent Company Search</p>

      <h2>Total Companies: {companies.length}</h2>

      <p>Displaying the first 5 company records.</p>

      <section className="company-list">

        {companies.slice(0, 5).map(company => (

          <article
            className="company-card"
            key={company.company_number}
          >

            <h3>{company.name}</h3>

            <p>Company Number: {company.company_number}</p>

            {company.old_name && (
              <p>Previous Name: {company.old_name}</p>
            )}

            <p>State: {company.state}</p>

            <p>Status: {company.status}</p>

            <p>Incorporated: {company.incorporated}</p>

            <p>
              Paid-up Capital:{" "}
              {company.paid_up_capital_inr.toLocaleString(
                "en-IN",
                {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 0,
                }
              )}
            </p>

          </article>

        ))}

      </section>

    </main>
  );
}

export default App;
