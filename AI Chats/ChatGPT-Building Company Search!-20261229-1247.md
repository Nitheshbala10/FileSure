# Building Company Search!

**User:** Anonymous  
**Created:** 12/27/2026 19:25:04  
**Updated:** 12/28/2026 22:45:13  
**Exported:** 12/29/2026 12:47:23  
**Link:** [https://chatgpt.com/g/g-p-6b3118af68e88191a2340dfb847ea925-filesure/c/6b3118b7-c344-83ec-bf3a-9f4f6123dc27](https://chatgpt.com/g/g-p-6b3118af68e88191a2340dfb847ea925-filesure/c/6b3118b7-c344-83ec-bf3a-9f4f6123dc27)  

## Prompt:
12/27/2026, 7:56:28 PM

Act as a Senior software developer reviewing and teaching me on this build . We are going to build a project . The project is about building a company search&#x20;

\------

What we are going to build?&#x20;

We are going to build a search page and over a list of 600 made up company names will be there. It should:

1\. Find companies by name , old name or company number, even with a spelling mistake it should be capable enough to end up in the right result

2\. Show enough to tell two similar companies apart&#x20;

3\. Filter by state and status&#x20;

4\. Make it clear when nothing matches and what to try next

About the UI :

1. It should be clear and pleasant to use, the first time , with no instructions&#x20;
2. A good layout , typography, spacing and colour. Like it should be easily accessible by any customer and they should not find any difficulty in navigation&#x20;
3. Even it should work well on both mobile phone and laptop it should be responsive&#x20;
4. The main thing is what it shows when the input is empty, wrong or very long&#x20;

\-----

I have attached a csv file which contains all 600 made up company names&#x20;

Lets build the project step by step

[Attachment: companies.csv]

## Response:
12/27/2026, 7:56:35 PM · gpt-6-2

> **Analyzed company dataset structure**
>
> 
>
> **Analyzing Company Dataset Structure**
>
>
> **Worked**
>
> 
>
> Worked for 10s

# FileSure - Intelligent Company Search

We are going to build this project as a professional software development project, rather than just a basic search bar that filters company names.

I'll act as your **Senior Software Developer, Technical Mentor and Code Reviewer** throughout the build.

At every stage, we will follow four principles\:

- **Understand\:** What are we building and why?
- **Implement\:** Write clean, maintainable code.
- **Test\:** Check normal inputs, edge cases and unexpected behaviour.
- **Review\:** Identify weaknesses and improve the implementation before moving forward.

We will build it step by step so that you can independently explain the architecture, algorithms, design decisions and code in an interview.

## 1\. Understanding your dataset

I inspected your uploaded `companies.csv` file. It contains exactly 600 company records and seven columns.

| Column | Purpose |
|--------|--------|
| `company_number` | Unique company identification number |
| `name` | Current company name |
| `old_name` | Previous company name |
| `state` | Registered state |
| `incorporated` | Incorporation date |
| `status` | Current company status |
| `paid_up_capital_inr` | Paid-up capital in Indian rupees |

Total companies

# 600

Unique company names

# 424

Companies with previous names

# 90

Unique company numbers

# 600

---

**Company status distribution**

**Company distribution by state**

### Senior developer's observations

There are three important findings in your dataset.

| Observation | Development decision |
|--------|--------|
| Only 424 distinct names among 600 companies | Company name cannot be used as a primary key. |
| 510 companies have no old name | Missing values must be handled safely. |
| All 600 company numbers are unique | Use company number as the unique identifier. |

The duplicate company names make your second requirement particularly important. We must provide enough information for users to distinguish companies with identical names.

## 2\. Technology stack

I recommend the following stack for this project.

| Technology | Purpose |
|--------|--------|
| React.js | Frontend development |
| TypeScript | Type-safe and maintainable code |
| Vite | Development server and build tool |
| CSS | Responsive UI and accessibility |
| Fuse.js | Fuzzy search and typo tolerance |
| Papa Parse | CSV data processing |
| Vitest | Automated unit testing |
| Git and GitHub | Version control |
| Vercel | Deployment |

### Why are we not using a backend or database initially?

We have only 600 company records, which is a relatively small dataset.

A client-side search engine can handle this without requiring a server, database or API.

This gives us faster development, simpler deployment and fewer unnecessary dependencies. If the application eventually handles millions of records, we can introduce a backend with PostgreSQL or a dedicated search engine.

A good software engineer chooses technology based on requirements, not the number of technologies they can include.

## 3\. System architecture

```svg
<svg viewBox="0 0 340 405" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="95" y="8" width="150" height="43" rx="8" fill="#64748b" fill-opacity=".12" stroke="#64748b" /><text x="170" y="26" font-size="12" text-anchor="middle" font-weight="600" fill="currentColor">companies.csv</text><text x="170" y="40" font-size="10" text-anchor="middle" fill="currentColor">600 company records</text><path d="M170 51 V75" stroke="currentColor" opacity=".5" /><path d="M165 69 L170 76 L175 69" fill="none" stroke="currentColor" /><rect x="80" y="77" width="180" height="46" rx="8" fill="#3b82f6" fill-opacity=".09" stroke="#3b82f6" /><text x="170" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Data processing layer</text><text x="170" y="111" text-anchor="middle" font-size="10" fill="currentColor">Parse · Validate · Normalize</text><path d="M170 123 V148" stroke="currentColor" opacity=".5" /><path d="M165 142 L170 149 L175 142" fill="none" stroke="currentColor" /><rect x="80" y="150" width="180" height="45" rx="8" fill="#8b5cf6" fill-opacity=".09" stroke="#8b5cf6" /><text x="170" y="169" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Search engine</text><text x="170" y="183" text-anchor="middle" font-size="10" fill="currentColor">Exact · Partial · Fuzzy matching</text><path d="M170 195 V222" stroke="currentColor" opacity=".5" /><path d="M165 216 L170 223 L175 216" fill="none" stroke="currentColor" /><rect x="80" y="224" width="180" height="45" rx="8" fill="#0d9488" fill-opacity=".09" stroke="#0d9488" /><text x="170" y="243" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Filtering and ranking</text><text x="170" y="257" text-anchor="middle" font-size="10" fill="currentColor">State · Status · Relevance</text><path d="M170 269 V294" stroke="currentColor" opacity=".5" /><path d="M165 288 L170 295 L175 288" fill="none" stroke="currentColor" /><rect x="65" y="296" width="210" height="45" rx="8" fill="#3b82f6" fill-opacity=".09" stroke="#3b82f6" /><text x="170" y="315" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">React user interface</text><text x="170" y="329" text-anchor="middle" font-size="10" fill="currentColor">Search · Results · Empty states</text><path d="M170 341 V355 H90 V366 M170 355 H250 V366" stroke="currentColor" opacity=".5" fill="none" /><rect x="30" y="367" width="120" height="30" rx="6" fill="#64748b" fill-opacity=".09" stroke="#64748b" /><rect x="190" y="367" width="120" height="30" rx="6" fill="#64748b" fill-opacity=".09" stroke="#64748b" /><text x="90" y="386" text-anchor="middle" font-size="11" fill="currentColor">Desktop / Laptop</text><text x="250" y="386" text-anchor="middle" font-size="11" fill="currentColor">Mobile / Tablet</text></svg>
```

## 4\. How our search engine will work

We will not simply use a JavaScript `includes()` function. We will implement multiple levels of matching and relevance ranking.

| Search input | Expected behaviour |
|--------|--------|
| Chandika Textiles | Exact name match |
| chandika textiles | Case-insensitive match |
| Chandika | Partial name match |
| Chandka Textils | Typo-tolerant match |
| Everline Foods | Previous company name match |
| U63241UP2023PTC100000 | Exact company number match |
| Bluepeak Infra Ltd | Normalized company name match |
| Spaces only | Treat as empty input |
| Random unrelated characters | Helpful no-results message |

Exact matches should receive higher priority than approximate matches. We should also prevent the fuzzy search engine from returning irrelevant companies simply because some letters are similar.

## 5\. Proposed user interface

Here is a small interactive prototype using five actual records from your CSV. This is to establish our design direction before implementing the full application.

# FileSure

Company directory

---

# Find a company

Search company names, previous names or registration numbers.

[Input placeholder: e\.g\. Bluepeak Infra] (Current value unavailable.)

StateCurrent selection unavailable.

Status

- All statuses
- Active
- Strike Off
- Amalgamated
- Under Liquidation
Current selection unavailable.

[Clear filters]

FileSure · Demonstration dataset

This prototype supports basic searching, filtering, resetting and expanding company details. It is not yet the full application, and fuzzy search has not been implemented in this preview.

## 6\. Edge cases we must handle

This will be one of the most important parts of our project.

| Situation | UI behaviour |
|--------|--------|
| Empty input | Display the browsable company directory |
| Incorrect spelling | Show relevant approximate matches |
| No matching company | Explain what the user can try next |
| Very long input | Display a friendly validation message |
| Duplicate company names | Show number, state and incorporation date |
| Missing old name | Hide the previous-name field |
| Multiple filters | Apply both filters together |
| CSV loading failure | Show an error with a retry option |
| Mobile screen | Responsive company cards without horizontal scrolling |
| Keyboard navigation | Accessible controls and visible focus indicators |
| Special characters | Handle safely without crashing |

## 7\. Complete development roadmap

**Development progress**

/10 completed

---

# Step 1 - Project initialization

**Objective\:** Set up a clean and working development environment.

We are not going to implement the search engine yet. First, we need a solid foundation.

### 1.1 Install the required software

| Software | Download |
|--------|--------|
| Node.js (LTS) | [nodejs.org](https://nodejs.org/en/download?utm_source=chatgpt.com) |
| Visual Studio Code | [code.visualstudio.com](https://code.visualstudio.com/?utm_source=chatgpt.com) |
| Git | [git-scm.com](https://git-scm.com/downloads?utm_source=chatgpt.com) |

If you already have these installed, you do not need to reinstall them.

### 1.2 Verify the installations

Open your VS Code terminal or Windows Command Prompt.

```bash
node -v
```

```bash
npm -v
```

```bash
git --version
```

All three commands should return their respective version numbers.

### 1.3 Create the React project

Open the location where you want to store your project in the terminal.

```bash
npm create vite@latest filesure -- --template react-ts
```

Enter the project folder\:

```bash
cd filesure
```

Install the dependencies\:

```bash
npm install
```

Open the project in VS Code\:

```bash
code .
```

### What did we just do?

| Command | Explanation |
|--------|--------|
| `npm create vite@latest` | Creates a new Vite project |
| `filesure` | Name of our project |
| `--template react-ts` | Selects React with TypeScript |
| `cd filesure` | Enters the project directory |
| `npm install` | Installs required dependencies |
| `code .` | Opens the current folder in VS Code |

### 1.4 Install our project libraries

```bash
npm install fuse.js papaparse lucide-react
```

```bash
npm install -D @types/papaparse vitest
```

Fuse.js will handle fuzzy searching, Papa Parse will read our CSV, Lucide React will provide consistent UI icons, and Vitest will help us test our code.

### 1.5 Create the folder structure

Inside your project, create the following structure. Some of these folders will already exist.

Copy your uploaded `companies.csv` into\:

```text
filesure/public/data/companies.csv
```

Do not modify the original CSV data.

### 1.6 Understand the folder responsibilities

| Folder | Responsibility |
|--------|--------|
| `components` | Reusable UI components |
| `hooks` | Reusable React state logic |
| `services` | CSV loading and search engine |
| `types` | TypeScript data definitions |
| `utils` | Normalization and helper functions |
| `tests` | Automated test cases |
| `assets` | Images and visual resources |
| `public/data` | Company dataset |

This separation of responsibilities will make our code easier to understand, test and maintain.

### 1.7 Run the application

In the terminal, execute\:

```bash
npm run dev
```

You should receive an output similar to\:

```text
VITE ready

Local: http://localhost:5173/
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com) in your browser. You should see the default React and Vite welcome page.

## Step 1 - Completion checklist

of  tasks completed

[Continue to Step 2]

**Developer review\:** I have selected React, TypeScript, a client-side architecture and a provisional 150-character search limit without explicit technology constraints from you. These are proposed design decisions, not mandatory requirements. Your CSV has been inspected, but the application has not yet been built or tested on your computer.

Complete Step 1 and send me your terminal output. We will then proceed to **Step 2 - Data engineering and CSV processing**, where we will write our first actual project code and understand it thoroughly.

## Prompt:
12/27/2026, 8:11:22 PM

Step 1 completed successfully. Teach me Step 2: CSV data processing, validation and TypeScript company data models.

## Response:
12/27/2026, 8:11:35 PM · gpt-6-2

> **Analyzed company data quality**
>
> 
>
> **Analyzing Company Data Quality**
>
>
> **Worked**
>
> 
>
> Worked for 15s

# Step 2 - Data Engineering and CSV Processing

(Step 1 completed)

2 of 10 stages

Now we are going to build the data foundation of FileSure.

As a senior developer, I would never start implementing a search algorithm before ensuring that the underlying data is clean, reliable and correctly structured. Even a sophisticated search algorithm can produce poor results when the data is incorrect.

## 2.1 What will you learn?

- TypeScript interfaces and data types.
- Reading CSV files using Papa Parse.
- Data validation and normalization.
- Asynchronous programming using `async` and `await`\.
- Error handling.
- Connecting the data layer to React.

By the end of this step, our application should successfully load all 600 companies and display their information.

## 2.2 Data processing architecture

This process is commonly known as a **data ingestion pipeline**\.

## 2.3 Understand the CSV before writing code

I checked your actual CSV again. Here is the first record\:

| Field | Value |
|--------|--------|
| company\_number | U63241UP2023PTC100000 |
| name | Chandika Textiles Private Limited |
| old\_name | Empty |
| state | Uttar Pradesh |
| incorporated | 2023-07-22 |
| status | Strike Off |
| paid\_up\_capital\_inr | 14200000 |

There are 600 unique company numbers, and 510 records have an empty `old_name`\. All other columns have values in every record.

This means an empty old name is valid data, not an error.

---

## 2.4 Create the TypeScript data model

**File location\:** `src/types/company.ts`

Create this file and paste the following code.

```typescript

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
```

### Understanding the code

**What is an interface?**

An interface is like a blueprint that defines how an object should be structured.

Imagine that every company is required to fill out a registration form. The interface defines what information that form must contain and what type of information is allowed.

| Code | Meaning |
|--------|--------|
| `export` | Allows other files to import this definition |
| `interface Company` | Defines the structure of a company |
| `string` | Accepts text |
| `number` | Accepts numerical values |
| `string \\| null` | Accepts text or an absent value |
| `CompanyStatus` | Restricts status to four permitted values |

### Why is the company number a string?

Even though it is called a company number, it contains both letters and numbers.

```typescript
company_number: "U63241UP2023PTC100000"
```

Therefore, we must store it as a string.

### Why use a union type for status?

```typescript
export type CompanyStatus =
  | "Active"
  | "Strike Off"
  | "Amalgamated"
  | "Under Liquidation";
```

This is called a **union type**\.

It prevents us from accidentally assigning an unsupported status in our TypeScript code.

For example\:

```typescript
let status: CompanyStatus = "Active";  // Valid

let status: CompanyStatus = "Unknown"; // Type error
```

TypeScript checks this during development, but it does not automatically validate external CSV data at runtime. We must implement that separately.

---

## 2.5 Create the data validation layer

**File location\:** `src/utils/validateCompany.ts`

```typescript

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
```

### Understanding the important concepts

**1\. Record type**

```typescript
row: Record<string, string>
```

This tells TypeScript that the raw CSV row is an object containing string keys and string values.

CSV values initially arrive as text, including numerical values.

**2\. Nullish coalescing operator (`??`\)**

```typescript
row.name ?? ""
```

If `row.name` is missing or null, use an empty string instead. This prevents errors when calling string methods.

**3\. Data normalization**

```typescript
.trim()
.toUpperCase()
```

Before normalization

u63241up2023ptc100000

trim() + toUpperCase()

After normalization

`U63241UP2023PTC100000`

We preserve the original capitalization of company names because those names will be displayed to users. Later, we will create separate normalized values for searching.

**4\. Converting strings into numbers**

```typescript
const capital = Number(rawCapital);
```

String

**"14200000"**

Number

**14200000**

This will allow us to perform numerical comparisons and format capital amounts as Indian currency.

**5\. Throwing errors**

```typescript
throw new Error("Missing required company information");
```

Instead of silently accepting invalid data, we generate an error that can be handled by our data loading service.

---

## 2.6 Create the CSV loading service

**File location\:** `src/services/companyService.ts`

```typescript

import Papa from "papaparse";

import type { Company } from "../types/company";

import {
  validateCompany,
  REQUIRED_COLUMNS,
} from "../utils/validateCompany";

export async function loadCompanies(): Promise<Company[]> {

  const response = await fetch(
    `${import.meta.env.BASE_URL}data/companies.csv`
  );

  if (!response.ok) {
    throw new Error("Unable to load the company dataset");
  }

  const csvText = await response.text();

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) => header.trim(),
  });

  if (parsed.errors.length > 0) {
    throw new Error(
      `CSV parsing failed: ${parsed.errors[0].message}`
    );
  }

  const headers = parsed.meta.fields ?? [];

  const missingColumns = REQUIRED_COLUMNS.filter(
    (column) => !headers.includes(column)
  );

  if (missingColumns.length > 0) {
    throw new Error(
      `Missing CSV columns: ${missingColumns.join(", ")}`
    );
  }

  const companies: Company[] = [];
  const companyNumbers = new Set<string>();

  for (const [index, row] of parsed.data.entries()) {

    try {
      const company = validateCompany(row);

      if (companyNumbers.has(company.company_number)) {
        throw new Error(
          `Duplicate company number: ${company.company_number}`
        );
      }

      companyNumbers.add(company.company_number);
      companies.push(company);

    } catch (error) {

      const message =
        error instanceof Error ? error.message : "Invalid data";

      throw new Error(`CSV record ${index + 1}: ${message}`);
    }
  }

  if (companies.length === 0) {
    throw new Error("The company dataset is empty");
  }

  return companies;
}
```

### How does Papa Parse work?

Papa Parse converts CSV text into JavaScript objects.

**Input\:**

```csv
name,state,status
ABC Limited,Tamil Nadu,Active
XYZ Limited,Kerala,Strike Off
```

**Output\:**

```javascript
[
  {
    name: "ABC Limited",
    state: "Tamil Nadu",
    status: "Active"
  },
  {
    name: "XYZ Limited",
    state: "Kerala",
    status: "Strike Off"
  }
]
```

We could write our own CSV parser, but CSV files can contain commas inside quoted values, escaped quotation marks and multiline fields. Using a dedicated library avoids unnecessary complexity.

### Understanding async and await

```typescript
const response = await fetch(...);
const csvText = await response.text();
```

Loading a file takes time. JavaScript uses asynchronous programming so that the browser does not have to freeze while waiting for the file.

1. React requests company data.
2. `fetch()` requests the CSV file.
3. The browser waits asynchronously for the response.
4. Papa Parse converts the CSV into objects.
5. Every company is validated.
6. The service returns a clean company array.

```typescript
Promise<Company[]>
```

This means the function will eventually return an array of company objects, or reject with an error.

### Why are we using a Set?

```typescript
const companyNumbers = new Set<string>();
```

A Set is a data structure that stores unique values.

**Interactive Set demonstration**

[Input placeholder: Enter company number] (Current value unavailable.)

[Add]

Unique company numbers:

[Reset demonstration]

Using a Set provides average constant-time lookup, commonly described as O(1), making duplicate detection efficient.

Our complete validation loop has an expected time complexity of O(n), assuming bounded record lengths and average constant-time Set operations.

---

## 2.7 Connect the data service to React

Now we need to make sure our data is successfully reaching the frontend.

**File location\:** `src/App.tsx`

Delete the existing code and replace it with\:

```tsx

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
```

### Understanding React concepts

| Concept | Purpose |
|--------|--------|
| `useState` | Stores data that can change |
| `useEffect` | Runs the data loading operation |
| `setCompanies` | Updates the company array |
| `setLoading` | Controls the loading state |
| `setError` | Stores error messages |
| `map()` | Converts company objects into UI elements |
| `slice(0, 5)` | Selects the first five companies |
| `key` | Gives React a unique identity for each card |
| `cancelled` | Prevents stale asynchronous results from updating state |

### Understanding application states

A professional application should never assume that data will always load successfully.

**Loading**

Waiting for CSV data

**Success**

Display companies

**Error**

Explain failure and retry

We have implemented all three states.

---

## 2.8 Add temporary styling

We are not building the final UI yet. This styling is only for verifying our data pipeline.

**File location\:** `src/index.css`

Replace the existing code.

```css

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f5f7fb;
  color: #172033;
}

button {
  font: inherit;
  cursor: pointer;
}

button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

**File location\:** `src/App.css`

```css

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
}

h1 {
  color: #173e70;
}

.company-list {
  display: grid;
  gap: 16px;
}

.company-card {
  background-color: white;
  border: 1px solid #dce2eb;
  border-radius: 12px;
  padding: 20px;
  overflow-wrap: anywhere;
}

.company-card h3 {
  margin-top: 0;
  color: #173e70;
}

.company-card p {
  font-size: 14px;
  line-height: 1.6;
  margin: 6px 0;
}

@media (max-width: 600px) {
  .container {
    padding: 16px;
  }

  .company-card {
    padding: 16px;
  }
}
```

## 2.9 Verify your folder structure

The highlighted files are the ones we worked on during this stage.

---

## 2.10 Run the application

Save all files using `Ctrl + K`, followed by `S` in VS Code.

Open your terminal\:

```bash
npm run dev
```

Visit\:

[localhost](http://localhost:5173/?utm_source=chatgpt.com)

### Expected output

Your browser should display something similar to this\:

# FileSure

Intelligent Company Search

## Total Companies: 600

Displaying the first 5 company records.

### Chandika Textiles Private Limited

Company Number: U63241UP2023PTC100000

State: Uttar Pradesh

Status: Strike Off

Incorporated: 2023-07-22

Paid-up Capital: ₹1,42,00,000

### Bluepeak Infra India Limited

Company Number: U26441RJ1988PLC100137

State: Rajasthan

Status: Active

Incorporated: 1988-03-18

Paid-up Capital: ₹15,00,000

3 more company cards below

### Check the browser console

Press `F12` and select the **Console** tab.

You should see\:

```text
Total companies: 600
```

You should also see a table containing the first five company records.

React Strict Mode may cause the development console to print the result twice. This does not necessarily mean your dataset contains duplicates.

### Verify the production build

Stop the development server using `Ctrl + C`, then run\:

```bash
npm run build
```

This checks whether the TypeScript code compiles and whether Vite can create a production build.

---

## 2.11 Testing and quality assurance

As a developer, your responsibility is not finished just because the application runs.

Perform the following manual tests. If you modify the CSV for testing, make a backup first and restore it after each test.

| Test | Expected result |
|--------|--------|
| Original CSV | 600 companies loaded |
| Empty old name | Previous name hidden |
| Missing CSV file | Error message and retry button |
| Duplicate company number | Validation error |
| Duplicate company name | Accepted |
| Negative capital | Validation error |
| Invalid status | Validation error |
| Invalid date | Validation error |
| Empty CSV | Error message |
| Missing column | Validation error |

We will implement automated tests with Vitest during the testing stage.

## 2.12 Common errors and solutions

| Error | Solution |
|--------|--------|
| Cannot find module `papaparse` | Run `npm install papaparse` |
| Missing Papa Parse type declarations | Run `npm install -D @types/papaparse` |
| Unable to load dataset | Verify `public/data/companies.csv` |
| Cannot find module `../types/company` | Check file name and folder location |
| CSV parsing failed | Check that the original CSV has not been corrupted |
| Blank browser screen | Open the browser console and inspect the error |

---

## 2.13 Git version control

Once everything works, save this development milestone.

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "feat: implement CSV ingestion and company data validation"
```

The prefix `feat:` follows a popular commit message convention called Conventional Commits.

It indicates that we have introduced a new feature.

---

## 2.14 Senior developer knowledge assessment

Before moving forward, try answering these questions.

**Step 2 knowledge test**

6 questions

[Check answers]

## Senior developer review

We have designed our data layer to be independent of the user interface and future search algorithm.

The decisions I made during this stage are\:

- Reject the entire dataset if an invalid record is detected, rather than silently skipping companies.
- Convert missing previous names into `null`\.
- Keep incorporation dates as ISO-formatted strings.
- Display only five companies temporarily to verify data ingestion.
- Keep the expected count of 600 as a test expectation rather than hardcoding it into the loader.

I have verified the original CSV's structure, record count, missing fields and unique company numbers. However, I have not executed this React implementation on your computer, so the successful build and runtime output still need to be verified.

## Step 2 completion checklist

**Data engineering progress**

/10

[Continue to Step 3]

**Next stage: Basic Search Engine.** We will implement exact matching, partial matching, case-insensitive searching, previous-name searching and company-number searching from scratch before introducing Fuse.js for advanced typo tolerance.

## Prompt:
12/27/2026, 10:17:35 PM

Step 2 completed successfully. Teach me Step 3: Basic company search engine using exact matching, partial matching, previous names and company numbers.

## Response:
12/27/2026, 10:18:52 PM · gpt-6-2

> **Inspected companies CSV records**
>
> 
>
> **Inspecting companies CSV records**
>
>
> **Worked**
>
> 
>
> Worked for 24s

# Step 3 - Building the Basic Company Search Engine

(Step 2 completed)

Stage 3 of 10

Now we are going to build the core functionality of FileSure - the search engine.

In Step 2, we successfully established the data ingestion pipeline, TypeScript data models, CSV validation and error handling.

In this stage, we will transform those 600 company records into a searchable company directory.

We are deliberately not using Fuse.js yet. I want you to understand how a search engine works internally before using an advanced search library.

## 3.1 Learning objectives

By completing this stage, you will understand\:

- Exact matching and partial matching.
- Case-insensitive searching.
- String normalization.
- Search relevance scoring and ranking.
- JavaScript array operations.
- Controlled inputs in React.
- Memoization using `useMemo`\.
- Separation of business logic and UI logic.

## 3.2 Search requirements

| User input | Expected behaviour |
|--------|--------|
| Complete company name | Exact name match |
| Partial company name | All relevant companies |
| Lowercase company name | Case-insensitive results |
| Previous company name | Find the current company |
| Complete company number | Exact number match |
| Partial company number | Matching company numbers |
| Empty input | Display the company directory |
| Spaces only | Treat as empty input |
| Unrelated text | Helpful no-results message |
| More than 150 characters | Friendly validation message |

Spelling mistake correction will be implemented in Step 4.

## 3.3 How our search engine will work

This is a simplified version of the retrieval and ranking process used by larger search systems.

---

## 3.4 Create the search data model

**File location\:** `src/types/search.ts`

Create a new file inside the `types` folder.

```typescript

import type { Company } from "./company";

export type MatchType =
  | "exact"
  | "prefix"
  | "partial"
  | "browse";

export type MatchField =
  | "name"
  | "old_name"
  | "company_number";

export interface SearchResult {
  company: Company;
  score: number;
  matchType: MatchType;
  matchedField: MatchField | null;
}
```

### Why do we need a separate search model?

Our existing `Company` interface represents company information. However, a search result requires additional information.

| Property | Purpose |
|--------|--------|
| `company` | Original company information |
| `score` | How relevant the company is |
| `matchType` | How the query matched |
| `matchedField` | Which company field matched |

For example, when someone searches using a company's previous name, we should be able to explain why the current company appears in the results.

This is also known as **search explainability**\.

---

## 3.5 Create the normalization utility

**File location\:** `src/utils/normalize.ts`

```typescript

export function normalizeText(
  value: string | null | undefined
): string {

  return (value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}
```

### Understand every line

| Function | Purpose |
|--------|--------|
| `value ?? ""` | Safely handles missing values |
| `normalize("NFKC")` | Normalizes compatible Unicode characters |
| `toLowerCase()` | Makes searching case-insensitive |
| `trim()` | Removes leading and trailing spaces |
| `replace(/\s+/g, " ")` | Replaces consecutive whitespace with one space |

### Interactive normalization demonstration

Enter any company name

[Input value unavailable]

Original input

toLowerCase()

trim()

replace consecutive whitespace

Final normalized output

### Important developer principle

We normalize values for comparison, but we never overwrite the original company names.

The user should see\:

`Chandika Textiles Private Limited`

Not\:

`chandika textiles private limited`

This separates **display data** from **search data**\.

---

## 3.6 Understand the matching algorithms

We will implement three matching techniques.

### A. Exact matching

```typescript
value === query
```

The entire normalized value must equal the query.

```typescript
const name = "chandika textiles private limited";

const query = "chandika textiles private limited";

console.log(name === query);
```

Output\:

```text
true
```

### B. Prefix matching

```typescript
value.startsWith(query)
```

Checks whether a company name begins with the query.

```typescript
const name = "chandika textiles private limited";

console.log(name.startsWith("chandika"));
```

Output\:

```text
true
```

### C. Partial matching

```typescript
value.includes(query)
```

Checks whether the query exists anywhere inside the value.

```typescript
const name = "chandika textiles private limited";

console.log(name.includes("textiles"));
```

Output\:

```text
true
```

### Visual comparison

**Exact matching**

Query: Chandika Textiles Private Limited

Chandika Textiles Private Limited

Entire name matches.

---

**Prefix matching**

Query: Chandika

Chandika Textiles Private Limited

Beginning of the name matches.

---

**Partial matching**

Query: Textiles

Chandika Textiles Private Limited

A substring inside the name matches.

## 3.7 Design the relevance scoring system

Imagine searching for `Bluepeak Infra`\.

There could be several companies containing those words. We need to determine which result should appear first.

We will assign scores based on the quality of the match.

| Matching technique | Score |
|--------|--------|
| Exact company number | 100 |
| Exact current name | 95 |
| Exact previous name | 90 |
| Current name prefix | 80 |
| Previous name prefix | 75 |
| Company number prefix | 70 |
| Current name partial | 60 |
| Previous name partial | 55 |
| Company number partial | 50 |
| No match | 0 |

**Search relevance hierarchy**

These are manually assigned relevance weights, not probabilities or machine-learning confidence scores.

We can adjust them later based on search quality testing.

---

## 3.8 Build the search engine

This is the most important file in this stage.

**File location\:** `src/services/searchService.ts`

```typescript

import type { Company } from "../types/company";

import type {
  SearchResult,
  MatchField,
  MatchType,
} from "../types/search";

import { normalizeText } from "../utils/normalize";

export const MAX_QUERY_LENGTH = 150;

const FIELD_WEIGHTS = {
  name: {
    exact: 95,
    prefix: 80,
    partial: 60,
  },

  old_name: {
    exact: 90,
    prefix: 75,
    partial: 55,
  },

  company_number: {
    exact: 100,
    prefix: 70,
    partial: 50,
  },
};

function matchCompany(
  company: Company,
  query: string
): SearchResult | null {

  const fields: MatchField[] = [
    "name",
    "old_name",
    "company_number",
  ];

  let bestMatch: SearchResult | null = null;

  for (const field of fields) {

    const value = normalizeText(company[field]);

    if (!value) {
      continue;
    }

    let matchType: Exclude<MatchType, "browse">;

    if (value === query) {

      matchType = "exact";

    } else if (value.startsWith(query)) {

      matchType = "prefix";

    } else if (value.includes(query)) {

      matchType = "partial";

    } else {

      continue;
    }

    const score = FIELD_WEIGHTS[field][matchType];

    if (!bestMatch || score > bestMatch.score) {

      bestMatch = {
        company,
        score,
        matchType,
        matchedField: field,
      };
    }
  }

  return bestMatch;
}

export function searchCompanies(
  companies: Company[],
  rawQuery: string
): SearchResult[] {

  const query = normalizeText(rawQuery);

  if (query.length > MAX_QUERY_LENGTH) {
    return [];
  }

  if (!query) {

    return companies.map(company => ({
      company,
      score: 0,
      matchType: "browse",
      matchedField: null,
    }));
  }

  const results: SearchResult[] = [];

  for (const company of companies) {

    const result = matchCompany(company, query);

    if (result) {
      results.push(result);
    }
  }

  return results.sort((a, b) => {

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    const nameComparison =
      a.company.name.localeCompare(b.company.name);

    if (nameComparison !== 0) {
      return nameComparison;
    }

    return a.company.company_number.localeCompare(
      b.company.company_number
    );
  });
}
```

## 3.9 Understand the search engine code

### Part 1 - Iterating through company fields

```typescript
const fields: MatchField[] = [
  "name",
  "old_name",
  "company_number",
];
```

Instead of writing three separate search functions, we use one loop to compare all three searchable fields.

```typescript
for (const field of fields) {
  const value = normalizeText(company[field]);
}
```

The expression `company[field]` dynamically accesses an object property.

For example\:

```typescript
company["name"]
company["old_name"]
company["company_number"]
```

### Part 2 - Skipping missing values

```typescript
if (!value) {
  continue;
}
```

Our dataset contains companies without previous names.

The `continue` statement skips that field and moves to the next one.

### Part 3 - Matching priority

```typescript
if (value === query) {
  matchType = "exact";
} else if (value.startsWith(query)) {
  matchType = "prefix";
} else if (value.includes(query)) {
  matchType = "partial";
}
```

The order is important.

Every exact match is also a prefix and partial match. Therefore, we must check the strongest match first.

### Part 4 - Understanding `Exclude`

```typescript
let matchType: Exclude<MatchType, "browse">;
```

`Exclude` is a built-in TypeScript utility type.

It removes a particular value from an existing union type.

In this case, the variable can contain\:

```typescript
"exact" | "prefix" | "partial"
```

Browsing is handled separately when the query is empty.

### Part 5 - Keeping the strongest match

```typescript
if (!bestMatch || score > bestMatch.score)
```

A company could match the current name and previous name simultaneously.

We keep only the strongest match, preventing the same company from appearing multiple times.

### Part 6 - Sorting results

```typescript
return b.score - a.score;
```

This sorts results in descending order.

**Sorting demonstration**

When scores are equal, we sort alphabetically by company name. If the names are identical, we sort by company number.

This gives us a predictable and deterministic result order.

---

## 3.10 Dry run using your actual dataset

I reopened your CSV and verified the following company record.

| Field | Value |
|--------|--------|
| Current name | Quillon Agro India Private Limited |
| Previous name | Everline Foods Pvt Ltd |
| Company number | U91543WB1991PTC100411 |
| State | West Bengal |
| Status | Active |

Suppose the user searches for\:

```text
Everline Foods
```

Normalized query

**everline foods**

---

**Current name**

quillon agro india private limited

No match

---

**Previous name**

everline foods pvt ltd

Prefix · 75

---

**Company number**

u91543wb1991ptc100411

No match

---

Final search result

**Quillon Agro India Private Limited**

Matched field: old\_name

Match type: prefix

Relevance score: 75

Even though the current company name does not contain the search query, the search engine successfully finds the company through its previous name.

---

## 3.11 Create a reusable search hook

**File location\:** `src/hooks/useCompanySearch.ts`

```typescript

import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import {
  searchCompanies,
  MAX_QUERY_LENGTH,
} from "../services/searchService";

import { normalizeText } from "../utils/normalize";

export function useCompanySearch(companies: Company[]) {

  const [query, setQuery] = useState("");

  const normalizedQuery = normalizeText(query);

  const isQueryTooLong =
    normalizedQuery.length > MAX_QUERY_LENGTH;

  const results = useMemo(() => {

    if (isQueryTooLong) {
      return [];
    }

    return searchCompanies(companies, normalizedQuery);

  }, [companies, normalizedQuery, isQueryTooLong]);

  function clearSearch() {
    setQuery("");
  }

  return {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    normalizedQuery,
  };
}
```

### What is a custom hook?

A custom hook is a reusable function containing React state or other React hooks.

Instead of putting all the search logic inside `App.tsx`, we separate it into its own file.

### What is `useMemo`?

`useMemo` remembers the result of a calculation between renders when its dependencies remain unchanged.

```svg
<svg viewBox="0 0 340 205" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="95" y="5" width="150" height="32" rx="7" fill="#64748b" fill-opacity=".1" stroke="#64748b" /><text x="170" y="25" font-size="12" text-anchor="middle" fill="currentColor">Component renders</text><path d="M170 37 V51" stroke="currentColor" opacity=".5" /><path d="M170 51 L265 90 L170 129 L75 90 Z" fill="#d97706" fill-opacity=".08" stroke="#d97706" /><text x="170" y="87" font-size="11" text-anchor="middle" fill="currentColor">Dependencies</text><text x="170" y="101" font-size="11" text-anchor="middle" fill="currentColor">changed?</text><path d="M75 90 H40 V155 M265 90 H300 V155" fill="none" stroke="currentColor" opacity=".5" /><text x="45" y="80" font-size="10" fill="currentColor">Yes</text><text x="282" y="80" font-size="10" fill="currentColor">No</text><rect x="5" y="155" width="155" height="43" rx="7" fill="#2563eb" fill-opacity=".08" stroke="#2563eb" /><text x="82" y="173" font-size="11" text-anchor="middle" fill="currentColor">Recalculate search</text><text x="82" y="187" font-size="10" text-anchor="middle" fill="currentColor">Return new results</text><rect x="180" y="155" width="155" height="43" rx="7" fill="#16a34a" fill-opacity=".08" stroke="#16a34a" /><text x="257" y="173" font-size="11" text-anchor="middle" fill="currentColor">Reuse cached results</text><text x="257" y="187" font-size="10" text-anchor="middle" fill="currentColor">Avoid recalculation</text></svg>
```

Without `useMemo`, the search function could run again whenever the component renders, even when the search query has not changed.

For 600 records, this optimization is not essential, but it introduces you to an important React performance technique.

---

## 3.12 Create the SearchBar component

**File location\:** `src/components/SearchBar.tsx`

```tsx

import { Search, X } from "lucide-react";

import { MAX_QUERY_LENGTH } from "../services/searchService";

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isQueryTooLong: boolean;
}

export default function SearchBar({
  query,
  onChange,
  onClear,
  isQueryTooLong,
}: SearchBarProps) {

  return (

    <div className="search-section">

      <label htmlFor="company-search">
        Search companies
      </label>

      <div className="search-input-wrapper">

        <Search size={21} aria-hidden="true" />

        <input
          id="company-search"
          type="search"
          value={query}
          onChange={event => onChange(event.target.value)}
          placeholder="Company name or registration number"
          autoComplete="off"
          aria-invalid={isQueryTooLong}
          aria-describedby="search-help"
        />

        {query.length > 0 && (

          <button
            type="button"
            className="clear-button"
            onClick={onClear}
            aria-label="Clear search"
          >
            <X size={20} aria-hidden="true" />
          </button>

        )}

      </div>

      <p id="search-help" className="search-help">

        {isQueryTooLong
          ? `Please use ${MAX_QUERY_LENGTH} characters or fewer.`
          : "Search by current name, previous name or company number."}

      </p>

    </div>
  );
}
```

### What is a controlled input?

```typescript
value={query}
onChange={event => onChange(event.target.value)}
```

React controls the value of the input using state.

Every time the user types a character, the state changes, the search runs and the results update.

1. User types a character.
2. `onChange` receives the input.
3. `setQuery` updates React state.
4. The search hook calculates new results.
5. React updates the displayed companies.

We do not need a separate search button because our search results update as the user types.

---

## 3.13 Create the CompanyCard component

**File location\:** `src/components/CompanyCard.tsx`

```tsx

import type { SearchResult } from "../types/search";

interface CompanyCardProps {
  result: SearchResult;
}

export default function CompanyCard({
  result,
}: CompanyCardProps) {

  const { company, matchedField } = result;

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

        <p>
          Formerly: {company.old_name}
        </p>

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
          {company.paid_up_capital_inr.toLocaleString(
            "en-IN",
            {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }
          )}
        </p>

      </div>

      {matchedField === "old_name" && (

        <p className="match-information">
          Matched previous company name
        </p>

      )}

      {matchedField === "company_number" && (

        <p className="match-information">
          Matched company number
        </p>

      )}

    </article>
  );
}
```

This component addresses one of your original requirements: showing enough information to distinguish similar companies.

We display the company number, state, status, incorporation date, previous name and paid-up capital.

We deliberately do not display the internal relevance score to customers. A score such as 75 would not necessarily be meaningful to them.

---

## 3.14 Create the empty-state component

**File location\:** `src/components/EmptyState.tsx`

```tsx

import { SearchX, AlertCircle } from "lucide-react";

interface EmptyStateProps {
  query: string;
  isQueryTooLong: boolean;
  onClear: () => void;
}

export default function EmptyState({
  query,
  isQueryTooLong,
  onClear,
}: EmptyStateProps) {

  if (isQueryTooLong) {

    return (

      <section className="empty-state">

        <AlertCircle size={42} aria-hidden="true" />

        <h2>Your search is too long</h2>

        <p>
          Try entering a shorter company name
          or registration number.
        </p>

        <button onClick={onClear}>
          Clear search
        </button>

      </section>
    );
  }

  return (

    <section className="empty-state">

      <SearchX size={42} aria-hidden="true" />

      <h2>No matching companies</h2>

      <p>
        We couldn't find any companies matching
        "{query}".
      </p>

      <p>
        Check the spelling, use a shorter company
        name or try its registration number.
      </p>

      <button onClick={onClear}>
        Browse all companies
      </button>

    </section>
  );
}
```

### Why is this important?

A poorly designed search engine might simply display\:

```text
0 results
```

That leaves the user confused about what to do next.

Our empty state provides an explanation, practical suggestions and an action to recover.

This directly satisfies your fourth original project requirement.

---

## 3.15 Update the main application

**File location\:** `src/App.tsx`

Replace the existing code with the following. We are retaining the CSV loading and error-handling logic from Step 2.

```tsx

import { useEffect, useState } from "react";

import type { Company } from "./types/company";

import { loadCompanies } from "./services/companyService";

import { useCompanySearch } from "./hooks/useCompanySearch";

import SearchBar from "./components/SearchBar";
import CompanyCard from "./components/CompanyCard";
import EmptyState from "./components/EmptyState";

import "./App.css";

const PAGE_SIZE = 20;

function App() {

  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    normalizedQuery,
  } = useCompanySearch(companies);

  useEffect(() => {

    let cancelled = false;

    async function initializeData() {

      setLoading(true);
      setError("");

      try {

        const data = await loadCompanies();

        if (!cancelled) {
          setCompanies(data);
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

  function handleQueryChange(value: string) {

    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleClearSearch() {

    clearSearch();
    setVisibleCount(PAGE_SIZE);
  }

  if (loading) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="status">
          Loading company data...
        </p>

      </main>
    );
  }

  if (error) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="alert">
          Unable to load company data.
        </p>

        <p>{error}</p>

        <button onClick={() => setAttempt(a => a + 1)}>
          Try again
        </button>

      </main>
    );
  }

  return (

    <main className="container">

      <header className="page-header">

        <h1>FileSure</h1>

        <p>Intelligent Company Search</p>

      </header>

      <section className="search-panel">

        <h2>Find a company</h2>

        <SearchBar
          query={query}
          onChange={handleQueryChange}
          onClear={handleClearSearch}
          isQueryTooLong={isQueryTooLong}
        />

      </section>

      <section
        className="results-section"
        aria-label="Company search results"
      >

        <div className="results-header" role="status">

          {isQueryTooLong ? (

            <p>Search input too long</p>

          ) : (

            <p>
              <strong>{results.length}</strong>{" "}
              {results.length === 1
                ? "company"
                : "companies"}{" "}
              {normalizedQuery ? "found" : "available"}
            </p>

          )}

        </div>

        {results.length === 0 ? (

          <EmptyState
            query={query}
            isQueryTooLong={isQueryTooLong}
            onClear={handleClearSearch}
          />

        ) : (

          <>

            <div className="company-list">

              {results.slice(0, visibleCount).map(result => (

                <CompanyCard
                  key={result.company.company_number}
                  result={result}
                />

              ))}

            </div>

            <div className="pagination">

              <p>
                Showing {Math.min(visibleCount, results.length)}
                {" "}of {results.length} companies
              </p>

              {visibleCount < results.length && (

                <button
                  onClick={() =>
                    setVisibleCount(count => count + PAGE_SIZE)
                  }
                >
                  Load more companies
                </button>

              )}

            </div>

          </>

        )}

      </section>

    </main>
  );
}

export default App;
```

### Why are we displaying only 20 companies initially?

Rendering all 600 company cards simultaneously would create an unnecessarily long page.

We use a simple incremental loading technique.

```typescript
const PAGE_SIZE = 20;
```

```typescript
results.slice(0, visibleCount)
```

**Incremental loading demonstration**

Total records

# 600

Rendered records

Showing  of 600 companies

[Load more companies][Reset]

All 600 companies remain available to the search engine. Only the number of rendered cards is limited.

---

## 3.16 Update the CSS

**File location\:** `src/App.css`

Replace the previous CSS with\:

```css

.container {
  max-width: 1050px;
  margin: 0 auto;
  padding: 32px 24px;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  color: #173e70;
  font-size: 32px;
  margin: 0 0 8px;
}

.page-header p {
  color: #64748b;
  margin: 0;
}

.search-panel {
  background: white;
  border: 1px solid #dce2eb;
  border-radius: 14px;
  padding: 24px;
}

.search-panel h2 {
  margin-top: 0;
  color: #172033;
}

.search-section label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #94a3b8;
  border-radius: 10px;
  padding: 6px 14px;
  color: #64748b;
  background: white;
}

.search-input-wrapper:focus-within {
  border-color: #2563eb;
  outline: 3px solid #dbeafe;
}

.search-input-wrapper input {
  width: 100%;
  min-width: 0;
  padding: 12px 0;
  font-size: 16px;
  color: #172033;
  border: none;
  outline: none;
  background: transparent;
}

.search-input-wrapper input::-webkit-search-cancel-button {
  display: none;
}

.clear-button {
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #64748b;
  min-width: 40px;
  min-height: 40px;
  border-radius: 6px;
}

.clear-button:hover {
  background: #f1f5f9;
}

.search-help {
  font-size: 13px;
  line-height: 1.6;
  color: #64748b;
  margin-bottom: 0;
}

.results-header {
  padding: 16px 0;
  color: #475569;
}

.company-list {
  display: grid;
  gap: 16px;
}

.company-card {
  background: white;
  border: 1px solid #dce2eb;
  border-radius: 12px;
  padding: 20px;
  overflow-wrap: anywhere;
}

.company-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
}

.company-header h3 {
  color: #173e70;
  font-size: 18px;
  margin: 0;
}

.company-number {
  font-family: monospace;
  font-size: 13px;
  color: #64748b;
}

.company-details {
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;
}

.company-card p {
  font-size: 14px;
  line-height: 1.6;
  margin: 8px 0;
}

.status {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 6px;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-inactive {
  background: #f1f5f9;
  color: #475569;
}

.match-information {
  color: #1d4ed8;
  font-weight: 500;
}

.empty-state {
  background: white;
  border: 1px solid #dce2eb;
  border-radius: 14px;
  text-align: center;
  padding: 48px 24px;
  overflow-wrap: anywhere;
}

.empty-state svg {
  color: #64748b;
}

.empty-state h2 {
  color: #172033;
}

.empty-state p {
  color: #64748b;
  line-height: 1.7;
}

.empty-state button,
.pagination button {
  background: #173e70;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
}

.empty-state button:hover,
.pagination button:hover {
  background: #24518a;
}

.pagination {
  text-align: center;
  padding: 24px 0;
  color: #64748b;
  font-size: 14px;
}

@media (max-width: 600px) {

  .container {
    padding: 20px 16px;
  }

  .search-panel {
    padding: 16px;
  }

  .company-card {
    padding: 16px;
  }

  .company-header {
    flex-direction: column;
  }

  .company-details {
    flex-direction: column;
  }

  .empty-state {
    padding: 32px 16px;
  }
}
```

Keep `src/index.css` unchanged from Step 2.

This is still an intermediate UI. We will improve typography, visual hierarchy, accessibility and the overall design during our dedicated UI development stages.

---

## 3.17 Interactive preview of Step 3

Below is a working demonstration of our basic matching algorithm using five records from your dataset. You can test current names, previous names, company numbers, empty inputs and long inputs.

# FileSure

Step 3 demo

---

# Find a company

Search by current name, previous name or company number.

[Input placeholder: Search companies\.\.\.] (Current value unavailable.)

Try these example searches

---

Demonstration with five records. Your local application will search all 600 companies. Typo tolerance is not enabled yet.

## 3.18 Verify the updated folder structure

We have created seven new files and modified two existing files.

---

## 3.19 Run and test the application

Open your terminal\:

```bash
npm run dev
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com)\.

You should now see a search bar, the total number of companies and the first 20 company cards.

### Manual testing

Perform the following tests using your actual dataset.

**Search engine test cases**

/ verified

## 3.20 Understand the time complexity

This is particularly important from an interview perspective.

Our search engine loops through all 600 companies and compares three fields for each company.

$$
600 \times 3 = 1800
$$

That is at most 1,800 field evaluations per search, with multiple string operations potentially occurring within each evaluation.

| Operation | Complexity |
|--------|--------|
| Iterating through companies | O(n) |
| Evaluating three fields per company | O(n), assuming bounded string lengths |
| Sorting matching results | O(k log k), under typical comparison sorting |
| Storing matching results | O(k) auxiliary result storage |

Where\:

- $n$ is the total number of companies.
- $k$ is the number of matching companies.

The overall expected complexity under these assumptions is\:

$$
O(n+k\log k)
$$

For our dataset of 600 companies, this approach is reasonable. We do not currently need Elasticsearch, a database search index or a complex backend.

## 3.21 Interview preparation

**Question: How did you implement the search engine?**

I implemented a client-side search engine using TypeScript. It normalizes user input and company information, performs exact, prefix and partial matching across current names, previous names and company numbers, assigns relevance scores and sorts the results accordingly.

**Question: How do you prevent duplicate search results?**

Each company is evaluated once across all searchable fields. The algorithm retains only the strongest matching field, ensuring that a company appears only once in the result set.

**Question: How do you handle identical company names?**

Company numbers are used as unique identifiers. Additional information such as state, incorporation date and company status helps users distinguish companies with identical names.

**Question: Why did you separate the search engine from the React component?**

Separating business logic from presentation logic improves maintainability, reusability and testability. The search engine can be tested independently without rendering the user interface.

**Question: Can your search engine handle spelling mistakes?**

Not yet. The current implementation handles exact, prefix and substring matching. In the next stage, I will introduce fuzzy searching to handle spelling mistakes and approximate matches.

---

## 3.22 Senior developer knowledge assessment

**Step 3 knowledge test**

8 questions

[Check answers]

## 3.23 Verify production build and commit

Stop the development server and execute\:

```bash
npm run build
```

Check code quality\:

```bash
npm run lint
```

Once both commands succeed, commit your changes.

```bash
git add .
```

```bash
git commit -m "feat: implement ranked company search and search interface"
```

---

## Senior developer review

**What we have implemented so far\:**

| Feature | Status |
|--------|--------|
| CSV ingestion | Completed in Step 2 |
| Data validation | Completed in Step 2 |
| Exact matching | Implemented |
| Prefix matching | Implemented |
| Partial matching | Implemented |
| Previous-name searching | Implemented |
| Company-number searching | Implemented |
| Relevance ranking | Implemented |
| Empty-input handling | Implemented |
| No-results handling | Implemented |
| Long-input handling | Implemented |
| Incremental loading | Implemented |
| Typo tolerance | Pending |
| Abbreviation matching | Pending |
| State and status filters | Pending |
| Final UI and accessibility review | Pending |

### Design decisions and current limitations

I selected the relevance weights, a 20-company initial display limit, alphabetical tie-breaking and live searching without explicit instructions from you. These are adjustable design decisions.

The current algorithm cannot recognize misspellings, reordered words or abbreviations such as `Pvt Ltd` versus `Private Limited`\. It also normalizes company fields during each search rather than precomputing a search index. We will improve these areas in Step 4.

I verified the CSV record count and inspected actual records for the search examples. However, I have not compiled or executed the new React implementation in your local environment. Your build, lint and manual test results are required before we consider this stage complete.

## Step 3 completion checklist

**Step 3 implementation progress**

/

[Continue to Step 4]

## Coming next - Step 4: Advanced Fuzzy Search

This is where FileSure becomes an intelligent search application rather than a conventional company directory.

We will learn how to handle searches such as\:

| Incorrect or abbreviated input | Intended matching name |
|--------|--------|
| Chandka Textils | Chandika Textiles Private Limited |
| Bluepek Infra | Bluepeak Infra India Limited |
| Kaveria Tradng | Kaveriya Trading India Private Limited |
| Chandika Textiles Pvt Ltd | Chandika Textiles Private Limited |
| Everlne Foods | Quillon Agro India Private Limited (previous name) |

We will study edit distance, the Levenshtein distance algorithm, Fuse.js, fuzzy search thresholds, weighted search fields, precomputed search indexes and hybrid relevance ranking.

**Complete Step 3 before proceeding.** Our advanced search engine will build on the foundation we created today, not replace it entirely.

## Prompt:
12/27/2026, 10:41:57 PM

while checking code quality that is while "npm run lint" &#x20;

I have got this error -  69:7  error  There is no \`cause\` attached to the symptom error being thrown  preserve-caught-error\
✖ 1 problem (1 error, 0 warnings)

\----

When i tested the build which we have built so far we are lacking in three things&#x20;

1. When empty search i'm not getting the expected output&#x20;
2. xyz123random when i type random things in search box I'm not getting the actual output like :Helpful no-results message"&#x20;
3. if i type something long in the search box i'm not getting the expected message "Search input is too long"
4. If i type chandka I did not get the expected output like "typo matching is not supported yet" and  we have to include that feature because that would be an important feature in this web app

## Response:
12/27/2026, 10:41:58 PM · gpt-6-2

# Step 3 - Error Correction and Code Review

Good testing. This is exactly why we perform quality assurance before proceeding to the next development stage.

You have identified one ESLint error and four search behaviour concerns. We will address them individually without unnecessarily changing the working functionality.

## 1\. Fix the ESLint error

**Error\:**

```text
69:7 error There is no `cause` attached to the
symptom error being thrown preserve-caught-error

✖ 1 problem (1 error, 0 warnings)
```

### Root cause

Based on the code we wrote in Step 2, this is most likely coming from `companyService.ts`\.

When we catch an error and throw a new error, ESLint expects us to preserve the original error so that we can trace the root cause during debugging.

### Solution

Open\:

```text
src/services/companyService.ts
```

Find this existing code\:

```typescript
} catch (error) {

  const message =
    error instanceof Error ? error.message : "Invalid data";

  throw new Error(`CSV record ${index + 1}: ${message}`);
}
```

Replace it with\:

```typescript
} catch (error) {

  const message =
    error instanceof Error ? error.message : "Invalid data";

  throw new Error(
    `CSV record ${index + 1}: ${message}`,
    { cause: error }
  );
}
```

### What changed?

We added\:

```typescript
{ cause: error }
```

This preserves the original error while providing a more meaningful error message.

Now run\:

```bash
npm run lint
```

**Expected result\:** No errors or warnings.

---

## 2\. Correct the search behaviour

Before changing the code, we need to clearly distinguish between the expected behaviour and the actual text that should appear on the website.

| Input | Expected website behaviour |
|--------|--------|
| Empty search | Display 600 companies available, with the first 20 cards |
| Random text | Display "No matching companies" and recovery suggestions |
| Long input | Display "Your search is too long" |
| Misspelled name | Display relevant approximate company matches |

The phrase "Helpful no-results message" in our previous test was a description of the expected behaviour, not the literal text to display. Similarly, "Typo matching is not supported yet" was a development limitation, not a message intended for customers.

However, we can improve the implementation and make these states clearer.

## 3\. Fix empty search and long-input handling

There is a weakness in our existing implementation: we check the query length after normalization. This means a very long input containing repeated spaces could become shorter and bypass validation.

We should check the raw input length instead.

### File 1: `src/services/searchService.ts`

Inside the `searchCompanies()` function, find\:

```typescript
const query = normalizeText(rawQuery);

if (query.length > MAX_QUERY_LENGTH) {
  return [];
}
```

Replace it with\:

```typescript
if (rawQuery.length > MAX_QUERY_LENGTH) {
  return [];
}

const query = normalizeText(rawQuery);
```

Keep the remaining code unchanged.

### File 2: `src/hooks/useCompanySearch.ts`

Replace the entire file with\:

```typescript

import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import {
  searchCompanies,
  MAX_QUERY_LENGTH,
} from "../services/searchService";

import { normalizeText } from "../utils/normalize";

export function useCompanySearch(companies: Company[]) {

  const [query, setQuery] = useState("");

  const normalizedQuery = normalizeText(query);

  const isQueryTooLong =
    query.length > MAX_QUERY_LENGTH;

  const results = useMemo(() => {

    if (isQueryTooLong) {
      return [];
    }

    return searchCompanies(companies, query);

  }, [companies, query, isQueryTooLong]);

  const isEmptyQuery =
    !isQueryTooLong && normalizedQuery.length === 0;

  const hasNoResults =
    !isQueryTooLong &&
    !isEmptyQuery &&
    results.length === 0;

  function clearSearch() {
    setQuery("");
  }

  return {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    normalizedQuery,
    isEmptyQuery,
    hasNoResults,
  };
}
```

### What did we improve?

We explicitly identify the different search states.

| Variable | Purpose |
|--------|--------|
| `isEmptyQuery` | User has not entered a meaningful search |
| `isQueryTooLong` | Input exceeds the permitted length |
| `hasNoResults` | Valid query but no matching company |
| `results` | Companies matching the query |

Explicit states make our code easier to understand, maintain and debug.

---

## 4\. Improve the no-results and long-input messages

**File location\:** `src/components/EmptyState.tsx`

Replace the entire file.

```tsx

import { SearchX, AlertCircle } from "lucide-react";

import { MAX_QUERY_LENGTH } from "../services/searchService";

interface EmptyStateProps {
  query: string;
  isQueryTooLong: boolean;
  onClear: () => void;
}

export default function EmptyState({
  query,
  isQueryTooLong,
  onClear,
}: EmptyStateProps) {

  if (isQueryTooLong) {

    return (
      <section className="empty-state">

        <AlertCircle
          size={42}
          aria-hidden="true"
        />

        <h2>Search input is too long</h2>

        <p>
          Your search contains {query.length} characters.
          The maximum allowed is {MAX_QUERY_LENGTH}.
        </p>

        <p>
          Try entering a shorter company name
          or company number.
        </p>

        <button type="button" onClick={onClear}>
          Clear search
        </button>

      </section>
    );
  }

  return (
    <section className="empty-state">

      <SearchX
        size={42}
        aria-hidden="true"
      />

      <h2>No matching companies</h2>

      <p>
        We couldn't find any companies matching
        "{query.trim()}".
      </p>

      <p>Here are a few things you can try:</p>

      <ul className="search-suggestions">
        <li>Check the spelling of the company name.</li>
        <li>Try using a shorter company name.</li>
        <li>Search using the previous company name.</li>
        <li>Search using the company number.</li>
      </ul>

      <button type="button" onClick={onClear}>
        Browse all companies
      </button>

    </section>
  );
}
```

### Update `src/App.css`

Add the following code at the bottom of your existing CSS file.

```css
.search-suggestions {
  display: table;
  text-align: left;
  margin: 20px auto;
  padding-left: 24px;
  color: #475569;
  line-height: 1.9;
}

.search-input-wrapper:has(input[aria-invalid="true"]) {
  border-color: #dc2626;
}

.search-section:has(input[aria-invalid="true"]) .search-help {
  color: #b91c1c;
}
```

Do not delete your existing CSS.

---

## 5\. Improve the empty-search experience

When the search input is empty, we want users to understand that they are browsing the complete company directory.

Open `src/App.tsx`\.

Find\:

```typescript
const {
  query,
  setQuery,
  results,
  clearSearch,
  isQueryTooLong,
  normalizedQuery,
} = useCompanySearch(companies);
```

Replace it with\:

```typescript
const {
  query,
  setQuery,
  results,
  clearSearch,
  isQueryTooLong,
  isEmptyQuery,
} = useCompanySearch(companies);
```

Next, find the entire `results-header` div and replace it with\:

```tsx

<div className="results-header" role="status">

  {isQueryTooLong ? (

    <p>Search input is too long</p>

  ) : isEmptyQuery ? (

    <div>
      <h2>Browse companies</h2>

      <p>
        <strong>{companies.length}</strong> companies available.
        Search by company name, previous name or company number.
      </p>
    </div>

  ) : (

    <p>
      <strong>{results.length}</strong>{" "}
      {results.length === 1 ? "company" : "companies"} found
    </p>

  )}

</div>
```

The existing `searchCompanies()` function already returns all companies when the normalized query is empty. Therefore, no additional changes to the browsing algorithm should be necessary.

If the company cards still do not appear, we will need to inspect your current `App.tsx` and `searchService.ts`\.

---

## 6\. Expected UI after corrections

- Empty
- Wrong
- Too long
Current selection unavailable.

# FileSure

Intelligent Company Search

## Find a company

Illustrative preview of the corrected search states.

Switch between the three tabs to understand how each state should look.

---

## 7\. Spelling mistake tolerance - Chandka

You are absolutely right that this is an important feature of our application. It is one of the original core requirements.

However, this is not a bug in Step 3. It is a feature that we intentionally scheduled for Step 4.

Our current search engine uses\:

```typescript
value === query
value.startsWith(query)
value.includes(query)
```

None of these methods can automatically correct spelling mistakes.

### Why does Chandka fail?

Original company name

# Chandika

User input

# Chandka

---

Exact matching

Prefix matching

Partial matching

---

Fuzzy matching

Only one character needs to be inserted to transform Chandka into Chandika.

This is where fuzzy searching comes into play.

In Step 4, we will integrate Fuse.js with our existing search engine to build a **hybrid search algorithm**\.

```svg
<svg viewBox="0 0 340 280" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="90" y="5" width="160" height="40" rx="8" stroke="#64748b" fill="#64748b" fill-opacity=".08" /><text x="170" y="22" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Search query</text><text x="170" y="36" font-size="10" text-anchor="middle" fill="currentColor">Chandka</text><path d="M170 45 V65 H83 V82 M170 65 H257 V82" fill="none" stroke="currentColor" opacity=".5" /><rect x="5" y="82" width="156" height="57" rx="8" fill="#2563eb" fill-opacity=".08" stroke="#2563eb" /><text x="83" y="102" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Basic search</text><text x="83" y="118" text-anchor="middle" font-size="10" fill="currentColor">Exact / Prefix / Partial</text><text x="83" y="131" text-anchor="middle" font-size="10" fill="#dc2626">No match</text><rect x="179" y="82" width="156" height="57" rx="8" fill="#7c3aed" fill-opacity=".08" stroke="#7c3aed" /><text x="257" y="102" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Fuse.js</text><text x="257" y="118" text-anchor="middle" font-size="10" fill="currentColor">Approximate matching</text><text x="257" y="131" text-anchor="middle" font-size="10" fill="#16a34a">Possible match</text><path d="M83 139 V160 H170 M257 139 V160 H170 V179" fill="none" stroke="currentColor" opacity=".5" /><rect x="75" y="179" width="190" height="36" rx="8" fill="#d97706" fill-opacity=".08" stroke="#d97706" /><text x="170" y="201" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Merge and rank results</text><path d="M170 215 V233" stroke="currentColor" opacity=".5" /><rect x="25" y="233" width="290" height="40" rx="8" fill="#16a34a" fill-opacity=".08" stroke="#16a34a" /><text x="170" y="250" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">Chandika Textiles Private Limited</text><text x="170" y="264" font-size="10" text-anchor="middle" fill="currentColor">Intended approximate result</text></svg>
```

We will preserve exact-match priority while allowing approximate matches to appear when users make spelling mistakes.

| User searches | Intended result in Step 4 |
|--------|--------|
| Chandka | Chandika |
| Textils | Textiles |
| Bluepek | Bluepeak |
| Everlne Foods | Everline Foods |
| Tradng | Trading |
| Pvt Ltd | Private Limited |
| xyz123random | No irrelevant suggestions |

The last case is equally important. A good fuzzy search engine should tolerate mistakes without returning unrelated companies.

---

## 8\. Retest the application

Run these commands again\:

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run dev
```

You can use the following text to test the long-input condition.

**Long-input test**

characters

[Copy test input]

Paste it into your search box.

## 9\. Error correction checklist

**Quality assurance**

/ passed

[Continue to Step 4]

## Senior developer review

I identified two weaknesses in our previous implementation: the missing error cause and checking input length after normalization. I also improved the search-state messaging.

The 150-character limit remains a design decision that we can adjust later. I have not inspected your current local source files or browser output, so I cannot confirm the exact cause of your empty-search and no-results issues yet.

**Do not mark Step 3 as completed until these tests pass.** If any of the three search states still fail, send me a screenshot of your browser output and the relevant code. We will debug the actual problem before proceeding to fuzzy search.

## Prompt:
12/28/2026, 12:11:40 PM

All Step 3 errors have been corrected successfully. Teach me Step 4: Advanced fuzzy search using Fuse.js, spelling mistake tolerance, abbreviation normalization, search indexing and hybrid relevance ranking.

## Response:
12/28/2026, 12:12:57 PM · gpt-6-2

# Step 4 - Advanced Fuzzy Search Engine

(Step 3 completed)

Stage 4 of 10

Now we are entering one of the most important development stages of FileSure.

Until now, our search engine has expected users to enter correctly spelled company names. However, in a real-world company search platform, we cannot expect every user to know the exact registered name of a company.

Our objective is to make the search engine more intelligent, forgiving and reliable without sacrificing the accuracy of our existing search functionality.

## 4.1 What you will learn

- Fuzzy searching and approximate string matching.
- Levenshtein distance.
- The Fuse.js search library.
- Company name abbreviation normalization.
- Search indexing and performance optimization.
- Weighted search fields and similarity thresholds.
- Hybrid search and relevance ranking.
- False-positive prevention.
- Automated testing using Vitest.

## 4.2 Expected functionality

By the end of Step 4, our application should handle the following searches.

| User input | Intended match | Technique |
|--------|--------|--------|
| Chandka | Chandika | Fuzzy |
| Textils | Textiles | Fuzzy |
| Bluepek Infra | Bluepeak Infra | Fuzzy |
| Kaveria Tradng | Kaveriya Trading | Fuzzy |
| Everlne Foods | Everline Foods | Previous-name fuzzy |
| Chandika Textiles Pvt Ltd | Chandika Textiles Private Limited | Normalization |
| U63241UP2023PTC100000 | Exact company number | Exact |
| xyz123random | No matching companies | False-positive prevention |
| Empty input | All 600 companies | Browse |
| More than 150 characters | Search input is too long | Validation |

We will preserve all the corrections made in Step 3.

---

# Part A - Understand fuzzy searching

## 4.3 What is fuzzy searching?

Fuzzy searching is a technique used to find approximately matching text rather than requiring an exact match.

For example, imagine a user wants to search for Chandika Textiles Private Limited but accidentally enters `Chandka`\.

Our previous algorithm cannot find it because the letter `i` is missing.

Fuzzy searching recognizes that the two words are sufficiently similar.

Correct company name

Misspelled search query

Required correction

**1 insertion**

This is the fundamental idea behind approximate string matching.

## 4.4 Levenshtein distance

Levenshtein distance measures the minimum number of single-character editing operations required to transform one string into another.

There are three permitted operations.

**Insertion**

Chandka → Chandika

Insert the letter i.

**1 edit**

---

**Deletion**

Textiless → Textiles

Remove the additional s.

**1 edit**

---

**Substitution**

Chandeka → Chandika

Replace e with i.

**1 edit**

### Similarity calculation

One simple way of converting edit distance into a similarity percentage is\:

$$
Similarity=\left(1-\frac{d}{\max(|A|,|B|)}\right)\times100
$$

Where $d$ represents the Levenshtein distance and $|A|$, $|B|$ represent the string lengths.

For Chandka and Chandika\:

$$
Similarity=\left(1-\frac{1}{8}\right)\times100
$$

$$
=87.5\%
$$

### Interactive edit-distance calculator

Try entering different company names and spelling mistakes.

Search query

[Input value unavailable]

Original word

[Input value unavailable]

Edit distance

Minimum editing operations

Normalized similarity

# %

Educational Levenshtein calculator, not the actual Fuse.js scoring algorithm.

## 4.5 What is Fuse.js?

Fuse.js is a lightweight JavaScript library for approximate text searching. It uses a modified Bitap algorithm and additional scoring factors rather than simply calculating Levenshtein distance.

It supports fuzzy matching, weighted search fields, configurable thresholds, search indexes and relevance scoring.

Official documentation: [fusejs.io](https://www.fusejs.io/?utm_source=chatgpt.com)

### Fuse.js versus our existing search engine

| Feature | Basic search | Fuse.js |
|--------|--------|--------|
| Exact matching | Yes | Yes |
| Partial matching | Yes | Yes |
| Typo tolerance | No | Yes |
| Weighted fields | Manually implemented | Built-in support |
| Search indexing | No | Yes |
| Approximate relevance | No | Yes |
| Precise business ranking | Full control | Requires configuration |

We will not discard our existing algorithm. Instead, we will combine both approaches.

This is called **hybrid search** in our application's context.

## 4.6 Hybrid search architecture

Our search engine will use deterministic rules for strong matches and fuzzy matching for approximate matches.

This gives us both accuracy and flexibility.

---

# Part B - Implementation

## 4.7 Verify Fuse.js installation

We installed Fuse.js during Step 1. Let's confirm that it is available.

Open your VS Code terminal.

```bash
npm list fuse.js
```

If it is installed, you should see its version number.

If it is missing, run\:

```bash
npm install fuse.js
```

Fuse.js includes TypeScript definitions, so a separate `@types` package is not required.

## 4.8 Update the search data model

**File location\:** `src/types/search.ts`

Replace the entire file.

```typescript

import type { Company } from "./company";

export type MatchType =
  | "exact"
  | "prefix"
  | "partial"
  | "fuzzy"
  | "browse";

export type MatchField =
  | "name"
  | "old_name"
  | "company_number";

export interface SearchResult {
  company: Company;
  score: number;
  matchType: MatchType;
  matchedField: MatchField | null;
  fuzzyScore?: number;
}

export interface IndexedCompany {
  company: Company;
  name: string;
  old_name: string;
  company_number: string;
}
```

### What did we add?

| Property | Purpose |
|--------|--------|
| `"fuzzy"` | Represents approximate matches |
| `fuzzyScore?` | Stores the original Fuse.js score when applicable |
| `IndexedCompany` | Stores pre-normalized searchable information |
| `company` | Preserves the original company object |

The question mark in `fuzzyScore?` indicates that the property is optional.

An exact match does not require a Fuse.js score.

---

## 4.9 Implement advanced normalization

One important problem in company searching is that users frequently use abbreviations.

For example\:

- Pvt means Private.
- Ltd means Limited.
- Co means Company.
- Corp means Corporation.
- LLP means Limited Liability Partnership.

Our basic search engine currently treats these as different words.

### Update the normalization utility

**File location\:** `src/utils/normalize.ts`

Replace the entire file.

```typescript

export function normalizeText(
  value: string | null | undefined
): string {

  return (value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

const ABBREVIATIONS: Record<string, string> = {
  pvt: "private",
  ltd: "limited",
  co: "company",
  corp: "corporation",
  llp: "limited liability partnership",
};

export function normalizeCompanyName(
  value: string | null | undefined
): string {

  return normalizeText(value)

    .replace(/&/g, " and ")

    .replace(/[^\p{L}\p{N}\s]/gu, " ")

    .replace(
      /\b(pvt|ltd|co|corp|llp)\b/g,
      abbreviation => ABBREVIATIONS[abbreviation]
    )

    .replace(/\s+/g, " ")

    .trim();
}

export function normalizeCompanyNumber(
  value: string | null | undefined
): string {

  return normalizeText(value)
    .replace(/[\s-]+/g, "");
}
```

### Understanding the regular expressions

```typescript
/\b(pvt|ltd|co|corp|llp)\b/g
```

| Symbol | Meaning |
|--------|--------|
| `\b` | Word boundary |
| `( )` | Groups alternatives |
| `\\|` | OR operator |
| `g` | Replace all matching occurrences |

Word boundaries are important because we only want to replace complete abbreviations.

For example, `co` should become `company`, but the letters `co` inside `corporate` should not be replaced.

### Interactive abbreviation normalizer

Original company name or search query

[Input value unavailable]

Advanced normalization

Normalized output

Notice how `ABC Pvt. Ltd.` and `ABC Private Limited` produce the same normalized value.

This is not fuzzy matching. It is deterministic normalization.

It is better to normalize known abbreviations than to rely on approximate matching to understand them.

---

## 4.10 Create the search index

In Step 3, we normalized every company's information every time the user typed a character.

For 600 companies, that means repeatedly processing up to 1,800 searchable fields.

Instead, we will normalize the company records once after the dataset loads and reuse them.

**File location\:** `src/services/searchIndex.ts`

Create a new file.

```typescript

import Fuse from "fuse.js";

import type { Company } from "../types/company";
import type { IndexedCompany } from "../types/search";

import {
  normalizeCompanyName,
  normalizeCompanyNumber,
} from "../utils/normalize";

export const FUZZY_THRESHOLD = 0.3;

export interface CompanySearchIndex {
  records: IndexedCompany[];
  fuse: Fuse<IndexedCompany>;
}

export function createCompanySearchIndex(
  companies: Company[]
): CompanySearchIndex {

  const records: IndexedCompany[] = companies.map(
    company => ({

      company,

      name: normalizeCompanyName(company.name),

      old_name: normalizeCompanyName(company.old_name),

      company_number: normalizeCompanyNumber(
        company.company_number
      ),
    })
  );

  const fuse = new Fuse<IndexedCompany>(records, {

    keys: [
      {
        name: "name",
        weight: 0.7,
      },
      {
        name: "old_name",
        weight: 0.3,
      },
    ],

    includeScore: true,

    includeMatches: true,

    threshold: FUZZY_THRESHOLD,

    ignoreLocation: true,

    minMatchCharLength: 3,

    shouldSort: true,

  });

  return {
    records,
    fuse,
  };
}
```

### Understand search indexing

A search index is a prepared representation of data that helps the search engine perform repeated searches more efficiently.

**Before indexing**

User types C

Normalize 600 records

Search

---

User types Ch

Normalize 600 records again

**After indexing**

Dataset loads

Normalize 600 records once

Reusable index

---

Search C, Ch, Cha...

Reuse prepared records.

Fuse.js automatically constructs its internal index when we create a new Fuse instance.

This avoids repeatedly preparing the entire dataset, although Fuse.js still evaluates indexed records during searching. It is not the same as a database B-tree or inverted index.

### Why are we not fuzzy searching company numbers?

Company numbers are unique legal identifiers.

A misspelled company name can reasonably produce suggestions. However, automatically matching an incorrect registration number could lead users to the wrong legal entity.

Therefore, our design is\:

| Search field | Exact | Partial | Fuzzy |
|--------|--------|--------|--------|
| Current name | Yes | Yes | Yes |
| Previous name | Yes | Yes | Yes |
| Company number | Yes | Yes | No |

This is an important reliability decision for FileSure.

---

## 4.11 Understand Fuse.js configuration

### Weighted fields

```typescript
keys: [
  { name: "name", weight: 0.7 },
  { name: "old_name", weight: 0.3 },
]
```

We give the current company name greater importance than the previous company name when Fuse.js calculates relevance.

These weights influence scoring; they are not literal match probabilities.

### Threshold

```typescript
threshold: 0.3
```

The threshold controls how permissive the approximate matching algorithm is.

A value closer to zero requires stronger similarity, while a larger value permits more differences.

**Fuzzy threshold**

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 1
>
> **Step:** 0.05
>
> **Scale labels:** 0 - Strict · 0.3 - 0\.3 · 0.6 - 0\.6 · 1 - Loose

Illustrative threshold demonstration using hypothetical scores. Actual Fuse.js matching and final scores depend on its algorithm, field weights and configuration.

[Reset to project threshold]

We will start with a threshold of `0.3` and adjust it only after testing actual search results.

### Other configuration options

| Option | Purpose |
|--------|--------|
| `includeScore` | Returns the Fuse.js relevance score |
| `includeMatches` | Identifies matched fields and character ranges |
| `ignoreLocation` | Allows matches throughout the company name |
| `minMatchCharLength` | Requires a minimum matched-character range length |
| `shouldSort` | Sorts Fuse.js results by relevance |

---

## 4.12 Design the hybrid ranking system

There is one important difference between our basic search engine and Fuse.js.

Our existing relevance system considers higher scores better.

Fuse.js considers lower scores better.

**Basic search**

# 100

Best possible score

Higher is better

**Fuse.js**

# 0.0

Best possible score

Lower is better

We cannot directly combine these scores.

Instead, we will convert fuzzy scores into our own ranking scale.

$$
HybridScore=40(1-FuseScore)
$$

For example, if Fuse.js returns a score of 0.2\:

$$
40(1-0.2)=32
$$

The maximum possible fuzzy score in our hybrid system is 40.

This ensures that even the strongest fuzzy match cannot outrank a direct partial match, whose minimum score is 50.

**Final ranking hierarchy**

These are business ranking scores, not statistical confidence percentages.

---

## 4.13 Upgrade the search engine

This is the most important implementation in Step 4.

**File location\:** `src/services/searchService.ts`

Replace the entire existing file.

```typescript

import type {
  IndexedCompany,
  MatchField,
  MatchType,
  SearchResult,
} from "../types/search";

import type {
  CompanySearchIndex,
} from "./searchIndex";

import {
  normalizeText,
  normalizeCompanyName,
  normalizeCompanyNumber,
} from "../utils/normalize";

export const MAX_QUERY_LENGTH = 150;

const MIN_FUZZY_QUERY_LENGTH = 4;

const MAX_FUZZY_RESULTS = 30;

const FIELD_WEIGHTS = {
  name: {
    exact: 95,
    prefix: 80,
    partial: 60,
  },

  old_name: {
    exact: 90,
    prefix: 75,
    partial: 55,
  },

  company_number: {
    exact: 100,
    prefix: 70,
    partial: 50,
  },
};

type DirectMatchType = Exclude<
  MatchType,
  "browse" | "fuzzy"
>;

function matchCompany(
  record: IndexedCompany,
  nameQuery: string,
  numberQuery: string
): SearchResult | null {

  const fields: MatchField[] = [
    "name",
    "old_name",
    "company_number",
  ];

  let bestMatch: SearchResult | null = null;

  for (const field of fields) {

    const value = record[field];

    const query =
      field === "company_number"
        ? numberQuery
        : nameQuery;

    if (!value || !query) {
      continue;
    }

    let matchType: DirectMatchType;

    if (value === query) {

      matchType = "exact";

    } else if (value.startsWith(query)) {

      matchType = "prefix";

    } else if (value.includes(query)) {

      matchType = "partial";

    } else {

      continue;
    }

    const score = FIELD_WEIGHTS[field][matchType];

    if (!bestMatch || score > bestMatch.score) {

      bestMatch = {
        company: record.company,
        score,
        matchType,
        matchedField: field,
      };
    }
  }

  return bestMatch;
}

function shouldRunFuzzySearch(
  query: string
): boolean {

  if (query.length < MIN_FUZZY_QUERY_LENGTH) {
    return false;
  }

  // Avoid approximate matching for queries
  // containing numbers or registration identifiers.

  if (/\p{N}/u.test(query)) {
    return false;
  }

  // Require at least one letter.

  return /\p{L}/u.test(query);
}

export function searchCompanies(
  index: CompanySearchIndex,
  rawQuery: string
): SearchResult[] {

  // Step 1: Validate raw input length.

  if (rawQuery.length > MAX_QUERY_LENGTH) {
    return [];
  }

  const normalizedQuery = normalizeText(rawQuery);

  // Step 2: Handle empty searches.

  if (!normalizedQuery) {

    return index.records.map(record => ({
      company: record.company,
      score: 0,
      matchType: "browse",
      matchedField: null,
    }));
  }

  // Step 3: Prepare field-specific queries.

  const nameQuery =
    normalizeCompanyName(normalizedQuery);

  const numberQuery =
    normalizeCompanyNumber(normalizedQuery);

  // Step 4: Store unique matching companies.

  const resultMap = new Map<string, SearchResult>();

  // Step 5: Perform direct searching.

  for (const record of index.records) {

    const result = matchCompany(
      record,
      nameQuery,
      numberQuery
    );

    if (result) {

      resultMap.set(
        result.company.company_number,
        result
      );
    }
  }

  // Step 6: Perform approximate searching.

  if (shouldRunFuzzySearch(nameQuery)) {

    const fuzzyResults = index.fuse.search(
      nameQuery
    );

    let addedFuzzyResults = 0;

    for (const fuzzyResult of fuzzyResults) {

      const company = fuzzyResult.item.company;

      const companyNumber =
        company.company_number;

      // Never replace a stronger direct match.

      if (resultMap.has(companyNumber)) {
        continue;
      }

      const fuzzyScore = fuzzyResult.score ?? 1;

      const score = Math.max(
        0,
        40 * (1 - fuzzyScore)
      );

      const matchedField: MatchField =
        fuzzyResult.matches?.some(
          match => match.key === "name"
        )
          ? "name"
          : "old_name";

      resultMap.set(companyNumber, {
        company,
        score,
        matchType: "fuzzy",
        matchedField,
        fuzzyScore,
      });

      addedFuzzyResults++;

      if (
        addedFuzzyResults >= MAX_FUZZY_RESULTS
      ) {
        break;
      }
    }
  }

  // Step 7: Convert the Map into an array.

  const results = Array.from(resultMap.values());

  // Step 8: Rank all matching companies.

  return results.sort((a, b) => {

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    const nameComparison =
      a.company.name.localeCompare(b.company.name);

    if (nameComparison !== 0) {
      return nameComparison;
    }

    return a.company.company_number.localeCompare(
      b.company.company_number
    );
  });
}
```

## 4.14 Understand the new search algorithm

### Why are we using a Map?

In Step 2, we used a Set to detect duplicate company numbers.

Now we need a data structure that stores both a unique identifier and its associated search result.

```typescript
const resultMap = new Map<string, SearchResult>();
```

A Map stores key-value pairs.

Key

**Company number**

Value

**Search result**

---

If the same company appears in both basic and fuzzy search results, we retain its direct match.

### Why do we skip fuzzy searching for very short queries?

```typescript
const MIN_FUZZY_QUERY_LENGTH = 4;
```

Searching approximately for a single letter could produce hundreds of irrelevant matches.

Direct searching still works for short inputs, but fuzzy searching begins only when the normalized query contains at least four characters.

### Why do we check for numbers?

```typescript
if (/\p{N}/u.test(query)) {
  return false;
}
```

This prevents approximate searching for inputs such as\:

`xyz123random`

`U63241UP2023PTC100000`

`123456789`

Exact and partial searching remain enabled for these inputs.

This is a conservative safeguard against false-positive registration-number matches. It also means that company names containing digits will not receive typo-tolerant matching for queries containing those digits in this version.

### Why limit fuzzy results?

```typescript
const MAX_FUZZY_RESULTS = 30;
```

We allow up to 30 additional approximate matches.

Direct matches are not restricted by this limit.

This prevents weak approximate results from overwhelming the company directory.

---

## 4.15 Update the search hook

Our existing hook calls the search function directly with the company array.

Now it must first create and reuse the search index.

**File location\:** `src/hooks/useCompanySearch.ts`

Replace the entire file.

```typescript

import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import {
  searchCompanies,
  MAX_QUERY_LENGTH,
} from "../services/searchService";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import { normalizeText } from "../utils/normalize";

export function useCompanySearch(
  companies: Company[]
) {

  const [query, setQuery] = useState("");

  const normalizedQuery = normalizeText(query);

  const isQueryTooLong =
    query.length > MAX_QUERY_LENGTH;

  // Build the search index only when
  // the company dataset changes.

  const searchIndex = useMemo(() => {

    return createCompanySearchIndex(companies);

  }, [companies]);

  // Recalculate results when the query
  // or search index changes.

  const results = useMemo(() => {

    if (isQueryTooLong) {
      return [];
    }

    return searchCompanies(searchIndex, query);

  }, [searchIndex, query, isQueryTooLong]);

  const isEmptyQuery =
    !isQueryTooLong &&
    normalizedQuery.length === 0;

  const hasNoResults =
    !isQueryTooLong &&
    !isEmptyQuery &&
    results.length === 0;

  const directMatchCount = results.filter(
    result =>
      result.matchType !== "fuzzy" &&
      result.matchType !== "browse"
  ).length;

  const fuzzyMatchCount = results.filter(
    result => result.matchType === "fuzzy"
  ).length;

  const hasOnlyFuzzyMatches =
    fuzzyMatchCount > 0 &&
    directMatchCount === 0;

  function clearSearch() {
    setQuery("");
  }

  return {
    query,
    setQuery,
    results,
    clearSearch,
    isQueryTooLong,
    normalizedQuery,
    isEmptyQuery,
    hasNoResults,
    directMatchCount,
    fuzzyMatchCount,
    hasOnlyFuzzyMatches,
  };
}
```

### Why are we using two `useMemo` calls?

The two calculations have different dependencies.

| Calculation | Dependency | When it recalculates |
|--------|--------|--------|
| Search index | `companies` | When company data changes |
| Search results | `searchIndex`, `query`, `isQueryTooLong` | When search input or index changes |

Typing a new character should not require rebuilding the search index.

This is an important performance optimization.

React may discard memoized values or perform additional calculations during development, so `useMemo` is a performance optimization rather than a guarantee of exactly-once execution.

---

# Part C - Improve the search experience

## 4.16 Update the CompanyCard component

Users should understand when a company is displayed because of a spelling mistake or an approximate match.

We must not present an approximate match as a verified exact match.

**File location\:** `src/components/CompanyCard.tsx`

Replace the entire file.

```tsx

import type { SearchResult } from "../types/search";

interface CompanyCardProps {
  result: SearchResult;
}

export default function CompanyCard({
  result,
}: CompanyCardProps) {

  const {
    company,
    matchedField,
    matchType,
  } = result;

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

        <p>
          Formerly: {company.old_name}
        </p>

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
          {company.paid_up_capital_inr.toLocaleString(
            "en-IN",
            {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }
          )}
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
```

We now distinguish approximate matches from direct matches.

We are not displaying an artificial confidence percentage because a Fuse.js score does not represent the probability that a company is the correct legal entity.

---

## 4.17 Create the search suggestion component

When the user searches for `Chandka`, we want to display a helpful message such as\:

**No exact or partial matches found. Showing similar company names instead.**

We can also provide a suggested search that the user can select.

**File location\:** `src/components/SearchSuggestion.tsx`

Create a new file.

```tsx

import { Info } from "lucide-react";

interface SearchSuggestionProps {
  suggestion: string;
  onSelect: (value: string) => void;
}

export default function SearchSuggestion({
  suggestion,
  onSelect,
}: SearchSuggestionProps) {

  return (

    <aside
      className="search-suggestion"
      aria-label="Search suggestion"
    >

      <Info
        size={22}
        aria-hidden="true"
      />

      <div>

        <strong>
          Showing similar companies
        </strong>

        <p>
          No exact or partial matches were found.
          These results may match your intended search.
        </p>

        <p>
          Did you mean{" "}

          <button
            type="button"
            className="suggestion-button"
            onClick={() => onSelect(suggestion)}
          >
            {suggestion}
          </button>

          ?

        </p>

      </div>

    </aside>
  );
}
```

The suggested name comes from the highest-ranked approximate result.

It is a suggestion, not an automatic correction. The user remains in control.

---

## 4.18 Update App.tsx

We will integrate the suggestion component without replacing the entire application or undoing the corrections from Step 3.

**File location\:** `src/App.tsx`

### Change 1 - Add the import

At the top of the file, add\:

```tsx
import SearchSuggestion from "./components/SearchSuggestion";
```

### Change 2 - Update the search hook destructuring

Find the existing `useCompanySearch` destructuring and replace it with\:

```tsx
const {
  query,
  setQuery,
  results,
  clearSearch,
  isQueryTooLong,
  isEmptyQuery,
  hasOnlyFuzzyMatches,
  fuzzyMatchCount,
} = useCompanySearch(companies);
```

### Change 3 - Prepare the suggested company name

Add the following code after the search hook destructuring\:

```tsx
const topResult = results[0];

const suggestedName =
  topResult?.matchedField === "old_name"
    ? topResult.company.old_name ??
      topResult.company.name
    : topResult?.company.name ?? "";
```

If the approximate match comes from a previous company name, we suggest that previous name rather than an unrelated current name.

### Change 4 - Display the suggestion

Find the end of your `results-header` div.

Immediately after that div, but before the conditional rendering of `EmptyState` or company cards, add\:

```tsx
{hasOnlyFuzzyMatches && suggestedName && (

  <SearchSuggestion
    suggestion={suggestedName}
    onSelect={handleQueryChange}
  />

)}

{!hasOnlyFuzzyMatches && fuzzyMatchCount > 0 && (

  <p className="similar-results-note">
    Includes {fuzzyMatchCount} similar company{" "}
    {fuzzyMatchCount === 1 ? "match" : "matches"}.
  </p>

)}
```

Your application structure should now look like this\:

```tsx
<section
  className="results-section"
  aria-label="Company search results"
>

  {/* Existing results header */}

  {/* New search suggestion */}

  {/* New similar-results message */}

  {/* Existing EmptyState or company cards */}

  {/* Existing Load more button */}

</section>
```

The existing loading, error, browsing, no-results and long-input functionality must remain unchanged.

---

## 4.19 Update the search bar help text

**File location\:** `src/components/SearchBar.tsx`

Find\:

```tsx
: "Search by current name, previous name or company number."
```

Replace it with\:

```tsx
: "Search by current name, previous name or company number. Minor spelling mistakes are supported."
```

Keep the long-input validation message unchanged.

---

## 4.20 Update the CSS

**File location\:** `src/App.css`

Add the following CSS at the bottom of your existing file.

```css

.search-suggestion {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px;
  margin-bottom: 20px;
  background: #f0f6ff;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  color: #1e3a8a;
}

.search-suggestion > svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.search-suggestion p {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.suggestion-button {
  border: none;
  background: transparent;
  color: #1d4ed8;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 2px;
  text-align: left;
  overflow-wrap: anywhere;
}

.suggestion-button:hover {
  color: #173e70;
}

.fuzzy-match-label {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  margin-top: 8px;
  background: #f1f5f9;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
}

.similar-results-note {
  color: #64748b;
  font-size: 14px;
  margin: 0 0 16px;
}

@media (max-width: 600px) {

  .search-suggestion {
    padding: 14px;
    gap: 10px;
  }

  .search-suggestion p {
    font-size: 13px;
  }
}
```

Do not delete the existing CSS.

---

## 4.21 Expected user interface

The following is an illustrative preview of how the updated FileSure search experience should behave.

# FileSure

Intelligent Company Search

Step 4

---

# Find the right company

[Input placeholder: Search by company name or number] (Current value unavailable.)

Search by current name, previous name or company number. Minor spelling mistakes are supported.

---

Interactive prototype using five sample records and edit-distance matching to illustrate the intended UI. The local implementation uses Fuse.js and all 600 companies.

---

# Part D - Automated testing

## 4.22 Why automated testing is important

During Step 3, you discovered several problems through manual testing.

This time, we will introduce automated tests immediately instead of waiting until the final testing stage.

Automated tests allow us to verify that future changes do not break previously working functionality.

We already installed Vitest during Step 1.

Check its installation\:

```bash
npm list vitest
```

If it is missing\:

```bash
npm install -D vitest
```

## 4.23 Create the search engine test file

**File location\:** `src/tests/searchService.test.ts`

Create the file and paste the following code.

```typescript

import { describe, it, expect } from "vitest";

import type { Company } from "../types/company";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import {
  searchCompanies,
} from "../services/searchService";

import {
  normalizeCompanyName,
} from "../utils/normalize";

const companies: Company[] = [

  {
    company_number: "U63241UP2023PTC100000",
    name: "Chandika Textiles Private Limited",
    old_name: null,
    state: "Uttar Pradesh",
    incorporated: "2023-07-22",
    status: "Strike Off",
    paid_up_capital_inr: 14200000,
  },

  {
    company_number: "U26441RJ1988PLC100137",
    name: "Bluepeak Infra India Limited",
    old_name: null,
    state: "Rajasthan",
    incorporated: "1988-03-18",
    status: "Active",
    paid_up_capital_inr: 1500000,
  },

  {
    company_number: "U91543WB1991PTC100411",
    name: "Quillon Agro India Private Limited",
    old_name: "Everline Foods Pvt Ltd",
    state: "West Bengal",
    incorporated: "1991-10-04",
    status: "Active",
    paid_up_capital_inr: 47400000,
  },

];

const index = createCompanySearchIndex(companies);

describe("Company name normalization", () => {

  it("expands company abbreviations", () => {

    expect(
      normalizeCompanyName("ABC Pvt. Ltd.")
    ).toBe("abc private limited");

  });

  it("normalizes uppercase and spaces", () => {

    expect(
      normalizeCompanyName("  ABC   PVT LTD  ")
    ).toBe("abc private limited");

  });

  it("handles missing previous names", () => {

    expect(
      normalizeCompanyName(null)
    ).toBe("");

  });

});

describe("Hybrid company search", () => {

  it("returns all companies for empty input", () => {

    expect(
      searchCompanies(index, "")
    ).toHaveLength(3);

  });

  it("returns all companies for spaces", () => {

    expect(
      searchCompanies(index, "   ")
    ).toHaveLength(3);

  });

  it("finds an exact company name", () => {

    const results = searchCompanies(
      index,
      "Chandika Textiles Private Limited"
    );

    expect(results[0].company.company_number)
      .toBe(companies[0].company_number);

    expect(results[0].matchType)
      .toBe("exact");

  });

  it("supports case-insensitive search", () => {

    const results = searchCompanies(
      index,
      "CHANDIKA"
    );

    expect(results[0].company.name)
      .toBe(companies[0].name);

  });

  it("supports partial name matching", () => {

    const results = searchCompanies(
      index,
      "Textiles"
    );

    expect(results[0].matchType)
      .toBe("partial");

  });

  it("supports previous-name search", () => {

    const results = searchCompanies(
      index,
      "Everline Foods"
    );

    expect(results[0].company.name)
      .toBe(companies[2].name);

    expect(results[0].matchedField)
      .toBe("old_name");

  });

  it("supports exact company numbers", () => {

    const results = searchCompanies(
      index,
      companies[0].company_number
    );

    expect(results[0].score).toBe(100);

    expect(results[0].matchedField)
      .toBe("company_number");

  });

  it("supports abbreviated company names", () => {

    const results = searchCompanies(
      index,
      "Chandika Textiles Pvt Ltd"
    );

    expect(results[0].matchType)
      .toBe("exact");

    expect(results[0].company.name)
      .toBe(companies[0].name);

  });

  it("supports spelling mistakes", () => {

    const results = searchCompanies(
      index,
      "Chandka"
    );

    expect(
      results.some(result =>
        result.company.company_number ===
          companies[0].company_number &&
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("supports previous-name spelling mistakes", () => {

    const results = searchCompanies(
      index,
      "Everlne Foods"
    );

    expect(
      results.some(result =>
        result.company.company_number ===
          companies[2].company_number &&
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("rejects unrelated alphanumeric input", () => {

    expect(
      searchCompanies(index, "xyz123random")
    ).toHaveLength(0);

  });

  it("rejects unrelated alphabetic input", () => {

    expect(
      searchCompanies(index, "zzzzzzzz")
    ).toHaveLength(0);

  });

  it("rejects excessively long input", () => {

    expect(
      searchCompanies(index, "a".repeat(151))
    ).toHaveLength(0);

  });

  it("rejects long whitespace input", () => {

    expect(
      searchCompanies(index, " ".repeat(151))
    ).toHaveLength(0);

  });

  it("does not return duplicate company numbers", () => {

    const results = searchCompanies(
      index,
      "Private Limited"
    );

    const numbers = results.map(
      result => result.company.company_number
    );

    expect(new Set(numbers).size)
      .toBe(numbers.length);

  });

  it("keeps direct matches above fuzzy matches", () => {

    const rankingIndex = createCompanySearchIndex([
      companies[0],
      {
        ...companies[0],
        company_number: "TEST002",
        name: "Chandka Industries Limited",
      },
    ]);

    const results = searchCompanies(
      rankingIndex,
      "Chandka"
    );

    expect(results[0].company.company_number)
      .toBe("TEST002");

    expect(results[0].matchType)
      .toBe("prefix");

    expect(
      results.some(result =>
        result.matchType === "fuzzy"
      )
    ).toBe(true);

  });

  it("does not fuzzy match incorrect company numbers", () => {

    expect(
      searchCompanies(
        index,
        "U63241UP2023PTC100009"
      )
    ).toHaveLength(0);

  });

  it("does not match punctuation-only input", () => {

    expect(
      searchCompanies(index, "!!!")
    ).toHaveLength(0);

  });

});
```

## 4.24 Understand the testing syntax

```typescript
describe("Hybrid company search", () => {
  // Related test cases
});
```

`describe()` groups related test cases.

```typescript
it("supports spelling mistakes", () => {
  // Test logic
});
```

`it()` defines an individual test.

```typescript
expect(results[0].matchType).toBe("exact");
```

`expect()` checks whether the actual result satisfies the expected condition.

If the result is different, Vitest reports a failed test.

This is known as an **assertion**\.

## 4.25 Add test commands to package.json

Open `package.json`\.

Find the existing `"scripts"` section and update it to include the test commands.

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

Do not replace the entire `package.json`\. Only update the scripts section, preserving any other scripts you already have.

Now execute\:

```bash
npm run test
```

### Expected terminal output

Expected terminal output

\$ npm run test

✓ src/tests/searchService.test.ts (21 tests)

---

Test Files  1 passed (1)

Tests       21 passed (21)

This is the intended output, not an actual test execution result.

If any test fails, do not delete the test or increase the fuzzy threshold blindly. We should investigate why the result differs.

---

# Part E - Project verification

## 4.26 Updated folder structure

We have introduced three new files and modified nine existing files.

## 4.27 Run all quality checks

Execute the following commands individually.

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run test
```

```bash
npm run dev
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com)\.

## 4.28 Manual testing against all 600 companies

The automated tests use three controlled company records. We must also test the complete dataset because fuzzy searching can produce additional unexpected matches when more companies are present.

**Step 4 manual testing**

/ passed

### Long-input test

**Test input**

characters

[Copy test input]

## 4.29 Performance and optimization

Let's compare our previous implementation with the updated search engine.

For 600 companies and three searchable fields\:

$$
600\times3=1800
$$

Suppose a user types ten characters, producing ten search operations.

Estimated company-field normalization operations

Step 3

# 18,000

Repeated normalization

Step 4

# 1,800

Initial index preparation

Without pre-normalization

With pre-normalization

Approximately 90% fewer repeated company-field normalization operations in this simplified scenario.

This does not mean our entire search engine is 90% faster. Fuzzy searching introduces additional computation, and actual performance must be measured.

For our current dataset size, a client-side search engine remains a reasonable architecture.

If FileSure eventually needs to search millions of company records, we would consider server-side search technologies such as Elasticsearch, OpenSearch or PostgreSQL with trigram indexes.

---

# Part F - Interview preparation

## 4.30 Important interview questions

### Q1. What is fuzzy searching?

Fuzzy searching is an approximate text-matching technique that retrieves relevant results even when the user's query contains minor spelling mistakes or character differences.

### Q2. What is Levenshtein distance?

Levenshtein distance calculates the minimum number of insertions, deletions and substitutions required to transform one string into another.

### Q3. Which algorithm does Fuse.js use?

Fuse.js uses a modified Bitap algorithm along with additional scoring factors to perform approximate string matching.

### Q4. Why did you implement hybrid search?

I combined deterministic exact, prefix and partial matching with fuzzy searching to support spelling mistakes while preserving accurate results. Direct matches receive higher relevance scores than approximate matches.

### Q5. How do you handle company abbreviations?

I created a normalization layer that expands common abbreviations such as Pvt, Ltd and LLP into standardized forms before indexing and searching company information.

### Q6. How do you prevent duplicate results?

I use a JavaScript Map with the unique company number as its key. This ensures that each company appears only once, even when both direct and fuzzy search identify it.

### Q7. Why did you use search indexing?

I pre-normalized the company data and created a reusable Fuse.js index. This avoids repeatedly preparing the entire dataset whenever the user changes the search query.

### Q8. Why don't you fuzzy search company numbers?

Company numbers are unique legal identifiers. Approximate matching could incorrectly associate a user with a different legal entity, so I restrict company-number searching to exact and partial matching.

### Q9. How do you handle false positives?

I use a conservative fuzzy threshold, a minimum query length, restrictions on numeric queries, weighted search fields and a limit on approximate results. I also distinguish fuzzy matches from direct matches in the UI.

### Q10. How did you test your search engine?

I created automated unit tests using Vitest to verify normalization, exact matching, previous-name searching, spelling mistake tolerance, ranking, duplicate prevention and invalid-input handling. I also perform manual testing against the complete dataset.

---

## 4.31 Knowledge assessment

**Advanced search knowledge test**

10 questions

[Check answers]

## 4.32 Commit the development milestone

Once your build, lint, automated tests and manual tests succeed, execute\:

```bash
git add .
```

```bash
git commit -m "feat: implement indexed hybrid fuzzy company search"
```

---

# Senior developer review

## Current FileSure development status

| Feature | Status |
|--------|--------|
| Project initialization | Completed |
| CSV processing | Completed |
| Data validation | Completed |
| Basic search engine | Completed |
| Exact and partial matching | Completed |
| Previous-name searching | Completed |
| Company-number searching | Completed |
| Fuzzy searching | Implementation provided |
| Abbreviation normalization | Implementation provided |
| Search indexing | Implementation provided |
| Hybrid relevance ranking | Implementation provided |
| Search suggestions | Implementation provided |
| Automated search tests | 21 tests provided |
| State and status filters | Pending |
| Sorting options | Pending |
| Final UI/UX | Pending |
| Deployment | Pending |

### Design decisions and limitations

I selected the following initial configuration without explicit guidance from you.

| Configuration | Selected value |
|--------|--------|
| Fuse.js threshold | 0.30 |
| Current-name weight | 0.70 |
| Previous-name weight | 0.30 |
| Minimum fuzzy query length | 4 |
| Maximum additional fuzzy results | 30 |
| Maximum hybrid fuzzy score | 40 |
| Maximum search input length | 150 |

These settings require real-world testing and tuning. They are not guaranteed to be optimal.

Other current limitations include disabled fuzzy matching for numeric queries, a limited abbreviation dictionary and the possibility of irrelevant approximate matches. The matched-field indicator also prefers the current name when Fuse.js reports matches in both names; it is not a precise field-level relevance explanation.

I have provided the implementation and automated tests, but I have not executed them against your installed Fuse.js version or your complete local dataset. Therefore, Step 4 should be considered complete only after your verification succeeds.

## Step 4 completion checklist

**Implementation progress**

/

# %

[Continue to Step 5]

## Coming next - Step 5: Advanced Filtering and Sorting

## Upcoming FileSure interface

[Input default value: Chandika]

State

All states

Company status

Active

Sort by

Most relevant

Active

Reset filters

Design preview of the next development stage.

In Step 5, we will implement state and status filtering, alphabetical sorting, incorporation-date sorting, paid-up capital sorting, dynamic result counts and combined search-and-filter functionality.

For now, focus particularly on testing `Chandka`, `Everlne Foods`, `xyz123random` and the long-input condition. These will help us verify that the new fuzzy search engine solves the problems you identified without breaking the functionality we already built.

## Prompt:
12/28/2026, 1:19:01 PM

Step 4 completed successfully. Teach me Step 5: Advanced company filtering by state and status, sorting, dynamic filter counts, combined search and filtering, and reset functionality.

## Response:
12/28/2026, 1:19:02 PM · gpt-6-2

# Step 5 - Advanced Filtering and Sorting

(Step 4 completed)

Stage 5 of 10

We have reached the halfway point of FileSure's development.

Our application now supports CSV processing, data validation, exact searching, partial searching, previous-name searching, spelling mistake tolerance, abbreviation normalization, search indexing and hybrid relevance ranking.

However, imagine a user searches for `Textiles` and receives dozens of companies. They might only be interested in active companies registered in Tamil Nadu.

Instead of manually examining every result, the user should be able to narrow down the results using filters.

That is what we are going to build today.

## 5.1 Learning objectives

- Filtering arrays using multiple conditions.
- Faceted search and dynamic filter counts.
- Combining fuzzy search with filters.
- Advanced sorting algorithms and comparators.
- Derived state in React.
- Immutable array operations.
- Reusable filter components.
- Reset functionality.
- Automated testing of business logic.

## 5.2 Features we are implementing

| Feature | Functionality |
|--------|--------|
| State filter | Select a registration state |
| Status filter | Select a company status |
| Combined filters | Apply state and status simultaneously |
| Dynamic counts | Display matching company counts in filter options |
| Relevance sorting | Preserve hybrid search ranking |
| Alphabetical sorting | A-Z and Z-A |
| Incorporation sorting | Newest and oldest first |
| Capital sorting | Highest and lowest first |
| Active filter indicators | Display and remove selected filters |
| Reset filters | Clear filters and restore default sorting |
| Reset all | Clear search, filters and sorting |
| Filtered empty state | Explain why no companies match |

## 5.3 Interactive preview of what we are building

Try searching, selecting filters, changing the sorting order and resetting the directory.

# FileSure

Intelligent Company Search

Step 5 demo

---

# Find the right company

[Input placeholder: Company name or number] (Current value unavailable.)

Registration state

Current selection unavailable.

Company status

Current selection unavailable.

Sort byCurrent selection unavailable.

[Reset filters] [Reset all]

---

**found**

before filtering

Interactive demonstration using five sample companies and basic text matching. Your actual application will retain the advanced Fuse.js search engine and use all 600 records.

---

# Part A - Understand filtering and sorting

## 5.4 What is faceted search?

Faceted search allows users to narrow down search results using structured attributes.

You have probably used this technique while shopping online, where you can filter products by brand, price, rating or category.

In FileSure, our two facets are registration state and company status.

Our dataset contains the following distribution, based on the earlier CSV inspection.

Total companies

# 600

Registration states

# 10

**Companies by status**

**Companies by registration state**

We will calculate these counts programmatically rather than hardcoding them.

## 5.5 Combined search architecture

The important principle is that searching, filtering, sorting and rendering are separate operations.

Changing the state filter should not require rebuilding our Fuse.js index.

Changing the sorting order should not require performing fuzzy search again.

## 5.6 AND versus OR filtering

Suppose the user selects\:

- State: Tamil Nadu
- Status: Active

Our application should return companies satisfying both conditions.

```svg
<svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="s5intersection"><circle cx="116" cy="90" r="75" /></clipPath></defs><circle cx="116" cy="90" r="75" fill="#2563eb" fill-opacity=".12" stroke="#2563eb" /><circle cx="204" cy="90" r="75" fill="#16a34a" fill-opacity=".12" stroke="#16a34a" /><circle cx="204" cy="90" r="75" clip-path="url(#s5intersection)" fill="#16a34a" fill-opacity=".35" /><text x="83" y="80" font-size="12" text-anchor="middle" fill="currentColor">Tamil Nadu</text><text x="236" y="80" font-size="12" text-anchor="middle" fill="currentColor">Active</text><text x="160" y="92" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">AND</text><text x="160" y="109" font-size="10" text-anchor="middle" fill="currentColor">Results</text><text x="160" y="184" font-size="11" text-anchor="middle" fill="currentColor">Only the intersection is returned</text></svg>
```

In JavaScript, we implement this using the logical AND operator.

```typescript
company.state === "Tamil Nadu" &&
company.status === "Active"
```

Using `||` instead would return every company in Tamil Nadu plus every active company from other states. That would be incorrect for our requirements.

## 5.7 How dynamic filter counts work

This is what separates a basic filtering interface from a professional faceted search system.

Suppose a search returns the following illustrative results\:

| State | Active | Strike Off | Total |
|--------|--------|--------|--------|
| Tamil Nadu | 12 | 3 | 15 |
| Karnataka | 8 | 2 | 10 |
| Kerala | 4 | 1 | 5 |
| Total | 24 | 6 | 30 |

**Dynamic facet count demonstration**

Choose a status

All

Active

Strike Off

---

Available state options

---

**Total matching companies**

When calculating state counts, we apply the selected status but ignore the selected state itself.

When calculating status counts, we apply the selected state but ignore the selected status itself.

This allows users to see how many results they would receive if they switched to another filter option.

This technique is commonly called **disjunctive faceting**, or self-excluding facet counts.

---

# Part B - Implement the filtering engine

## 5.8 Create the filter data model

**File location\:** `src/types/filter.ts`

Create a new file.

```typescript

import type { CompanyStatus } from "./company";

export type SortOption =
  | "relevance"
  | "name-asc"
  | "name-desc"
  | "date-asc"
  | "date-desc"
  | "capital-asc"
  | "capital-desc";

export interface CompanyFilters {
  state: string;
  status: CompanyStatus | "all";
  sortBy: SortOption;
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface FilterFacets {
  states: FilterOption[];
  statuses: FilterOption[];
}

export const DEFAULT_FILTERS: CompanyFilters = {
  state: "all",
  status: "all",
  sortBy: "relevance",
};
```

### Understanding the code

| Property | Purpose |
|--------|--------|
| `SortOption` | Restricts sorting to seven supported options |
| `CompanyFilters` | Stores the selected filters |
| `FilterOption` | Represents a dropdown option and its count |
| `FilterFacets` | Groups state and status options |
| `DEFAULT_FILTERS` | Defines the initial and reset configuration |

We keep the default configuration in one place so that different components do not accidentally use different defaults.

---

## 5.9 Create the filter service

**File location\:** `src/services/filterService.ts`

Create a new file.

```typescript

import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import type {
  CompanyFilters,
  FilterFacets,
  SortOption,
} from "../types/filter";

import {
  VALID_STATUSES,
} from "../utils/validateCompany";

export function getAvailableStates(
  companies: Company[]
): string[] {

  return Array.from(
    new Set(
      companies.map(company => company.state)
    )
  ).sort((a, b) => a.localeCompare(b));
}

export function filterCompanies(
  results: SearchResult[],
  filters: CompanyFilters
): SearchResult[] {

  return results.filter(({ company }) => {

    const matchesState =
      filters.state === "all" ||
      company.state === filters.state;

    const matchesStatus =
      filters.status === "all" ||
      company.status === filters.status;

    return matchesState && matchesStatus;

  });
}

export function calculateFacets(
  results: SearchResult[],
  availableStates: string[],
  filters: CompanyFilters
): FilterFacets {

  const stateCounts = new Map<string, number>();

  const statusCounts = new Map<string, number>();

  let allStatesCount = 0;

  let allStatusesCount = 0;

  for (const { company } of results) {

    // State counts respect the selected status.

    if (
      filters.status === "all" ||
      company.status === filters.status
    ) {

      stateCounts.set(
        company.state,
        (stateCounts.get(company.state) ?? 0) + 1
      );

      allStatesCount++;
    }

    // Status counts respect the selected state.

    if (
      filters.state === "all" ||
      company.state === filters.state
    ) {

      statusCounts.set(
        company.status,
        (statusCounts.get(company.status) ?? 0) + 1
      );

      allStatusesCount++;
    }
  }

  return {

    states: [

      {
        value: "all",
        label: "All states",
        count: allStatesCount,
      },

      ...availableStates.map(state => ({

        value: state,
        label: state,
        count: stateCounts.get(state) ?? 0,

      })),

    ],

    statuses: [

      {
        value: "all",
        label: "All statuses",
        count: allStatusesCount,
      },

      ...VALID_STATUSES.map(status => ({

        value: status,
        label: status,
        count: statusCounts.get(status) ?? 0,

      })),

    ],
  };
}

export function sortCompanies(
  results: SearchResult[],
  sortBy: SortOption
): SearchResult[] {

  const sortedResults = [...results];

  // Preserve the existing hybrid search order.

  if (sortBy === "relevance") {
    return sortedResults;
  }

  return sortedResults.sort((a, b) => {

    let comparison = 0;

    switch (sortBy) {

      case "name-asc":

        comparison = a.company.name.localeCompare(
          b.company.name
        );

        break;

      case "name-desc":

        comparison = b.company.name.localeCompare(
          a.company.name
        );

        break;

      case "date-asc":

        comparison =
          a.company.incorporated.localeCompare(
            b.company.incorporated
          );

        break;

      case "date-desc":

        comparison =
          b.company.incorporated.localeCompare(
            a.company.incorporated
          );

        break;

      case "capital-asc":

        comparison =
          a.company.paid_up_capital_inr -
          b.company.paid_up_capital_inr;

        break;

      case "capital-desc":

        comparison =
          b.company.paid_up_capital_inr -
          a.company.paid_up_capital_inr;

        break;
    }

    if (comparison !== 0) {
      return comparison;
    }

    // Prefer stronger search matches when
    // the selected sorting values are equal.

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    const nameComparison =
      a.company.name.localeCompare(b.company.name);

    if (nameComparison !== 0) {
      return nameComparison;
    }

    return a.company.company_number.localeCompare(
      b.company.company_number
    );

  });
}
```

## 5.10 Understand the filtering service

We have created four independent functions.

### Function 1 - `getAvailableStates()`

```typescript
new Set(
  companies.map(company => company.state)
)
```

Imagine our dataset contains\:

```typescript
[
  "Tamil Nadu",
  "Kerala",
  "Tamil Nadu",
  "Delhi",
  "Kerala"
]
```

Original state values

Set removes duplicates

Array.from() and sort()

This means that if we add companies from a new state to our CSV in the future, that state will automatically appear in the dropdown.

### Function 2 - `filterCompanies()`

```typescript
const matchesState =
  filters.state === "all" ||
  company.state === filters.state;
```

If the selected state is `all`, every state is accepted.

Otherwise, the company must belong to the selected state.

The same logic applies to company status.

### Function 3 - `calculateFacets()`

```typescript
stateCounts.set(
  company.state,
  (stateCounts.get(company.state) ?? 0) + 1
);
```

This is a frequency-counting algorithm using a Map.

For example\:

| Record processed | State | Updated count |
|--------|--------|--------|
| Company 1 | Tamil Nadu | 1 |
| Company 2 | Kerala | 1 |
| Company 3 | Tamil Nadu | 2 |
| Company 4 | Delhi | 1 |
| Company 5 | Tamil Nadu | 3 |

We calculate both state and status counts in a single traversal of the search results.

This is more efficient than scanning the entire result array separately for every dropdown option.

### Function 4 - `sortCompanies()`

JavaScript's `sort()` method modifies the original array.

That can cause problems when working with React state.

Therefore, we create a shallow copy first.

```typescript
const sortedResults = [...results];
```

Original search results

Spread operator creates a new array

Sorted copy

Original search result order remains unchanged.

This principle is known as **immutability**\.

### Why can we compare dates as strings?

Our Step 2 validation ensures that incorporation dates follow the `YYYY-MM-DD` format.

For example\:

```typescript
"1988-03-18"
"2003-11-25"
"2023-07-22"
```

Because the year comes first, followed by month and day, alphabetical ordering also produces chronological ordering for these validated dates.

We do not need to create new Date objects during every comparison.

---

## 5.11 Create the custom filter hook

**File location\:** `src/hooks/useCompanyFilters.ts`

```typescript

import { useMemo, useState } from "react";

import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import type {
  CompanyFilters,
  SortOption,
} from "../types/filter";

import {
  DEFAULT_FILTERS,
} from "../types/filter";

import {
  getAvailableStates,
  filterCompanies,
  calculateFacets,
  sortCompanies,
} from "../services/filterService";

export function useCompanyFilters(
  companies: Company[],
  searchResults: SearchResult[]
) {

  const [filters, setFilters] =
    useState<CompanyFilters>({
      ...DEFAULT_FILTERS,
    });

  const availableStates = useMemo(() => {

    return getAvailableStates(companies);

  }, [companies]);

  const facets = useMemo(() => {

    return calculateFacets(
      searchResults,
      availableStates,
      filters
    );

  }, [searchResults, availableStates, filters]);

  const filteredResults = useMemo(() => {

    return filterCompanies(
      searchResults,
      filters
    );

  }, [searchResults, filters]);

  const sortedResults = useMemo(() => {

    return sortCompanies(
      filteredResults,
      filters.sortBy
    );

  }, [filteredResults, filters.sortBy]);

  function setState(state: string) {

    setFilters(previous => ({
      ...previous,
      state,
    }));
  }

  function setStatus(
    status: CompanyFilters["status"]
  ) {

    setFilters(previous => ({
      ...previous,
      status,
    }));
  }

  function setSortBy(sortBy: SortOption) {

    setFilters(previous => ({
      ...previous,
      sortBy,
    }));
  }

  function resetFilters() {

    setFilters({
      ...DEFAULT_FILTERS,
    });
  }

  const activeFilterCount =
    Number(filters.state !== "all") +
    Number(filters.status !== "all");

  const hasActiveFilters =
    activeFilterCount > 0;

  const hasCustomSort =
    filters.sortBy !== "relevance";

  const hasFilteredOutResults =
    searchResults.length > 0 &&
    sortedResults.length === 0;

  return {

    filters,
    facets,
    results: sortedResults,

    setState,
    setStatus,
    setSortBy,
    resetFilters,

    activeFilterCount,
    hasActiveFilters,
    hasCustomSort,
    hasFilteredOutResults,

    totalSearchResults: searchResults.length,

    totalFilteredResults: sortedResults.length,
  };
}
```

## 5.12 Understand derived state

One common mistake made by beginner React developers is storing every calculated value using `useState`\.

For example, we should avoid maintaining separate state variables for filtered results, sorted results and total result counts when they can be calculated from existing data.

We store only the selected filters in state.

Everything else is calculated from the search results and selected filters.

This reduces the possibility of inconsistent data and makes the application easier to debug.

---

# Part C - Build the filter interface

## 5.13 Create the FilterBar component

**File location\:** `src/components/FilterBar.tsx`

```tsx

import {
  SlidersHorizontal,
  RotateCcw,
  ArrowDownUp,
} from "lucide-react";

import type {
  CompanyFilters,
  FilterFacets,
  SortOption,
} from "../types/filter";

interface FilterBarProps {

  filters: CompanyFilters;

  facets: FilterFacets;

  activeFilterCount: number;

  hasCustomSort: boolean;

  onStateChange: (state: string) => void;

  onStatusChange: (
    status: CompanyFilters["status"]
  ) => void;

  onSortChange: (sortBy: SortOption) => void;

  onReset: () => void;

  disabled?: boolean;
}

const SORT_OPTIONS: {
  value: SortOption;
  label: string;
}[] = [

  {
    value: "relevance",
    label: "Most relevant",
  },

  {
    value: "name-asc",
    label: "Company name: A-Z",
  },

  {
    value: "name-desc",
    label: "Company name: Z-A",
  },

  {
    value: "date-desc",
    label: "Newest companies",
  },

  {
    value: "date-asc",
    label: "Oldest companies",
  },

  {
    value: "capital-desc",
    label: "Highest paid-up capital",
  },

  {
    value: "capital-asc",
    label: "Lowest paid-up capital",
  },

];

export default function FilterBar({

  filters,
  facets,
  activeFilterCount,
  hasCustomSort,
  onStateChange,
  onStatusChange,
  onSortChange,
  onReset,
  disabled = false,

}: FilterBarProps) {

  return (

    <section
      className="filter-panel"
      aria-label="Company filters"
    >

      <div className="filter-header">

        <h3>

          <SlidersHorizontal
            size={19}
            aria-hidden="true"
          />

          Filters

          {activeFilterCount > 0 && (
            <span className="filter-count">
              {activeFilterCount}
            </span>
          )}

        </h3>

        <button
          type="button"
          className="reset-filter-button"
          onClick={onReset}
          disabled={
            activeFilterCount === 0 &&
            !hasCustomSort
          }
        >

          <RotateCcw
            size={15}
            aria-hidden="true"
          />

          Reset filters

        </button>

      </div>

      <div className="filter-grid">

        <div className="filter-field">

          <label htmlFor="state-filter">
            Registration state
          </label>

          <select
            id="state-filter"
            value={filters.state}
            onChange={event =>
              onStateChange(event.target.value)
            }
            disabled={disabled}
          >

            {facets.states.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label} ({option.count})

              </option>

            ))}

          </select>

        </div>

        <div className="filter-field">

          <label htmlFor="status-filter">
            Company status
          </label>

          <select
            id="status-filter"
            value={filters.status}
            onChange={event =>
              onStatusChange(
                event.target.value as
                  CompanyFilters["status"]
              )
            }
            disabled={disabled}
          >

            {facets.statuses.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label} ({option.count})

              </option>

            ))}

          </select>

        </div>

        <div className="filter-field">

          <label htmlFor="sort-filter">

            <ArrowDownUp
              size={14}
              aria-hidden="true"
            />

            Sort by

          </label>

          <select
            id="sort-filter"
            value={filters.sortBy}
            onChange={event =>
              onSortChange(
                event.target.value as SortOption
              )
            }
            disabled={disabled}
          >

            {SORT_OPTIONS.map(option => (

              <option
                key={option.value}
                value={option.value}
              >

                {option.label}

              </option>

            ))}

          </select>

        </div>

      </div>

    </section>
  );
}
```

### Why are we using native HTML select elements?

We could build custom dropdown menus, but native `select` elements already support keyboard navigation, mobile operating system selection interfaces and screen readers.

For this development stage, accessibility and reliability are more important than visual complexity.

---

## 5.14 Create active filter indicators

When users select filters, we should show their selections clearly and allow them to remove individual filters.

**File location\:** `src/components/ActiveFilters.tsx`

```tsx

import { X } from "lucide-react";

import type {
  CompanyFilters,
} from "../types/filter";

interface ActiveFiltersProps {

  filters: CompanyFilters;

  onRemoveState: () => void;

  onRemoveStatus: () => void;

  onReset: () => void;
}

export default function ActiveFilters({

  filters,
  onRemoveState,
  onRemoveStatus,
  onReset,

}: ActiveFiltersProps) {

  const hasState =
    filters.state !== "all";

  const hasStatus =
    filters.status !== "all";

  if (!hasState && !hasStatus) {
    return null;
  }

  return (

    <div
      className="active-filters"
      aria-label="Applied filters"
    >

      <span className="active-filter-label">
        Applied filters:
      </span>

      {hasState && (

        <button
          type="button"
          className="filter-chip"
          onClick={onRemoveState}
          aria-label={`Remove state filter: ${filters.state}`}
        >

          {filters.state}

          <X size={14} aria-hidden="true" />

        </button>

      )}

      {hasStatus && (

        <button
          type="button"
          className="filter-chip"
          onClick={onRemoveStatus}
          aria-label={`Remove status filter: ${filters.status}`}
        >

          {filters.status}

          <X size={14} aria-hidden="true" />

        </button>

      )}

      <button
        type="button"
        className="clear-filter-link"
        onClick={onReset}
      >
        Clear filters
      </button>

    </div>
  );
}
```

### Expected behaviour

Interactive active filter demonstration

---

Active filter count

[Restore example filters]

Removing one filter should not remove the other filter or change the search query.

---

## 5.15 Create a filtered empty state

There is an important difference between these two situations\:

1. The search engine cannot find any company.
2. The search engine finds companies, but the selected filters exclude all of them.

We must provide different recovery messages.

**File location\:** `src/components/FilteredEmptyState.tsx`

```tsx

import { FilterX } from "lucide-react";

interface FilteredEmptyStateProps {

  totalSearchResults: number;

  onResetFilters: () => void;

  onResetAll: () => void;
}

export default function FilteredEmptyState({

  totalSearchResults,
  onResetFilters,
  onResetAll,

}: FilteredEmptyStateProps) {

  return (

    <section className="empty-state">

      <FilterX
        size={42}
        aria-hidden="true"
      />

      <h2>No companies match your filters</h2>

      <p>

        We found {totalSearchResults}{" "}

        {totalSearchResults === 1
          ? "company"
          : "companies"}

        {" "}matching your search, but none match
        the selected filters.

      </p>

      <p>
        Try choosing a different state or
        company status.
      </p>

      <div className="empty-state-actions">

        <button
          type="button"
          onClick={onResetFilters}
        >
          Clear filters
        </button>

        <button
          type="button"
          className="secondary-action"
          onClick={onResetAll}
        >
          Reset search and filters
        </button>

      </div>

    </section>
  );
}
```

### Compare the empty states

**No matching companies**

The search query returned no results.

Change search query

**No companies match your filters**

Companies exist, but filters exclude them.

Clear filters

This is an example of designing context-aware error recovery.

---

# Part D - Integrate everything

## 5.16 Update the main application

**File location\:** `src/App.tsx`

Since we have introduced several new components and event handlers, I recommend replacing the entire file to avoid integration mistakes.

The following implementation preserves the functionality from Steps 2, 3 and 4.

```tsx

import { useEffect, useState } from "react";

import type { Company } from "./types/company";

import type {
  CompanyFilters,
  SortOption,
} from "./types/filter";

import {
  loadCompanies,
} from "./services/companyService";

import {
  useCompanySearch,
} from "./hooks/useCompanySearch";

import {
  useCompanyFilters,
} from "./hooks/useCompanyFilters";

import SearchBar from "./components/SearchBar";

import CompanyCard from "./components/CompanyCard";

import EmptyState from "./components/EmptyState";

import SearchSuggestion from "./components/SearchSuggestion";

import FilterBar from "./components/FilterBar";

import ActiveFilters from "./components/ActiveFilters";

import FilteredEmptyState from "./components/FilteredEmptyState";

import "./App.css";

const PAGE_SIZE = 20;

function App() {

  const [companies, setCompanies] =
    useState<Company[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [attempt, setAttempt] =
    useState(0);

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  // Step 1: Perform hybrid searching.

  const {
    query,
    setQuery,
    results: searchResults,
    clearSearch,
    isQueryTooLong,
    isEmptyQuery,
  } = useCompanySearch(companies);

  // Step 2: Filter and sort search results.

  const {

    filters,
    facets,
    results,

    setState,
    setStatus,
    setSortBy,
    resetFilters,

    activeFilterCount,
    hasActiveFilters,
    hasCustomSort,
    hasFilteredOutResults,

    totalSearchResults,

  } = useCompanyFilters(
    companies,
    searchResults
  );

  // Step 3: Calculate match information
  // using the filtered results.

  const fuzzyMatchCount = results.filter(
    result => result.matchType === "fuzzy"
  ).length;

  const directMatchCount = results.filter(
    result =>
      result.matchType !== "fuzzy" &&
      result.matchType !== "browse"
  ).length;

  const hasOnlyFuzzyMatches =
    fuzzyMatchCount > 0 &&
    directMatchCount === 0;

  // Find the strongest visible fuzzy match
  // regardless of the selected sorting option.

  const topFuzzyResult = results.reduce<
    (typeof results)[number] | undefined
  >((best, result) => {

    if (result.matchType !== "fuzzy") {
      return best;
    }

    if (!best || result.score > best.score) {
      return result;
    }

    return best;

  }, undefined);

  const suggestedName =
    topFuzzyResult?.matchedField === "old_name"

      ? topFuzzyResult.company.old_name ??
        topFuzzyResult.company.name

      : topFuzzyResult?.company.name ?? "";

  // Load the CSV dataset.

  useEffect(() => {

    let cancelled = false;

    async function initializeData() {

      setLoading(true);
      setError("");

      try {

        const data = await loadCompanies();

        if (!cancelled) {
          setCompanies(data);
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

  // Search event handlers.

  function handleQueryChange(value: string) {

    setQuery(value);

    setVisibleCount(PAGE_SIZE);
  }

  function handleClearSearch() {

    clearSearch();

    setVisibleCount(PAGE_SIZE);
  }

  // Filter event handlers.

  function handleStateChange(state: string) {

    setState(state);

    setVisibleCount(PAGE_SIZE);
  }

  function handleStatusChange(
    status: CompanyFilters["status"]
  ) {

    setStatus(status);

    setVisibleCount(PAGE_SIZE);
  }

  function handleSortChange(
    sortBy: SortOption
  ) {

    setSortBy(sortBy);

    setVisibleCount(PAGE_SIZE);
  }

  function handleResetFilters() {

    resetFilters();

    setVisibleCount(PAGE_SIZE);
  }

  function handleResetAll() {

    clearSearch();

    resetFilters();

    setVisibleCount(PAGE_SIZE);
  }

  // Loading state.

  if (loading) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="status">
          Loading company data...
        </p>

      </main>
    );
  }

  // Dataset error state.

  if (error) {

    return (

      <main className="container">

        <h1>FileSure</h1>

        <p role="alert">
          Unable to load company data.
        </p>

        <p>{error}</p>

        <button
          type="button"
          onClick={() => setAttempt(a => a + 1)}
        >
          Try again
        </button>

      </main>
    );
  }

  // Main application.

  return (

    <main className="container">

      <header className="page-header">

        <h1>FileSure</h1>

        <p>Intelligent Company Search</p>

      </header>

      <section className="search-panel">

        <h2>Find a company</h2>

        <SearchBar
          query={query}
          onChange={handleQueryChange}
          onClear={handleClearSearch}
          isQueryTooLong={isQueryTooLong}
        />

        <FilterBar

          filters={filters}

          facets={facets}

          activeFilterCount={activeFilterCount}

          hasCustomSort={hasCustomSort}

          onStateChange={handleStateChange}

          onStatusChange={handleStatusChange}

          onSortChange={handleSortChange}

          onReset={handleResetFilters}

          disabled={isQueryTooLong}

        />

        <ActiveFilters

          filters={filters}

          onRemoveState={() =>
            handleStateChange("all")
          }

          onRemoveStatus={() =>
            handleStatusChange("all")
          }

          onReset={handleResetFilters}

        />

      </section>

      <section
        className="results-section"
        aria-label="Company search results"
      >

        <div className="results-toolbar">

          <div
            className="results-header"
            role="status"
          >

            {isQueryTooLong ? (

              <p>Search input is too long</p>

            ) : isEmptyQuery &&
                !hasActiveFilters ? (

              <div>

                <h2>Browse companies</h2>

                <p>
                  <strong>
                    {companies.length}
                  </strong>

                  {" "}companies available.
                </p>

              </div>

            ) : (

              <div>

                <p>

                  <strong>
                    {results.length}
                  </strong>

                  {" "}

                  {results.length === 1
                    ? "company"
                    : "companies"}

                  {" "}found

                </p>

                {hasActiveFilters && (

                  <p className="filter-summary">

                    Showing {results.length} of{" "}
                    {totalSearchResults} matching
                    companies after filtering.

                  </p>

                )}

              </div>

            )}

          </div>

          {(query.length > 0 ||
            hasActiveFilters ||
            hasCustomSort) && (

            <button
              type="button"
              className="reset-all-button"
              onClick={handleResetAll}
            >
              Reset all
            </button>

          )}

        </div>

        {hasOnlyFuzzyMatches &&
          suggestedName && (

          <SearchSuggestion

            suggestion={suggestedName}

            onSelect={handleQueryChange}

          />

        )}

        {!hasOnlyFuzzyMatches &&
          fuzzyMatchCount > 0 && (

          <p className="similar-results-note">

            Includes {fuzzyMatchCount} similar
            company{" "}

            {fuzzyMatchCount === 1
              ? "match"
              : "matches"}.

          </p>

        )}

        {isQueryTooLong ? (

          <EmptyState

            query={query}

            isQueryTooLong={true}

            onClear={handleClearSearch}

          />

        ) : hasFilteredOutResults ? (

          <FilteredEmptyState

            totalSearchResults={
              totalSearchResults
            }

            onResetFilters={
              handleResetFilters
            }

            onResetAll={handleResetAll}

          />

        ) : results.length === 0 ? (

          <EmptyState

            query={query}

            isQueryTooLong={false}

            onClear={handleResetAll}

          />

        ) : (

          <>

            <div className="company-list">

              {results
                .slice(0, visibleCount)
                .map(result => (

                  <CompanyCard

                    key={
                      result.company.company_number
                    }

                    result={result}

                  />

                ))}

            </div>

            <div className="pagination">

              <p>

                Showing{" "}

                {Math.min(
                  visibleCount,
                  results.length
                )}

                {" "}of {results.length} companies

              </p>

              {visibleCount < results.length && (

                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount(
                      count => count + PAGE_SIZE
                    )
                  }
                >
                  Load more companies
                </button>

              )}

            </div>

          </>

        )}

      </section>

    </main>
  );
}

export default App;
```

## 5.17 Correct the search suggestion wording

There is a subtle issue when combining fuzzy searching and filtering.

Suppose our original search returns both direct and fuzzy matches. After applying a state filter, all the direct matches might disappear, leaving only fuzzy matches.

Our Step 4 message says\:

> No exact or partial matches were found.

That could be misleading because direct matches might exist outside the selected filters.

**File location\:** `src/components/SearchSuggestion.tsx`

Find\:

```tsx
<p>
  No exact or partial matches were found.
  These results may match your intended search.
</p>
```

Replace it with\:

```tsx
<p>
  The displayed results are approximate matches.
  Try the suggested company name or adjust your
  filters to find the intended company.
</p>
```

This wording remains accurate whether filters are active or not.

## 5.18 Understand the reset functionality

We now have three different reset operations.

| Action | Search query | State | Status | Sorting |
|--------|--------|--------|--------|--------|
| Clear search | Cleared | Retained | Retained | Retained |
| Reset filters | Retained | All | All | Relevance |
| Reset all | Cleared | All | All | Relevance |
| Remove state chip | Retained | All | Retained | Retained |
| Remove status chip | Retained | Retained | All | Retained |

Every operation also resets the visible result limit to 20.

### Why reset pagination?

Suppose a user clicks Load more until 100 companies are displayed. They then search for another company.

The new search should start with the default 20-result display limit rather than retaining the previous browsing position.

This keeps the experience predictable.

---

## 5.19 Update the CSS

**File location\:** `src/App.css`

Add the following code at the bottom of your existing CSS.

Do not delete the styling from previous stages.

```css

.filter-panel {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}

.filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

.filter-header h3 {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  font-size: 16px;
  color: #172033;
}

.filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 50%;
  background: #e2e8f0;
  color: #334155;
  font-size: 12px;
}

.reset-filter-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: #475569;
  font-size: 13px;
  padding: 8px;
}

.reset-filter-button:hover:not(:disabled) {
  color: #173e70;
  text-decoration: underline;
}

.reset-filter-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.filter-field {
  min-width: 0;
}

.filter-field label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.filter-field select {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #94a3b8;
  border-radius: 8px;
  background: white;
  color: #172033;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}

.filter-field select:focus-visible {
  outline: 3px solid #bfdbfe;
  outline-offset: 2px;
  border-color: #2563eb;
}

.filter-field select:disabled {
  background: #f1f5f9;
  color: #64748b;
  cursor: not-allowed;
}

.active-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.active-filter-label {
  color: #64748b;
  font-size: 13px;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid #bfdbfe;
  border-radius: 20px;
  background: #eff6ff;
  color: #1e40af;
  font-size: 13px;
}

.filter-chip:hover {
  background: #dbeafe;
}

.clear-filter-link {
  background: transparent;
  border: none;
  color: #475569;
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 8px;
}

.results-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.results-header h2 {
  margin: 0 0 8px;
  font-size: 20px;
  color: #172033;
}

.results-header p {
  margin: 6px 0;
}

.filter-summary {
  font-size: 13px;
  color: #64748b;
}

.reset-all-button {
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: white;
  color: #334155;
  padding: 9px 14px;
  font-size: 13px;
}

.reset-all-button:hover {
  background: #f1f5f9;
}

.empty-state-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.empty-state .secondary-action {
  background: white;
  color: #173e70;
  border: 1px solid #94a3b8;
}

.empty-state .secondary-action:hover {
  background: #f1f5f9;
}

@media (max-width: 768px) {

  .filter-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .filter-field:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {

  .filter-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .filter-field:last-child {
    grid-column: auto;
  }

  .filter-header {
    align-items: flex-start;
  }

  .empty-state-actions {
    flex-direction: column;
  }

  .empty-state-actions button {
    width: 100%;
  }
}
```

## 5.20 Responsive layout

We have introduced responsive CSS Grid breakpoints.

**Desktop**

Above 768px

Three columns

**Tablet**

481-768px

```svg
<svg viewBox="0 0 150 95" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="2" width="110" height="90" rx="5" stroke="currentColor" stroke-opacity=".3" fill="none" /><rect x="27" y="10" width="96" height="13" rx="3" fill="#94a3b8" fill-opacity=".3" /><rect x="27" y="30" width="45" height="19" rx="3" fill="#3975b8" fill-opacity=".18" stroke="#3975b8" /><rect x="78" y="30" width="45" height="19" rx="3" fill="#3975b8" fill-opacity=".18" stroke="#3975b8" /><rect x="27" y="55" width="96" height="19" rx="3" fill="#3975b8" fill-opacity=".18" stroke="#3975b8" /></svg>
```

Two columns

**Mobile**

480px or less

Single column

Our filters will automatically adapt to the available screen width.

We will perform a more comprehensive responsive and accessibility review in later stages.

---

# Part E - Automated testing

## 5.21 Create filter service tests

We already introduced 21 automated search tests in Step 4. We must keep those tests unchanged.

Now we will introduce another 20 tests covering filtering, sorting and dynamic counts.

**File location\:** `src/tests/filterService.test.ts`

```typescript

import { describe, it, expect } from "vitest";

import type { Company } from "../types/company";

import type { SearchResult } from "../types/search";

import {
  DEFAULT_FILTERS,
} from "../types/filter";

import {
  getAvailableStates,
  filterCompanies,
  calculateFacets,
  sortCompanies,
} from "../services/filterService";

const companies: Company[] = [

  {
    company_number: "TEST001",
    name: "Alpha Technologies Private Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2020-01-01",
    status: "Active",
    paid_up_capital_inr: 500000,
  },

  {
    company_number: "TEST002",
    name: "Beta Technologies Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2010-01-01",
    status: "Strike Off",
    paid_up_capital_inr: 100000,
  },

  {
    company_number: "TEST003",
    name: "Gamma Industries Limited",
    old_name: null,
    state: "Kerala",
    incorporated: "2024-01-01",
    status: "Active",
    paid_up_capital_inr: 900000,
  },

  {
    company_number: "TEST004",
    name: "Delta Industries Limited",
    old_name: null,
    state: "Karnataka",
    incorporated: "2015-01-01",
    status: "Amalgamated",
    paid_up_capital_inr: 300000,
  },

];

const results: SearchResult[] = companies.map(
  (company, index) => ({

    company,

    score: 100 - index * 10,

    matchType: "partial",

    matchedField: "name",

  })
);

const states = getAvailableStates(companies);

describe("Available states", () => {

  it("returns unique states in alphabetical order", () => {

    expect(states).toEqual([
      "Karnataka",
      "Kerala",
      "Tamil Nadu",
    ]);

  });

  it("handles an empty company dataset", () => {

    expect(getAvailableStates([]))
      .toEqual([]);

  });

});

describe("Company filtering", () => {

  it("returns all results with default filters", () => {

    expect(
      filterCompanies(results, DEFAULT_FILTERS)
    ).toHaveLength(4);

  });

  it("filters companies by state", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

    });

    expect(filtered).toHaveLength(2);

    expect(
      filtered.every(
        result =>
          result.company.state === "Tamil Nadu"
      )
    ).toBe(true);

  });

  it("filters companies by status", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      status: "Active",

    });

    expect(filtered).toHaveLength(2);

  });

  it("combines state and status using AND", () => {

    const filtered = filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

      status: "Active",

    });

    expect(filtered).toHaveLength(1);

    expect(filtered[0].company.company_number)
      .toBe("TEST001");

  });

  it("returns no results for incompatible filters", () => {

    expect(
      filterCompanies(results, {

        ...DEFAULT_FILTERS,

        state: "Kerala",

        status: "Strike Off",

      })
    ).toHaveLength(0);

  });

  it("does not modify original search results", () => {

    filterCompanies(results, {

      ...DEFAULT_FILTERS,

      state: "Tamil Nadu",

    });

    expect(results).toHaveLength(4);

  });

});

describe("Dynamic facet counts", () => {

  it("calculates initial state counts", () => {

    const facets = calculateFacets(
      results,
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.states.find(
        option => option.value === "Tamil Nadu"
      )?.count
    ).toBe(2);

  });

  it("calculates initial status counts", () => {

    const facets = calculateFacets(
      results,
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.statuses.find(
        option => option.value === "Active"
      )?.count
    ).toBe(2);

  });

  it("updates state counts using selected status", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        status: "Active",

      }
    );

    expect(
      facets.states.find(
        option => option.value === "Tamil Nadu"
      )?.count
    ).toBe(1);

    expect(
      facets.states.find(
        option => option.value === "Karnataka"
      )?.count
    ).toBe(0);

  });

  it("updates status counts using selected state", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        state: "Tamil Nadu",

      }
    );

    expect(
      facets.statuses.find(
        option => option.value === "Active"
      )?.count
    ).toBe(1);

    expect(
      facets.statuses.find(
        option => option.value === "Strike Off"
      )?.count
    ).toBe(1);

  });

  it("keeps alternative states available", () => {

    const facets = calculateFacets(
      results,
      states,
      {

        ...DEFAULT_FILTERS,

        state: "Tamil Nadu",

        status: "Active",

      }
    );

    expect(
      facets.states.find(
        option => option.value === "Kerala"
      )?.count
    ).toBe(1);

  });

  it("returns zero counts for empty search results", () => {

    const facets = calculateFacets(
      [],
      states,
      DEFAULT_FILTERS
    );

    expect(
      facets.states.every(
        option => option.count === 0
      )
    ).toBe(true);

    expect(
      facets.statuses.every(
        option => option.count === 0
      )
    ).toBe(true);

  });

});

describe("Company sorting", () => {

  it("preserves existing relevance order", () => {

    expect(
      sortCompanies(results, "relevance")
    ).toEqual(results);

  });

  it("sorts company names from A to Z", () => {

    const sorted = sortCompanies(
      results,
      "name-asc"
    );

    expect(
      sorted.map(
        result => result.company.company_number
      )
    ).toEqual([
      "TEST001",
      "TEST002",
      "TEST004",
      "TEST003",
    ]);

  });

  it("sorts company names from Z to A", () => {

    const sorted = sortCompanies(
      results,
      "name-desc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST003");

  });

  it("sorts newest companies first", () => {

    const sorted = sortCompanies(
      results,
      "date-desc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST003");

  });

  it("sorts oldest companies first", () => {

    const sorted = sortCompanies(
      results,
      "date-asc"
    );

    expect(sorted[0].company.company_number)
      .toBe("TEST002");

  });

  it("sorts capital in both directions without mutation", () => {

    const originalOrder = results.map(
      result => result.company.company_number
    );

    const highest = sortCompanies(
      results,
      "capital-desc"
    );

    const lowest = sortCompanies(
      results,
      "capital-asc"
    );

    expect(highest[0].company.company_number)
      .toBe("TEST003");

    expect(lowest[0].company.company_number)
      .toBe("TEST002");

    expect(
      results.map(
        result => result.company.company_number
      )
    ).toEqual(originalOrder);

  });

});
```

### Why are we using synthetic test records?

Our test records are deliberately designed with known states, statuses, dates and capital values.

This makes the expected results predictable.

For example, we know that exactly one test company is both Active and registered in Tamil Nadu.

These controlled test records are independent of the production CSV, so changes to the dataset will not unnecessarily break our unit tests.

---

## 5.22 Run automated tests

Open the terminal and execute\:

```bash
npm run test
```

### Expected output

Expected terminal output

\$ npm run test

✓ src/tests/searchService.test.ts (21 tests)

✓ src/tests/filterService.test.ts (20 tests)

---

Test Files   2 passed (2)

Tests        41 passed (41)

This is the expected result, assuming you retained all 21 tests from Step 4. It is not an actual execution result.

We are now building a regression testing suite. Every time we introduce a feature, we can check whether previous functionality still works.

---

# Part F - Manual verification

## 5.23 Verify the folder structure

In Step 5, we have created seven new files and modified three existing files.

## 5.24 Run the application

Execute the following commands individually.

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run test
```

```bash
npm run dev
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com)\.

## 5.25 Verify the dataset counts

With an empty search and no filters applied, the following counts should appear in your dropdown menus if your CSV is unchanged.

| Filter selection | Expected results |
|--------|--------|
| All states and statuses | 600 |
| Delhi | 70 |
| Uttar Pradesh | 70 |
| Gujarat | 67 |
| Rajasthan | 65 |
| Karnataka | 62 |
| Maharashtra | 60 |
| West Bengal | 57 |
| Tamil Nadu | 52 |
| Kerala | 52 |
| Telangana | 45 |
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |

When testing individual state counts, ensure that the status filter is set to All statuses.

When testing individual status counts, ensure that the state filter is set to All states.

## 5.26 Comprehensive manual testing

**Step 5 quality assurance**

/ passed

## 5.27 Important regression test

In Step 3, you discovered issues involving empty searches, random inputs and excessively long queries.

We must ensure those issues do not return.

**Long-input test**

characters

[Copy test input]

Paste this into the search bar while filters are active.

The application should display **Search input is too long**, not the filtered empty-state message.

The filter dropdowns should also become disabled until the search input is corrected. Reset actions remain available.

---

# Part G - Performance analysis

## 5.28 Time and space complexity

Let\:

- $n$ represent the total number of companies.
- $k$ represent the number of search results.
- $m$ represent the number of results remaining after filtering.
- $s$ represent the number of unique states.

| Operation | Expected time complexity |
|--------|--------|
| Extract unique states | O(n + s log s) |
| Calculate facet counts | O(k + s) |
| Apply state and status filters | O(k) |
| Relevance-order preservation | O(m) |
| Alternative sorting | O(m log m) |
| Display first 20 results | O(20) |

The sorting complexity assumes a typical efficient comparison sort.

Our filtering and sorting pipeline, excluding the original search operation and initial state extraction, has an expected complexity of\:

$$
O(k+s+m\log m)
$$

With relevance sorting selected, the sorting stage only copies the filtered array, so the corresponding pipeline is approximately linear in the number of search results.

### Why is this efficient?

Consider a hypothetical search that returns 120 companies.

Illustrative example, not measured results from the CSV.

Instead of sorting all 600 companies unnecessarily, we first narrow down the search results and sort only the remaining companies.

For our current dataset size, this approach is more than reasonable.

---

# Part H - Interview preparation

## 5.29 Important interview questions

### Q1. What is faceted search?

Faceted search is a technique that allows users to narrow down search results using structured attributes. In FileSure, I implemented registration-state and company-status facets with dynamic result counts.

### Q2. How did you combine searching and filtering?

I separated the application into independent search, filter and sorting layers. The hybrid search engine first retrieves relevant companies. The filter service then applies the selected state and status, and the sorting service determines the final display order.

### Q3. How did you implement dynamic filter counts?

I used JavaScript Maps to calculate the frequency of states and statuses in the search results. Each facet respects the other selected filter while ignoring its own selection, allowing users to see the available alternatives.

### Q4. What is the difference between filtering and sorting?

Filtering removes records that do not satisfy specified conditions. Sorting changes the order of records without removing them.

### Q5. Why did you use the spread operator before sorting?

JavaScript's sort method mutates the original array. I create a shallow copy before sorting to preserve immutability and prevent unexpected changes to the original search results.

### Q6. What is derived state in React?

Derived state is information calculated from existing state or props rather than stored independently. In FileSure, filtered results, sorted results and dynamic counts are derived from the search results and selected filters.

### Q7. How did you optimize the filtering process?

I calculate facet counts in a single traversal using Maps, apply filtering before sorting and use memoization to avoid unnecessary recalculations when dependencies remain unchanged.

### Q8. How do you handle zero filtered results?

I distinguish between a search that returns no companies and a search whose results are excluded by filters. For filtered empty states, I provide an option to clear filters while preserving the search query.

### Q9. Why did you choose client-side filtering?

The current dataset contains only 600 records. Client-side filtering provides immediate interaction without requiring network requests or additional backend infrastructure. For a substantially larger dataset, I would consider server-side filtering and pagination.

### Q10. How do you ensure sorting does not break search relevance?

The default relevance option preserves the hybrid search engine's original ranking. Alternative sorting options prioritize the selected attribute and use relevance as a tie-breaker when attribute values are equal.

---

## 5.30 Knowledge assessment

**Step 5 knowledge test**

10 questions

[Check answers]

## 5.31 Commit the development milestone

After completing all tests successfully\:

```bash
git add .
```

```bash
git commit -m "feat: implement faceted company filtering and advanced sorting"
```

You can verify your development history using\:

```bash
git log --oneline
```

---

# Senior developer review

## Overall FileSure development roadmap

**Project development progress**

# 50%

Roadmap position: stage 5 of 10. Step 5 completion is pending your local verification.

## Design decisions and current limitations

I made the following decisions during this stage without explicit instructions from you.

| Decision | Selected approach |
|--------|--------|
| State selection | Single state at a time |
| Status selection | Single status at a time |
| Combined filtering | Logical AND |
| Dynamic counts | Self-excluding facets |
| Zero-count options | Remain visible and selectable |
| Default sorting | Hybrid search relevance |
| Reset filters | Also resets sorting |
| Clear search | Preserves filters |
| Pagination | Resets to 20 after changes |
| Dropdown implementation | Native HTML select |

There are also some limitations to be aware of\:

- The Step 4 search engine limits additional fuzzy results to 30 before filtering. Consequently, facet counts describe the retrieved search results, not necessarily every possible approximate match in the dataset. We should revisit this limit during optimization.
- The filter hook currently recalculates filtering and facet counts when the sorting option changes because those calculations depend on the entire filters object. This is acceptable for 600 records, but we can refine the dependencies later.
- The 20 new automated tests cover the filter service, not actual React component interactions. Reset buttons and dropdown behaviour still require manual testing.
- I have not compiled or executed this implementation in your local environment. The expected 41 passing tests must be verified on your computer.

## Step 5 completion checklist

**Step 5 implementation progress**

/

# %

[Continue to Step 6]

---

# Coming next - Step 6: Professional UI/UX Development

Until now, we have primarily focused on functionality and software architecture.

In Step 6, we will transform FileSure from a functional development prototype into a professional-looking company intelligence platform.

Concept preview for the upcoming FileSure interface, not the current implemented UI.

We will cover design systems, professional typography, enterprise color palettes, search-term highlighting, meaningful company status indicators, improved company cards, loading skeletons, visual hierarchy and polished user interactions.

**Complete Step 5 and verify all 41 automated tests before moving forward.** The next stage will focus on making the functionality we have built feel like a finished professional product.

## Prompt:
12/28/2026, 1:32:43 PM

Step 5 completed successfully. Teach me Step 6: Professional enterprise-grade UI/UX development for FileSure, including design systems, typography, color palettes, modern company cards, search highlighting, status indicators and visual hierarchy.

## Response:
12/28/2026, 1:33:46 PM · gpt-6-2

# Step 6 - Professional Enterprise-Grade UI/UX Development

(Step 5 completed)

Stage 6 of 10

Until now, we have concentrated primarily on the functionality, algorithms and software architecture of FileSure.

We have successfully implemented CSV processing, data validation, hybrid fuzzy searching, abbreviation normalization, relevance ranking, dynamic filtering and advanced sorting.

Today, we are going to transform our functional prototype into a professional company intelligence platform.

As a software developer, you should understand that an application is not considered complete simply because its functionality works. Users must also be able to understand, navigate and interact with it comfortably.

**Our objective is to build a professional interface without breaking any of the functionality we developed in the previous five stages.**

## 6.1 Learning objectives

| Concept | What you will learn |
|--------|--------|
| Design system | Maintaining visual consistency |
| Design tokens | Reusable CSS variables |
| Typography | Creating readable information |
| Color theory | Choosing meaningful interface colors |
| Visual hierarchy | Prioritizing important information |
| Component design | Building reusable UI components |
| Search highlighting | Visually identifying matched text |
| Status indicators | Communicating company status |
| Skeleton loading | Improving perceived loading speed |
| Microinteractions | Providing meaningful visual feedback |
| Information architecture | Organizing company information |
| Accessibility | Designing understandable interfaces |

## 6.2 Our target design

The design direction will be a modern, minimal, light-themed enterprise application with navy blue branding, white surfaces, subtle borders and meaningful status colors.

FileSure desktop design concept using actual sample company information from our dataset. This is the visual target, not a screenshot of the implemented application.

### What makes this design professional?

- A consistent brand identity.
- Clear separation between search, filters and results.
- Company names given the highest visual priority.
- Readable company registration numbers.
- Status indicators that are understandable at a glance.
- Consistent spacing, typography and borders.
- Search-term highlighting that helps users identify relevant matches.

We are not going to introduce unnecessary animations, excessive gradients or decorative elements that distract users from finding companies.

---

# Part A - Design fundamentals

## 6.3 What is a design system?

A design system is a collection of reusable visual rules, components and standards that ensure an application looks and behaves consistently.

Imagine creating 50 pages for FileSure. If every page uses different colors, fonts, button styles and spacing, the application will feel inconsistent.

A design system prevents this problem.

## 6.4 FileSure color palette

Colors should have a purpose. Blue communicates interactive elements and brand identity, while neutral colors help users focus on the information.

## 6.5 Semantic status colors

We will assign a different visual treatment to each of the four company statuses.

Notice that we are using both text and color. A user with color vision deficiency should still be able to distinguish the statuses.

Also, an Active status must not be interpreted as a guarantee that a company is financially healthy or trustworthy. Our interface reports the dataset's status, not a risk assessment.

## 6.6 Typography system

Typography controls how information is presented and understood.

We will use a system font stack, preferring Inter if it is already installed, followed by Segoe UI and other sans-serif fonts. This avoids introducing an external font-loading dependency.

Page heading · 36px · Bold

**Find the right company.**

---

Section heading · 22px · Semibold

# Company results

---

Company name · 18px · Semibold

## Chandika Textiles Private Limited

---

Body text · 14-16px · Regular

Search by company name, previous name or registration number.

---

Metadata label · 12px · Medium

REGISTRATION STATE

**Uttar Pradesh**

---

Company number · 13px · Monospace

`U63241UP2023PTC100000`

Monospace fonts are particularly useful for company numbers because each character occupies the same width, making identifiers easier to inspect.

## 6.7 Spacing system

Instead of randomly assigning margins and padding, we will use a spacing scale based on multiples of four pixels.

This approach is commonly used in professional design systems because it makes layouts more predictable and consistent.

## 6.8 Visual hierarchy

Visual hierarchy determines the order in which users notice information.

For FileSure, our company card should communicate information in this order\:

We establish hierarchy through font size, font weight, contrast, placement and spacing rather than making every piece of information bold.

---

# Part B - Implement the design system

## 6.9 Update the project structure

We are going to introduce a dedicated styles directory and several reusable UI components.

```text
src/
├── components/
│   ├── ActiveFilters.tsx
│   ├── CompanyCard.tsx          [Modify]
│   ├── CompanyCardSkeleton.tsx  [New]
│   ├── DirectoryStats.tsx       [New]
│   ├── EmptyState.tsx
│   ├── FilterBar.tsx
│   ├── FilteredEmptyState.tsx
│   ├── HighlightedText.tsx      [New]
│   ├── PageHeader.tsx           [New]
│   ├── SearchBar.tsx
│   ├── SearchSuggestion.tsx
│   └── StatusBadge.tsx          [New]
├── hooks/
├── services/
├── styles/
│   └── tokens.css               [New]
├── types/
├── utils/
│   ├── formatters.ts            [New]
│   ├── highlight.ts             [New]
│   └── ...
├── tests/
│   ├── filterService.test.ts
│   ├── searchService.test.ts
│   └── uiUtils.test.ts          [New]
├── App.tsx                     [Modify]
├── App.css                     [Modify]
├── index.css                   [Modify]
└── main.tsx
```

**No additional npm packages are required for Step 6.**

We will continue using React, TypeScript, CSS and Lucide React.

Before modifying your files, ensure your Step 5 Git commit is complete.

## 6.10 Create design tokens

**File location\:** `src/styles/tokens.css`

```css

:root {
  /* Brand colors */

  --color-brand: #11253f;
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-primary-light: #eff6ff;

  /* Surface colors */

  --color-background: #f4f7fb;
  --color-surface: #ffffff;
  --color-border: #dce3ec;
  --color-border-strong: #94a3b8;

  /* Text colors */

  --color-text: #172033;
  --color-text-secondary: #475569;
  --color-text-muted: #64748b;

  /* Semantic colors */

  --color-success-bg: #dcfce7;
  --color-success-text: #166534;

  --color-danger-bg: #fee2e2;
  --color-danger-text: #991b1b;

  --color-warning-bg: #fef3c7;
  --color-warning-text: #92400e;

  --color-info-bg: #dbeafe;
  --color-info-text: #1e40af;

  --color-highlight: #fef3c7;
  --color-highlight-text: #78350f;

  /* Typography */

  --font-family:
    Inter, "Segoe UI", system-ui, sans-serif;

  --font-mono:
    "Cascadia Code", Consolas, monospace;

  --font-xs: 12px;
  --font-sm: 14px;
  --font-base: 16px;
  --font-lg: 18px;
  --font-xl: 22px;
  --font-display: 36px;

  /* Spacing */

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  /* Border radius */

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 999px;

  /* Elevation */

  --shadow-sm:
    0 1px 3px rgb(15 23 42 / 5%);

  --shadow-md:
    0 5px 18px rgb(15 23 42 / 8%);

  /* Animation */

  --transition-fast: 150ms ease;

  /* Layout */

  --container-width: 1120px;
}
```

### Understanding design tokens

Previously, we might have written the same color in multiple places.

```css
button {
  background: #1d4ed8;
}

a {
  color: #1d4ed8;
}
```

Now, we define the color once and reuse it.

```css
button {
  background: var(--color-primary);
}

a {
  color: var(--color-primary);
}
```

If we decide to change our brand color in the future, we only need to update one variable.

This is an example of the **Single Source of Truth** principle.

### Interactive design token demonstration

Change the primary color and observe how multiple components update simultaneously.

Primary brand color

Preview

# FileSure

Search companies

Find companies

Browse company directory

`--color-primary: ;`

[Reset]

---

## 6.11 Update global styles

**File location\:** `src/index.css`

Replace the entire file.

```css

@import "./styles/tokens.css";

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  color-scheme: light;
}

body {
  margin: 0;
  min-width: 0;
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-family);
  font-size: var(--font-base);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

button,
input,
select {
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
a:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

img,
svg {
  max-width: 100%;
}

a {
  color: var(--color-primary);
}

::selection {
  background: var(--color-info-bg);
  color: var(--color-brand);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Important concepts

The `box-sizing: border-box` property ensures that padding and borders are included in the specified element width.

The `:focus-visible` selector provides visible feedback for keyboard users.

The `prefers-reduced-motion` media query respects operating system accessibility preferences for users who prefer reduced animation.

These are small details, but they distinguish a professional application from a basic student project.

---

# Part C - Reusable UI components

## 6.12 Create the page header

**File location\:** `src/components/PageHeader.tsx`

```tsx

import { ShieldCheck } from "lucide-react";

export default function PageHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck
              size={26}
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="brand-name">
              FileSure
            </span>

            <span className="brand-tagline">
              Company Intelligence
            </span>
          </div>
        </div>

        <span className="header-directory">
          Company directory
        </span>

      </div>
    </header>
  );
}
```

# FileSure

Company Intelligence

Company directory

We are not adding fake navigation links, nonfunctional login buttons or unnecessary menus.

Every interactive element in a professional application should have a genuine purpose.

---

## 6.13 Create the directory statistics component

**File location\:** `src/components/DirectoryStats.tsx`

```tsx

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
```

### Expected output

These statistics are calculated from the entire dataset, not hardcoded.

They represent the directory overview and will remain unchanged when a user applies search filters. The results section will continue to display the filtered count separately.

---

## 6.14 Create a reusable status badge

**File location\:** `src/components/StatusBadge.tsx`

```tsx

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
```

### Why use `Record` in TypeScript?

```typescript
Record<CompanyStatus, string>
```

This tells TypeScript that every possible company status must have an associated CSS class.

If we introduce a new company status in the future but forget to define its styling, TypeScript can identify the missing mapping during development.

This provides compile-time safety.

---

# Part D - Search highlighting

## 6.15 What is search highlighting?

Search highlighting visually emphasizes the parts of company information that match the user's query.

For example, if the user searches for `Chandika`, the matching text should be highlighted.

Try a search term

[Input placeholder: Enter company name or number] (Current value unavailable.)

---

Demonstration of case-insensitive literal search highlighting.

Highlighting helps the user understand why a result appeared without needing to read the entire company name.

However, our search engine also supports spelling mistakes and abbreviation normalization.

We must be careful not to falsely highlight text that does not literally exist in the displayed company name.

For example\:

| Search query | Company name | Highlighting behaviour |
|--------|--------|--------|
| Chandika | Chandika Textiles | Highlight Chandika |
| chandika | Chandika Textiles | Case-insensitive highlight |
| Chandka | Chandika Textiles | Approximate match indicator |
| Pvt Ltd | Private Limited | Highlight normalized equivalent words |
| Everline | Everline Foods Pvt Ltd | Highlight previous name |
| U63241 | U63241UP2023PTC100000 | Highlight company number |

## 6.16 Create the highlighting utility

**File location\:** `src/utils/highlight.ts`

```typescript

export interface HighlightPart {
  text: string;
  matched: boolean;
}

const ABBREVIATIONS: Record<string, string[]> = {
  pvt: ["pvt", "private"],
  private: ["private", "pvt"],

  ltd: ["ltd", "limited"],
  limited: ["limited", "ltd"],

  co: ["co", "company"],
  company: ["company", "co"],

  corp: ["corp", "corporation"],
  corporation: ["corporation", "corp"],
};

function escapeRegex(value: string): string {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

export function getHighlightParts(
  text: string,
  query: string
): HighlightPart[] {

  const cleanQuery = query.trim();

  if (
    !text ||
    !cleanQuery ||
    cleanQuery.length > 150
  ) {
    return [
      {
        text,
        matched: false,
      },
    ];
  }

  const tokens =
    cleanQuery.match(/[a-zA-Z0-9]+/g) ?? [];

  const patterns = new Set<string>();

  // Match the complete literal query.

  patterns.add(
    escapeRegex(cleanQuery)
  );

  for (const token of tokens) {

    const normalizedToken =
      token.toLowerCase();

    const equivalents =
      ABBREVIATIONS[normalizedToken];

    if (equivalents) {

      for (const equivalent of equivalents) {

        patterns.add(
          `\\b${escapeRegex(equivalent)}\\b`
        );

      }

    } else if (token.length >= 2) {

      patterns.add(
        escapeRegex(token)
      );

    }
  }

  const pattern = Array.from(patterns)
    .sort((a, b) => b.length - a.length)
    .join("|");

  const regex = new RegExp(pattern, "gi");

  const parts: HighlightPart[] = [];

  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {

    const index = match.index ?? 0;

    if (index > lastIndex) {

      parts.push({
        text: text.slice(lastIndex, index),
        matched: false,
      });

    }

    parts.push({
      text: match[0],
      matched: true,
    });

    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {

    parts.push({
      text: text.slice(lastIndex),
      matched: false,
    });

  }

  return parts;
}
```

## 6.17 Understand the highlighting algorithm

Consider this example\:

```typescript
getHighlightParts(
  "Chandika Textiles Private Limited",
  "Chandika"
);
```

The function returns\:

```typescript
[
  {
    text: "Chandika",
    matched: true
  },
  {
    text: " Textiles Private Limited",
    matched: false
  }
]
```

Original company name

**Chandika Textiles Private Limited**

Split into matching and nonmatching segments

Chandika

Textiles Private Limited

matched: true

matched: false

React renders the matched segment using a mark element

Chandika Textiles Private Limited

### Why escape regular expressions?

Some characters have special meanings in regular expressions.

For example, `.` means any character, while `*` means repetition.

If a user enters these characters, we want to treat them as literal search input rather than executable regular expression syntax.

The `escapeRegex()` function prevents these characters from changing the intended matching behaviour.

### Security consideration

We will not use React's `dangerouslySetInnerHTML` to render highlighted text.

Instead, we will render individual text segments using React elements. React escapes text values by default, helping prevent HTML injection through company names or search queries.

---

## 6.18 Create the highlighted text component

**File location\:** `src/components/HighlightedText.tsx`

```tsx

import {
  getHighlightParts,
} from "../utils/highlight";

interface HighlightedTextProps {
  text: string;
  query: string;
}

export default function HighlightedText({
  text,
  query,
}: HighlightedTextProps) {

  const parts = getHighlightParts(
    text,
    query
  );

  let offset = 0;

  return (
    <>
      {parts.map(part => {

        const key = offset;

        offset += part.text.length;

        return part.matched ? (

          <mark
            key={key}
            className="search-highlight"
          >
            {part.text}
          </mark>

        ) : (

          <span key={key}>
            {part.text}
          </span>

        );

      })}
    </>
  );
}
```

This component has one responsibility: displaying text with matching segments highlighted.

The matching logic remains in the utility function, which makes it independently testable.

This is another example of the **Single Responsibility Principle**\.

---

# Part E - Professional company cards

## 6.19 Create formatting utilities

Our existing company records contain raw values such as\:

```text
2023-07-22
14200000
```

Users should see\:

```text
22 Jul 2023
₹1,42,00,000
```

**File location\:** `src/utils/formatters.ts`

```typescript

const currencyFormatter =
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const dateFormatter =
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function formatCurrency(
  amount: number
): string {

  return currencyFormatter.format(amount);
}

export function formatDate(
  value: string
): string {

  return dateFormatter.format(
    new Date(`${value}T00:00:00Z`)
  );
}
```

### Interactive formatting demonstration

Raw paid-up capital

[Input value unavailable]

Formatted Indian currency

---

Incorporation date

[Date picker value unavailable]

Formatted incorporation date

We are using the browser's built-in internationalization API instead of manually inserting commas and formatting dates.

We also explicitly use UTC when displaying incorporation dates so that timezone differences do not accidentally change the displayed calendar date.

The original dataset values remain unchanged. Formatting only affects presentation.

---

## 6.20 Redesign the CompanyCard component

**File location\:** `src/components/CompanyCard.tsx`

Replace the entire file.

```tsx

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

export default function CompanyCard({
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
      aria-label={company.name}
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

            <h3 className="company-name">

              <HighlightedText
                text={company.name}
                query={query}
              />

            </h3>

            <p className="company-number">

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
```

### Expected company card design

**Chandika Textiles Private Limited**

U63241UP2023PTC100000

● Strike Off

Company name match

---

Registration state

Uttar Pradesh

Incorporated

22 Jul 2023

Paid-up capital

₹1,42,00,000

**Quillon Agro India Private Limited**

U91543WB1991PTC100411

● Active

Formerly: Everline Foods Pvt Ltd

Previous name match

---

Registration state

West Bengal

Incorporated

04 Oct 1991

Paid-up capital

₹4,74,00,000

### Why are we using `dl`, `dt` and `dd`?

These are semantic HTML elements.

| Element | Meaning |
|--------|--------|
| `dl` | Description list |
| `dt` | Description term |
| `dd` | Description details |

A company card contains attributes and their associated values. A description list expresses this relationship more accurately than a collection of generic div elements.

Semantic HTML improves the structure of the application for assistive technologies.

### Why are we not displaying relevance scores?

Our hybrid relevance score is an internal ranking value.

Displaying something like `95% confidence` could mislead users into thinking that the search engine has calculated a statistically calibrated probability.

Instead, we display meaningful labels such as Company name match, Previous name match and Approximate match.

---

# Part F - Loading experience

## 6.21 What is skeleton loading?

Skeleton loading displays temporary placeholders that resemble the final content while data is being loaded.

Traditional loading

Loading...

Skeleton loading

---

Skeletons do not make the network request faster. They improve perceived loading performance and give users an idea of the content that will appear.

## 6.22 Create the skeleton component

**File location\:** `src/components/CompanyCardSkeleton.tsx`

```tsx

export default function CompanyCardSkeleton() {

  return (

    <article
      className="company-card skeleton-card"
      aria-hidden="true"
    >

      <div className="skeleton-header">

        <div className="skeleton skeleton-icon" />

        <div className="skeleton-title-group">

          <div className="skeleton skeleton-title" />

          <div className="skeleton skeleton-number" />

        </div>

        <div className="skeleton skeleton-status" />

      </div>

      <div className="skeleton skeleton-match" />

      <div className="skeleton-details">

        {[0, 1, 2].map(index => (

          <div key={index}>

            <div className="skeleton skeleton-label" />

            <div className="skeleton skeleton-value" />

          </div>

        ))}

      </div>

    </article>

  );
}
```

The placeholders are hidden from screen readers using `aria-hidden`\. We will provide a separate accessible loading message in `App.tsx`\.

---

# Part G - Integrate the new interface

## 6.23 Update App.tsx

Unlike Step 5, we do not need to replace the entire application file.

Our search engine, filtering hooks, sorting logic, event handlers and error recovery already work. We should preserve them.

**File location\:** `src/App.tsx`

### Modification 1 - Add imports

Add these imports alongside your existing imports.

```tsx
import PageHeader from "./components/PageHeader";

import DirectoryStats from "./components/DirectoryStats";

import CompanyCardSkeleton from "./components/CompanyCardSkeleton";
```

### Modification 2 - Replace the loading block

Find the existing `if (loading)` block and replace it.

```tsx

if (loading) {

  return (

    <>
      <PageHeader />

      <main
        className="container"
        aria-busy="true"
      >

        <section className="hero">

          <p className="eyebrow">
            Company intelligence
          </p>

          <h1>Find the right company.</h1>

          <p role="status">
            Loading company directory...
          </p>

        </section>

        <div className="company-list">

          {[0, 1, 2].map(index => (

            <CompanyCardSkeleton key={index} />

          ))}

        </div>

      </main>

    </>

  );
}
```

### Modification 3 - Replace the dataset error block

Find the existing `if (error)` block and replace it.

```tsx

if (error) {

  return (

    <>
      <PageHeader />

      <main className="container">

        <section className="empty-state">

          <h1>Unable to load company data</h1>

          <p role="alert">{error}</p>

          <p>
            Please try loading the directory again.
          </p>

          <button
            type="button"
            onClick={() => setAttempt(a => a + 1)}
          >
            Try again
          </button>

        </section>

      </main>
    </>

  );
}
```

### Modification 4 - Replace the main application return block

Find the final `return` statement inside your `App` function.

Replace only that return block with the following code. Keep all the hooks, state variables, calculated values and event handlers from Step 5.

```tsx

return (

  <>
    <PageHeader />

    <main className="container">

      <section className="hero">

        <p className="eyebrow">
          Company intelligence
        </p>

        <h1>Find the right company.</h1>

        <p className="hero-description">
          Search registered companies by name,
          previous name or company number.
          Refine your results using state and
          company status.
        </p>

      </section>

      <DirectoryStats companies={companies} />

      <section
        className="search-panel"
        aria-label="Search and filter companies"
      >

        <h2>Search companies</h2>

        <SearchBar
          query={query}
          onChange={handleQueryChange}
          onClear={handleClearSearch}
          isQueryTooLong={isQueryTooLong}
        />

        <p className="search-help">
          Supports company names, previous names,
          company numbers and spelling variations.
        </p>

        <FilterBar
          filters={filters}
          facets={facets}
          activeFilterCount={activeFilterCount}
          hasCustomSort={hasCustomSort}
          onStateChange={handleStateChange}
          onStatusChange={handleStatusChange}
          onSortChange={handleSortChange}
          onReset={handleResetFilters}
          disabled={isQueryTooLong}
        />

        <ActiveFilters
          filters={filters}
          onRemoveState={() =>
            handleStateChange("all")
          }
          onRemoveStatus={() =>
            handleStatusChange("all")
          }
          onReset={handleResetFilters}
        />

      </section>

      <section
        className="results-section"
        aria-labelledby="results-title"
      >

        <div className="results-toolbar">

          <div className="results-header">

            <h2 id="results-title">
              {isEmptyQuery && !hasActiveFilters
                ? "Browse companies"
                : "Company results"}
            </h2>

            <div role="status">

              {isQueryTooLong ? (

                <p className="validation-message">
                  Search input is too long
                </p>

              ) : (

                <p>

                  <strong>
                    {results.length}
                  </strong>

                  {" "}

                  {results.length === 1
                    ? "company"
                    : "companies"}

                  {" "}

                  {isEmptyQuery && !hasActiveFilters
                    ? "available"
                    : "found"}

                </p>

              )}

              {!isQueryTooLong &&
                hasActiveFilters && (

                <p className="filter-summary">

                  Showing {results.length} of{" "}
                  {totalSearchResults} matching
                  companies after filtering.

                </p>

              )}

            </div>

          </div>

          {(query.length > 0 ||
            hasActiveFilters ||
            hasCustomSort) && (

            <button
              type="button"
              className="reset-all-button"
              onClick={handleResetAll}
            >
              Reset all
            </button>

          )}

        </div>

        {!isQueryTooLong &&
          hasOnlyFuzzyMatches &&
          suggestedName && (

            <SearchSuggestion
              suggestion={suggestedName}
              onSelect={handleQueryChange}
            />

          )}

        {!isQueryTooLong &&
          !hasOnlyFuzzyMatches &&
          fuzzyMatchCount > 0 && (

            <p className="similar-results-note">

              Includes {fuzzyMatchCount} similar
              company{" "}

              {fuzzyMatchCount === 1
                ? "match"
                : "matches"}.

            </p>

          )}

        {isQueryTooLong ? (

          <EmptyState
            query={query}
            isQueryTooLong={true}
            onClear={handleClearSearch}
          />

        ) : hasFilteredOutResults ? (

          <FilteredEmptyState
            totalSearchResults={totalSearchResults}
            onResetFilters={handleResetFilters}
            onResetAll={handleResetAll}
          />

        ) : results.length === 0 ? (

          <EmptyState
            query={query}
            isQueryTooLong={false}
            onClear={handleResetAll}
          />

        ) : (

          <>

            <div className="company-list">

              {results
                .slice(0, visibleCount)
                .map(result => (

                  <CompanyCard
                    key={
                      result.company.company_number
                    }
                    result={result}
                    query={query}
                  />

                ))}

            </div>

            <div className="pagination">

              <p>
                Showing{" "}
                {Math.min(
                  visibleCount,
                  results.length
                )}
                {" "}of {results.length} companies
              </p>

              {visibleCount < results.length && (

                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount(
                      count => count + PAGE_SIZE
                    )
                  }
                >
                  Load more companies
                </button>

              )}

            </div>

          </>

        )}

      </section>

      <footer className="site-footer">

        <p>
          FileSure · Company Intelligence
        </p>

        <p>
          Demonstration directory using synthetic
          company records. Not an official company
          registry.
        </p>

      </footer>

    </main>
  </>

);
```

### Important change

Previously, we passed only the search result to the CompanyCard.

```tsx
<CompanyCard result={result} />
```

Now, we also pass the current search query.

```tsx
<CompanyCard
  result={result}
  query={query}
/>
```

The card needs this information to determine which text should be highlighted.

Notice that we did not modify the search service, Fuse.js index or filtering algorithms.

The presentation layer is being improved independently of the business logic.

---

# Part H - Complete application styling

## 6.24 Update App.css

**File location\:** `src/App.css`

Append the following CSS to the bottom of your existing file.

Keeping the previous CSS preserves the styling of components such as SearchBar, SearchSuggestion and ActiveFilters. These new rules override and extend the earlier design where necessary.

```css

/* ==============================
   Application layout
   ============================== */

#root {
  min-height: 100vh;
}

.container {
  width: 100%;
  max-width: var(--container-width);
  margin: 0 auto;
  padding: var(--space-10) var(--space-6);
}

/* ==============================
   Brand header
   ============================== */

.site-header {
  background: var(--color-brand);
  color: white;
}

.site-header-inner {
  max-width: var(--container-width);
  min-height: 76px;
  margin: 0 auto;
  padding: var(--space-3) var(--space-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.brand-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-lg);
  background: rgb(255 255 255 / 10%);
  color: #93c5fd;
  flex-shrink: 0;
}

.brand-name {
  display: block;
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -0.6px;
  line-height: 1.2;
}

.brand-tagline {
  display: block;
  font-size: var(--font-xs);
  color: #cbd5e1;
  margin-top: 3px;
}

.header-directory {
  font-size: var(--font-sm);
  color: #cbd5e1;
}

/* ==============================
   Hero section
   ============================== */

.hero {
  margin-bottom: var(--space-8);
}

.eyebrow {
  margin-bottom: var(--space-2);
  color: var(--color-primary);
  font-size: var(--font-xs);
  font-weight: 700;
  letter-spacing: 1.6px;
  text-transform: uppercase;
}

.hero h1 {
  margin: 0 0 var(--space-3);
  color: var(--color-brand);
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -1.3px;
}

.hero-description {
  max-width: 720px;
  margin-bottom: 0;
  color: var(--color-text-secondary);
  line-height: 1.7;
}

/* ==============================
   Directory statistics
   ============================== */

.directory-stats {
  display: grid;
  grid-template-columns: repeat(
    3, minmax(0, 1fr)
  );
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.stat-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  min-width: 0;
  padding: var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.stat-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.stat-label {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: var(--font-sm);
}

.stat-value {
  margin: 2px 0 0;
  color: var(--color-brand);
  font-size: 27px;
  font-weight: 700;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

/* ==============================
   Search panel
   ============================== */

.search-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-8);
}

.search-panel h2 {
  margin: 0 0 var(--space-4);
  color: var(--color-brand);
  font-size: var(--font-xl);
  font-weight: 650;
}

.search-panel input[type="text"],
.search-panel input[type="search"] {
  min-width: 0;
  min-height: 48px;
  color: var(--color-text);
  background: var(--color-surface);
}

.search-panel input::placeholder {
  color: var(--color-text-muted);
}

.search-help {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: var(--font-xs);
}

.filter-panel {
  border-top-color: var(--color-border);
}

.filter-field select {
  border-color: var(--color-border-strong);
  border-radius: var(--radius-md);
  color: var(--color-text);
  background: var(--color-surface);
}

.filter-field select:hover:not(:disabled) {
  border-color: var(--color-primary);
}

/* ==============================
   Results toolbar
   ============================== */

.results-section {
  min-width: 0;
}

.results-toolbar {
  margin-bottom: var(--space-5);
}

.results-header h2 {
  font-size: var(--font-xl);
  color: var(--color-brand);
  font-weight: 700;
  margin-bottom: var(--space-1);
}

.results-header p {
  font-size: var(--font-sm);
  color: var(--color-text-secondary);
}

.results-header strong {
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
}

.results-header .validation-message {
  color: var(--color-danger-text);
  font-weight: 600;
}

.reset-all-button {
  min-height: 40px;
  color: var(--color-primary);
  border-color: var(--color-border);
  border-radius: var(--radius-md);
  font-weight: 600;
}

.reset-all-button:hover {
  background: var(--color-primary-light);
}

.similar-results-note {
  padding: var(--space-3) var(--space-4);
  background: var(--color-primary-light);
  color: var(--color-info-text);
  border-radius: var(--radius-md);
  font-size: var(--font-sm);
}

/* ==============================
   Company cards
   ============================== */

.company-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

.company-card {
  min-width: 0;
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow-wrap: anywhere;
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.company-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}

.company-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.company-identity {
  display: flex;
  align-items: flex-start;
  flex: 1 1 280px;
  min-width: 0;
  gap: var(--space-3);
}

.company-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-lg);
  background: var(--color-primary-light);
  color: var(--color-primary);
  flex-shrink: 0;
}

.company-title-group {
  min-width: 0;
}

.company-card .company-name {
  margin: 0 0 var(--space-1);
  color: var(--color-brand);
  font-size: var(--font-lg);
  font-weight: 650;
  line-height: 1.45;
}

.company-card .company-number {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

/* ==============================
   Status indicators
   ============================== */

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: var(--radius-full);
  font-size: var(--font-xs);
  font-weight: 650;
  white-space: nowrap;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

.status-active {
  color: var(--color-success-text);
  background: var(--color-success-bg);
}

.status-strike-off {
  color: var(--color-danger-text);
  background: var(--color-danger-bg);
}

.status-amalgamated {
  color: var(--color-info-text);
  background: var(--color-info-bg);
}

.status-liquidation {
  color: var(--color-warning-text);
  background: var(--color-warning-bg);
}

/* ==============================
   Search match information
   ============================== */

.previous-name {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  margin-top: var(--space-4);
  color: var(--color-text-secondary);
  font-size: var(--font-sm);
}

.previous-name svg {
  margin-top: 3px;
  flex-shrink: 0;
}

.match-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: var(--space-3);
  padding: 4px 9px;
  border-radius: var(--radius-sm);
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: var(--font-xs);
  font-weight: 500;
}

.search-highlight {
  background: var(--color-highlight);
  color: var(--color-highlight-text);
  border-radius: 3px;
  padding: 0 1px;
}

/* ==============================
   Company metadata
   ============================== */

.company-details {
  display: grid;
  grid-template-columns: repeat(
    3, minmax(0, 1fr)
  );
  gap: var(--space-4);
  margin: var(--space-5) 0 0;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.company-detail {
  min-width: 0;
}

.company-detail dt {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: var(--space-1);
  color: var(--color-text-muted);
  font-size: var(--font-xs);
  font-weight: 500;
}

.company-detail dt svg {
  flex-shrink: 0;
}

.company-detail dd {
  margin: 0;
  color: var(--color-text);
  font-size: var(--font-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* ==============================
   Empty states and pagination
   ============================== */

.empty-state {
  padding: var(--space-12) var(--space-6);
  text-align: center;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.empty-state > svg {
  color: var(--color-text-muted);
  margin-bottom: var(--space-4);
}

.empty-state h1,
.empty-state h2 {
  color: var(--color-brand);
  font-size: var(--font-xl);
}

.empty-state p {
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}

.empty-state button,
.pagination button {
  min-height: 44px;
  padding: 10px 20px;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: white;
  font-size: var(--font-sm);
  font-weight: 600;
}

.empty-state button:hover,
.pagination button:hover {
  background: var(--color-primary-hover);
}

.empty-state .secondary-action {
  background: white;
  color: var(--color-primary);
  border-color: var(--color-border-strong);
}

.empty-state .secondary-action:hover {
  background: var(--color-primary-light);
}

.pagination {
  margin-top: var(--space-8);
  text-align: center;
}

.pagination p {
  color: var(--color-text-secondary);
  font-size: var(--font-sm);
}

/* ==============================
   Skeleton loading
   ============================== */

.skeleton {
  border-radius: var(--radius-sm);
  background: linear-gradient(
    90deg,
    #e2e8f0 25%,
    #f1f5f9 50%,
    #e2e8f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s infinite linear;
}

@keyframes skeleton-shimmer {
  from {
    background-position: 200% 0;
  }

  to {
    background-position: -200% 0;
  }
}

.skeleton-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}

.skeleton-icon {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
}

.skeleton-title-group {
  flex: 1;
  min-width: 0;
}

.skeleton-title {
  width: 85%;
  height: 19px;
  margin-bottom: 9px;
}

.skeleton-number {
  width: 65%;
  height: 12px;
}

.skeleton-status {
  width: 75px;
  height: 24px;
  border-radius: var(--radius-full);
}

.skeleton-match {
  width: 140px;
  max-width: 100%;
  height: 20px;
  margin-top: var(--space-4);
}

.skeleton-details {
  display: grid;
  grid-template-columns: repeat(
    3, minmax(0, 1fr)
  );
  gap: var(--space-4);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-5);
  padding-top: var(--space-4);
}

.skeleton-label {
  width: 65%;
  height: 11px;
  margin-bottom: var(--space-2);
}

.skeleton-value {
  width: 90%;
  height: 16px;
}

/* ==============================
   Footer
   ============================== */

.site-footer {
  margin-top: var(--space-12);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--font-xs);
  text-align: center;
}

.site-footer p {
  margin: 4px 0;
}

/* ==============================
   Basic responsive layout
   ============================== */

@media (max-width: 768px) {

  .container {
    padding: var(--space-6) var(--space-4);
  }

  .site-header-inner {
    padding: var(--space-3) var(--space-4);
  }

  .directory-stats {
    gap: var(--space-3);
  }

  .stat-card {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    padding: var(--space-3);
  }

  .stat-value {
    font-size: 23px;
  }

  .company-card,
  .search-panel {
    padding: var(--space-4);
  }

  .company-details {
    grid-template-columns: repeat(
      2, minmax(0, 1fr)
    );
  }
}

@media (max-width: 480px) {

  .header-directory {
    display: none;
  }

  .directory-stats {
    grid-template-columns: 1fr;
  }

  .stat-card {
    flex-direction: row;
    align-items: center;
  }

  .company-identity {
    flex-basis: 100%;
  }

  .company-details,
  .skeleton-details {
    grid-template-columns: 1fr;
  }

  .company-card .company-name {
    font-size: 16px;
  }

  .company-card .company-number {
    font-size: 12px;
  }

  .skeleton-status {
    display: none;
  }

  .empty-state {
    padding: var(--space-8) var(--space-4);
  }
}
```

---

## 6.25 Understand microinteractions

Microinteractions are small visual responses that communicate what is happening in the application.

For FileSure, these include button hover effects, keyboard focus indicators, highlighted search matches, loading placeholders and subtle card elevation.

- Default
- Hover
- Focus
- Disabled
Current selection unavailable.

Load more companies

We use subtle transitions rather than large movements or unnecessary animations.

Company cards themselves are informational and are not clickable. Their hover styling is only a subtle visual emphasis, and we do not give them a pointer cursor.

---

# Part I - Automated testing

## 6.26 Create utility tests

Our existing 41 automated tests protect the search and filtering logic.

Now, we will add 12 automated tests for search highlighting and data formatting.

**File location\:** `src/tests/uiUtils.test.ts`

```typescript

import {
  describe,
  it,
  expect,
} from "vitest";

import {
  getHighlightParts,
} from "../utils/highlight";

import {
  formatCurrency,
  formatDate,
} from "../utils/formatters";

describe("Search highlighting", () => {

  it("highlights an exact text match", () => {

    expect(
      getHighlightParts(
        "Chandika Textiles",
        "Chandika"
      )
    ).toEqual([
      {
        text: "Chandika",
        matched: true,
      },
      {
        text: " Textiles",
        matched: false,
      },
    ]);

  });

  it("supports case-insensitive matching", () => {

    const parts = getHighlightParts(
      "Chandika Textiles",
      "CHANDIKA"
    );

    expect(parts[0]).toEqual({
      text: "Chandika",
      matched: true,
    });

  });

  it("does not highlight an empty query", () => {

    expect(
      getHighlightParts("Chandika", "")
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("does not highlight whitespace-only input", () => {

    expect(
      getHighlightParts("Chandika", "   ")
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("preserves text when there is no match", () => {

    expect(
      getHighlightParts(
        "Chandika",
        "xyz123random"
      )
    ).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("supports abbreviation equivalents", () => {

    const parts = getHighlightParts(
      "Chandika Private Limited",
      "Pvt Ltd"
    );

    expect(
      parts
        .filter(part => part.matched)
        .map(part => part.text)
    ).toEqual([
      "Private",
      "Limited",
    ]);

  });

  it("highlights company numbers", () => {

    const parts = getHighlightParts(
      "U63241UP2023PTC100000",
      "u63241"
    );

    expect(parts[0]).toEqual({
      text: "U63241",
      matched: true,
    });

  });

  it("treats regex characters as literal text", () => {

    const parts = getHighlightParts(
      "A.B Company",
      "."
    );

    expect(
      parts.filter(part => part.matched)
    ).toEqual([
      {
        text: ".",
        matched: true,
      },
    ]);

  });

  it("does not highlight excessively long queries", () => {

    const parts = getHighlightParts(
      "Chandika",
      "a".repeat(151)
    );

    expect(parts).toEqual([
      {
        text: "Chandika",
        matched: false,
      },
    ]);

  });

  it("preserves the original text after segmentation", () => {

    const original =
      "Chandika Textiles Private Limited";

    const parts = getHighlightParts(
      original,
      "Textiles Pvt Ltd"
    );

    expect(
      parts.map(part => part.text).join("")
    ).toBe(original);

  });

});

describe("Display formatting", () => {

  it("formats currency using Indian grouping", () => {

    expect(
      formatCurrency(14200000)
    ).toBe("₹1,42,00,000");

  });

  it("formats incorporation dates consistently", () => {

    expect(
      formatDate("2023-07-22")
    ).toBe("22 Jul 2023");

  });

});
```

### Why test UI utilities?

A visual feature can still contain algorithmic errors.

For example, an incorrect highlighting algorithm might remove characters from a company name, highlight unrelated text or crash when the user enters special characters.

Unit testing helps prevent these problems.

---

## 6.27 Run the quality checks

Execute the following commands individually.

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run test
```

```bash
npm run dev
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com)\.

### Expected automated test results

Expected terminal output

✓ src/tests/searchService.test.ts (21 tests)

✓ src/tests/filterService.test.ts (20 tests)

✓ src/tests/uiUtils.test.ts (12 tests)

---

Test Files   3 passed (3)

Tests        53 passed (53)

This is the expected result if you have retained the previous 41 tests. It is not an actual test execution result.

Search tests

# 21

Filter tests

# 20

UI utility tests

# 12

---

# Part J - Manual UI/UX testing

## 6.28 Test the loading skeleton

Because our CSV contains only 600 companies, the loading state might disappear too quickly for you to see it.

You can simulate a slow network using Chrome DevTools.

1. Open FileSure in Chrome.
2. Press `F12` to open Developer Tools.
3. Select the Network tab.
4. Enable Disable cache while DevTools is open.
5. Change the network throttling setting to a slow connection such as Slow 4G or 3G, depending on your Chrome version.
6. Reload the application and observe the skeleton cards.
7. Restore the network setting to No throttling after testing.

The application should display skeleton placeholders while loading and replace them with real company cards when the dataset is available.

## 6.29 Test search highlighting

Use these search queries individually.

## 6.30 Comprehensive UI testing checklist

**Step 6 manual quality assurance**

/ passed

---

# Part K - UI/UX evaluation

## 6.31 Compare the application before and after Step 6

**Before - Functional prototype**

Functional search with basic visual organization.

**After - Enterprise design**

Consistent branding, status indicators and information hierarchy.

These are illustrative comparisons of our design direction, rather than screenshots or measured usability results.

## 6.32 How professional developers evaluate UI/UX

| Principle | FileSure implementation |
|--------|--------|
| Consistency | Shared design tokens |
| Readability | Typography hierarchy |
| Discoverability | Prominent search and filter controls |
| Feedback | Match indicators and loading skeletons |
| Error recovery | Context-specific empty states |
| Accessibility | Semantic HTML and focus indicators |
| Transparency | Synthetic dataset disclosure |
| Maintainability | Reusable components |
| Performance | No additional UI library |
| Data integrity | Original company values remain unchanged |

---

# Part L - Interview preparation

## 6.33 Important interview questions

**Q1. What is a design system?**

A design system is a collection of reusable visual standards, components and patterns. I implemented a design system in FileSure using CSS design tokens for colors, typography, spacing, border radius and elevation.

**Q2. What is the difference between UI and UX?**

UI refers to the visual and interactive elements of an application. UX refers to the overall experience users have while accomplishing their goals. In FileSure, status indicators and company cards are UI elements, while helpful error recovery and intuitive searching contribute to UX.

**Q3. Why did you use CSS variables?**

CSS variables provide a centralized source for reusable design values. They improve consistency and maintainability because visual changes can be made without modifying every individual component.

**Q4. How did you implement search highlighting?**

I created a utility that identifies case-insensitive matching text using escaped regular expressions and abbreviation equivalents. It returns matching and nonmatching segments, which React renders using semantic mark elements.

**Q5. How did you prevent HTML injection during highlighting?**

I avoided rendering dynamically generated HTML. Instead, I used React text nodes and mark elements, allowing React to escape text content by default.

**Q6. What is skeleton loading?**

Skeleton loading displays temporary placeholders that resemble the final interface while data is being retrieved. It improves perceived performance without necessarily reducing actual loading time.

**Q7. How did you make status indicators accessible?**

I used readable status labels alongside semantic colors. Users do not need to distinguish colors to understand a company's recorded status.

**Q8. Why did you separate formatting logic into utility functions?**

Formatting is a reusable responsibility. Separating it from the components reduces duplication and allows independent unit testing.

**Q9. How did you handle Indian currency formatting?**

I used the built-in `Intl.NumberFormat` API with the `en-IN` locale and INR currency configuration.

**Q10. How did you redesign the application without breaking the search engine?**

I maintained separation between the presentation layer and business logic. The search service, indexing, filtering and sorting remained unchanged while I introduced reusable presentation components and a centralized design system.

---

## 6.34 Knowledge assessment

**Step 6 knowledge test**

10 questions

[Check answers]

---

# Part M - Save the development milestone

## 6.35 Commit your changes

After all quality checks pass, execute\:

```bash
git add .
```

```bash
git commit -m "feat: implement enterprise UI design system and search highlighting"
```

Verify the development history.

```bash
git log --oneline
```

---

# Senior developer review

## FileSure development roadmap

**Development roadmap**

# 60%

Stage 6 of 10. Completion is subject to your local verification.

## Design decisions and current limitations

As your development mentor, I made the following design decisions without explicit guidance from you.

| Decision | Selected approach |
|--------|--------|
| Visual theme | Light enterprise theme |
| Brand identity | Navy blue with shield icon |
| Typography | System font stack |
| UI framework | Custom CSS |
| Company layout | Full-width information cards |
| Capital display | Full Indian currency format |
| Date display | Day, abbreviated month and year |
| Status colors | Green, red, blue and amber |
| Directory statistics | Calculated from the full dataset |
| Loading experience | Animated skeleton cards |
| Highlighting | Literal and abbreviation-aware |
| Relevance scores | Internal only |
| Dark mode | Not introduced at this stage |

The following limitations should also be understood\:

- Fuzzy matching still works, but the highlighting utility does not identify individual misspelled character positions using Fuse.js match indices. It highlights literal and supported abbreviation matches and uses an approximate match label for fuzzy results.
- The highlighting utility has its own abbreviation mapping. We should consolidate it with the search normalization rules during our later code review to avoid inconsistent behaviour.
- The 150-character highlighting limit follows our earlier search limit. We should eventually centralize this configuration.
- The existing CSS is retained to minimize integration problems. Some older styling rules may become redundant and will need cleanup.
- We have introduced basic responsive styling and accessibility improvements, but have not yet performed a comprehensive WCAG accessibility audit.
- The Step 4 fuzzy result limit remains unchanged.
- I have not executed the React application or automated tests on your computer. The implementation assumes that you retained the component interfaces and SearchResult structure from Step 5.

---

## Step 6 completion checklist

**Step 6 implementation progress**

/

# %

[Continue to Step 7]

---

# Coming next - Step 7: Responsive Design and Accessibility

A professional application must work for users across different devices and abilities.

Desktop, tablet and mobile responsive layouts

In Step 7, we will concentrate on mobile-first layouts, WCAG 2.2 AA principles, keyboard navigation, screen reader compatibility, touch targets, color contrast testing, responsive breakpoints and accessibility auditing using browser developer tools.

**Complete Step 6 and verify all 53 automated tests before proceeding.** By the end of Step 7, our goal is to make FileSure not only functional and visually professional, but also comfortable to use across different screen sizes and accessibility needs.

## Prompt:
12/28/2026, 2:12:51 PM

Step 6 completed successfully. Teach me Step 7: Advanced responsive design and accessibility for FileSure, including mobile-first design, responsive layouts, WCAG guidelines, keyboard navigation, screen reader support, ARIA attributes, color contrast and accessibility testing.

## Response:
12/28/2026, 2:15:14 PM · gpt-6-2

# Step 7 - Advanced Responsive Design and Accessibility

(Step 6 completed)

Stage 7 of 10

We have successfully completed the first six stages of FileSure, including the search engine, fuzzy matching, advanced filtering, sorting, design system, company cards and search highlighting.

Today, we are going to make FileSure usable across different devices and accessible to people with different abilities.

A professional software engineer should never assume that every user has a large monitor, a mouse, perfect eyesight or the ability to interact with a website in the same way.

Our target is to work towards **WCAG 2.2 Level AA accessibility** while maintaining the enterprise-grade design we developed in Step 6.

## 7.1 Learning objectives

| Concept | What you will learn |
|--------|--------|
| Mobile-first design | Designing for smaller screens first |
| Responsive layouts | Adapting to different screen sizes |
| CSS breakpoints | Applying styles based on viewport width |
| Fluid typography | Automatically scaling text |
| WCAG 2.2 | International accessibility guidelines |
| Keyboard navigation | Using FileSure without a mouse |
| Screen readers | Making content understandable through speech |
| ARIA attributes | Communicating interface semantics |
| Focus management | Managing keyboard focus dynamically |
| Color contrast | Ensuring text remains readable |
| Touch targets | Making controls comfortable to tap |
| Accessibility testing | Identifying accessibility violations |

## 7.2 Our target responsive design

Illustrative FileSure layouts across desktop, tablet and mobile devices.

All three layouts will provide the same search, filtering, sorting and company information. Only the arrangement of the interface will change.

---

# Part A - Responsive design fundamentals

## 7.3 What is responsive web design?

Responsive web design is an approach in which a website automatically adapts its layout to the available screen space.

Imagine a user accessing FileSure from a 1440px desktop monitor, a 768px tablet or a 375px smartphone.

If we assign fixed widths to every component, the mobile user might need to scroll horizontally just to read a company name.

Responsive design solves this using flexible widths, CSS Grid, Flexbox, relative units and media queries.

## 7.4 Mobile-first vs desktop-first design

| Mobile-first | Desktop-first |
|--------|--------|
| Starts with small screens | Starts with large screens |
| Adds complexity as space increases | Removes complexity as space decreases |
| Uses primarily `min-width` queries | Uses primarily `max-width` queries |
| Prioritizes essential content | Often begins with richer layouts |

In Step 6, we used primarily desktop-first styling. Today, we will refactor the responsive layout into a mobile-first approach.

```css
/* Mobile layout by default */

.company-details {
  display: grid;
  grid-template-columns: 1fr;
}

/* Tablet and larger screens */

@media (min-width: 640px) {
  .company-details {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop screens */

@media (min-width: 1024px) {
  .company-details {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## 7.5 Interactive responsive layout demonstration

Adjust the viewport width to understand how CSS breakpoints change the FileSure layout.

Viewport width

# px

> **Slider**
>
> Current value unavailable.
>
> **Range:** 320 to 1440
>
> **Step:** 1
>
> **Scale labels:** 320 - 320 · 640 - 640 · 1024 - 1024 · 1440 - 1440

---

Current layout

**FileSure**

**Find the right company.**

Search companies

Company results

Chandika Textiles Private Limited

U63241UP2023PTC100000

● Strike Off

---

| Statistics columns |  |
|--------|--------|
| Filter columns |  |
| Company metadata columns |  |

Scaled layout demonstration, not an actual browser viewport.

## 7.6 FileSure breakpoint system

| Device category | Width | Layout |
|--------|--------|--------|
| Small mobile | 320-479px | Single column |
| Large mobile | 480-639px | Single column |
| Tablet | 640-1023px | Two-column filters and metadata |
| Desktop | 1024-1439px | Three-column filters and metadata |
| Large desktop | 1440px+ | Centered, maximum-width container |

These breakpoints are design choices based on our application's content, not mandatory industry standards.

---

# Part B - Accessibility fundamentals

## 7.7 What is web accessibility?

Web accessibility means designing and developing websites so that people with disabilities can perceive, understand, navigate and interact with them.

Consider the following FileSure users\:

| User | Accessibility requirement |
|--------|--------|
| Blind user | Screen reader compatibility |
| User with low vision | Text scaling and sufficient contrast |
| Color-blind user | Status labels in addition to colors |
| User with motor impairment | Keyboard navigation and large controls |
| User with motion sensitivity | Reduced animation |
| User with cognitive difficulties | Clear instructions and error messages |

Accessibility also benefits ordinary users, such as someone using a smartphone outdoors or navigating with a broken mouse.

## 7.8 Understanding WCAG

WCAG stands for Web Content Accessibility Guidelines, developed by the World Wide Web Consortium (W3C).

WCAG is organized around four principles known as **POUR**\.

## P - Perceivable

Users must be able to perceive information.

FileSure: readable text, color contrast and meaningful status labels.

## O - Operable

Users must be able to operate the interface.

FileSure: keyboard controls, visible focus and touch targets.

## U - Understandable

Information and controls must be understandable.

FileSure: clear search labels, predictable filtering and error recovery.

## R - Robust

Content must work with assistive technologies.

FileSure: semantic HTML, accessible names and appropriate ARIA attributes.

### WCAG conformance levels

| Level | Meaning |
|--------|--------|
| A | Foundational accessibility requirements |
| AA | Common accessibility conformance target |
| AAA | More demanding accessibility requirements |

Our target is Level AA, which requires satisfying applicable Level A and Level AA success criteria.

Official reference: [w3.org](https://www.w3.org/TR/WCAG22/?utm_source=chatgpt.com)

## 7.9 Important WCAG requirements for FileSure

| Success criterion | Level | Requirement |
|--------|--------|--------|
| 1.3.1 Info and Relationships | A | Semantic structure |
| 1.4.1 Use of Color | A | Do not rely on color alone |
| 1.4.3 Contrast Minimum | AA | Sufficient text contrast |
| 1.4.4 Resize Text | AA | Support 200% text resizing |
| 1.4.10 Reflow | AA | Support narrow viewports |
| 1.4.11 Non-text Contrast | AA | Visible control boundaries and states |
| 2.1.1 Keyboard | A | Keyboard-operable functionality |
| 2.1.2 No Keyboard Trap | A | Users can navigate away |
| 2.4.1 Bypass Blocks | A | Skip repeated content |
| 2.4.7 Focus Visible | AA | Visible keyboard focus |
| 2.4.11 Focus Not Obscured | AA | Focused controls remain at least partially visible |
| 2.5.8 Target Size Minimum | AA | 24×24 CSS pixels, subject to exceptions |
| 3.3.2 Labels or Instructions | A | Understandable input labels |
| 4.1.2 Name, Role, Value | A | Accessible control semantics |
| 4.1.3 Status Messages | AA | Announce dynamic status changes |

Although WCAG 2.2 AA generally requires a minimum target size of 24×24 CSS pixels with certain exceptions, we will aim for **44×44 pixels or larger** for FileSure's main interactive controls.

---

# Part C - Implement mobile-first responsive layouts

## 7.10 Update the project structure

We will introduce dedicated responsive and accessibility styles, an accessible search announcement component and a reusable debounce hook.

```text
src/
├── components/
│   ├── AccessibilityAnnouncer.tsx  [New]
│   ├── SkipLink.tsx                [New]
│   ├── SearchBar.tsx               [Modify]
│   ├── FilterBar.tsx               [Modify]
│   ├── CompanyCard.tsx             [Modify]
│   ├── EmptyState.tsx              [Modify]
│   └── ...
├── hooks/
│   ├── useDebouncedValue.ts        [New]
│   └── ...
├── styles/
│   ├── tokens.css
│   ├── responsive.css             [New]
│   └── accessibility.css          [New]
├── utils/
│   ├── contrast.ts                 [New]
│   └── ...
├── tests/
│   ├── accessibility.test.ts       [New]
│   └── ...
├── App.tsx                         [Modify]
├── App.css                         [Modify]
└── index.css                       [Modify]

index.html                          [Modify]
```

No additional runtime npm packages are required for this stage.

We will use browser accessibility tools for our initial accessibility audit.

## 7.11 Understand fixed, relative and fluid sizing

| CSS unit | Meaning | Example |
|--------|--------|--------|
| `px` | CSS pixel | `16px` |
| `%` | Relative to a containing dimension | `width: 100%` |
| `rem` | Relative to root font size | `1rem` |
| `em` | Relative to font size | `1.5em` |
| `vw` | Percentage of viewport width | `4vw` |
| `fr` | Fraction of available grid space | `1fr` |

For typography, we will prefer `rem` so that the interface can better respect users' font-size preferences.

For layouts, we will use flexible grid columns and percentage widths.

### Understanding CSS clamp()

```css
.hero h1 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
}
```

The `clamp()` function accepts three values\:

- Minimum: the smallest permitted value.
- Preferred: the fluid value.
- Maximum: the largest permitted value.

For better text scaling, our implementation will combine viewport-relative and root-relative units in the preferred value.

Fluid typography simulator (assuming a 16px root font)

Screen width

**px**

> **Slider**
>
> Current value unavailable.
>
> **Range:** 320 to 1440
>
> **Step:** 1

Calculated font size: px

`clamp(1.75rem, 1.25rem + 2vw, 2.5rem)`

---

## 7.12 Update typography tokens

**File location\:** `src/styles/tokens.css`

Find the existing typography variables and replace only the font-size variables.

```css
--font-xs: 0.75rem;
--font-sm: 0.875rem;
--font-base: 1rem;
--font-lg: 1.125rem;
--font-xl: 1.375rem;
--font-display: 2.25rem;
```

Add these additional variables inside `:root`\.

```css
/* Accessibility */

--focus-ring-color: #1d4ed8;
--focus-ring-width: 3px;
--focus-ring-offset: 3px;

--touch-target-size: 44px;
--color-control-border: #64748b;
```

Do not remove the remaining Step 6 design tokens.

## 7.13 Create the responsive stylesheet

**File location\:** `src/styles/responsive.css`

```css

/* ==============================
   Mobile-first base layout
   ============================== */

.container {
  width: 100%;
  max-width: var(--container-width);
  margin-inline: auto;
  padding: var(--space-6) var(--space-4);
}

.site-header-inner {
  padding: var(--space-3) var(--space-4);
  min-height: 64px;
}

.header-directory {
  display: none;
}

.brand {
  min-width: 0;
}

.brand-name {
  font-size: 1.375rem;
}

.hero h1 {
  font-size: clamp(
    1.75rem,
    1.25rem + 2vw,
    2.5rem
  );

  line-height: 1.2;
  overflow-wrap: anywhere;
}

.hero-description {
  font-size: 1rem;
  max-width: 65ch;
}

.directory-stats {
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-3);
}

.stat-card {
  flex-direction: row;
  align-items: center;
  padding: var(--space-4);
}

.stat-value {
  font-size: 1.5rem;
}

.search-panel,
.company-card {
  padding: var(--space-4);
  min-width: 0;
}

.search-input-wrapper {
  width: 100%;
  min-width: 0;
}

.search-input-wrapper input {
  width: 100%;
  min-width: 0;
  font-size: 1rem;
}

/* Filter controls */

.filter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

.filter-field {
  min-width: 0;
}

.filter-field select {
  width: 100%;
  max-width: 100%;
  min-height: var(--touch-target-size);
  font-size: 1rem;
}

/* Active filter chips */

.active-filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}

.active-filters > * {
  max-width: 100%;
  overflow-wrap: anywhere;
}

/* Results */

.results-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}

.results-header {
  min-width: 0;
  flex: 1 1 200px;
}

.company-card-header {
  flex-direction: column;
  align-items: flex-start;
}

.company-identity {
  flex: 0 1 auto;
  width: 100%;
  min-width: 0;
}

.company-card .company-name {
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.company-card .company-number {
  font-size: 0.8125rem;
  overflow-wrap: anywhere;
}

.company-details,
.skeleton-details {
  grid-template-columns: minmax(0, 1fr);
}

.company-detail {
  min-width: 0;
  overflow-wrap: anywhere;
}

.previous-name {
  min-width: 0;
}

.previous-name span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.status-badge {
  max-width: 100%;
  white-space: normal;
}

.match-indicator {
  max-width: 100%;
  overflow-wrap: anywhere;
}

.empty-state {
  padding: var(--space-8) var(--space-4);
}

.pagination button {
  width: 100%;
}

.site-footer {
  overflow-wrap: anywhere;
}

.skeleton-status {
  display: none;
}

/* ==============================
   Tablet: 640px and above
   ============================== */

@media (min-width: 640px) {

  .container {
    padding: var(--space-8) var(--space-6);
  }

  .header-directory {
    display: inline;
  }

  .directory-stats {
    grid-template-columns: repeat(
      3, minmax(0, 1fr)
    );
  }

  .stat-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .filter-grid {
    grid-template-columns: repeat(
      2, minmax(0, 1fr)
    );
  }

  .company-card-header {
    flex-direction: row;
  }

  .company-identity {
    flex: 1 1 280px;
    width: auto;
  }

  .company-details,
  .skeleton-details {
    grid-template-columns: repeat(
      2, minmax(0, 1fr)
    );
  }

  .company-card .company-name {
    font-size: var(--font-lg);
  }

  .pagination button {
    width: auto;
  }

  .skeleton-status {
    display: block;
  }
}

/* ==============================
   Desktop: 1024px and above
   ============================== */

@media (min-width: 1024px) {

  .container {
    padding: var(--space-10) var(--space-6);
  }

  .site-header-inner {
    min-height: 76px;
    padding-inline: var(--space-6);
  }

  .directory-stats {
    gap: var(--space-4);
  }

  .stat-card {
    flex-direction: row;
    align-items: center;
    padding: var(--space-5);
  }

  .stat-value {
    font-size: 1.6875rem;
  }

  .search-panel,
  .company-card {
    padding: var(--space-6);
  }

  .filter-grid,
  .company-details,
  .skeleton-details {
    grid-template-columns: repeat(
      3, minmax(0, 1fr)
    );
  }

  .empty-state {
    padding: var(--space-12) var(--space-6);
  }
}

/* ==============================
   Large desktop
   ============================== */

@media (min-width: 1440px) {

  .container {
    padding-block: var(--space-12);
  }
}
```

### Important integration instructions

Open `src/App.css` and remove the Step 6 section titled `Basic responsive layout`, including its two media queries at 768px and 480px.

Retain the other styles.

Also check `FilterBar.tsx`\. The wrapper containing your state, status and sorting controls must have the `filter-grid` class.

If your existing wrapper uses a different class, add `filter-grid` alongside it rather than deleting the existing class.

```tsx
<div className="filter-grid">
  {/* Existing state, status and sorting controls */}
</div>
```

### Why use minmax(0, 1fr)?

```css
grid-template-columns: repeat(3, minmax(0, 1fr));
```

A simple `1fr` grid track can sometimes refuse to shrink below the minimum intrinsic width of its contents.

Using `minmax(0, 1fr)` allows the grid track to shrink appropriately.

This is particularly useful for FileSure because company names, company numbers and paid-up capital values can be long.

---

# Part D - Color contrast and accessible controls

## 7.14 Understanding color contrast

Color contrast measures the difference in relative luminance between foreground and background colors.

WCAG Level AA requires the following minimum ratios in applicable cases\:

| Content | Minimum contrast |
|--------|--------|
| Normal text | 4.5:1 |
| Large text | 3:1 |
| Required visual information for controls | 3:1 |
| Meaningful graphical objects | 3:1 |

Large text generally means at least 18pt regular or 14pt bold, approximately 24px regular or 18.67px bold.

The contrast ratio is calculated using\:

$$
CR=\frac{L_{\text{lighter}}+0.05}{L_{\text{darker}}+0.05}
$$

Where $L$ represents relative luminance.

## 7.15 Interactive color contrast checker

Use this tool to understand why some color combinations are accessible while others are not.

Foreground color

[Input value unavailable]

Background color

[Input value unavailable]

# FileSure Company Directory

Search registered companies by name, previous name or company number.

U63241UP2023PTC100000

---

Test FileSure color combinations

Notice that the old `#94a3b8` control border has relatively low contrast against white. It is suitable for some decorative purposes, but should not be relied upon as the only visual boundary identifying an input control.

That is why we introduced the stronger `--color-control-border` token.

## 7.16 Create the accessibility stylesheet

**File location\:** `src/styles/accessibility.css`

```css

/* ==============================
   Keyboard focus
   ============================== */

:where(
  button,
  input,
  select,
  textarea,
  a,
  [tabindex]
):focus-visible {

  outline:
    var(--focus-ring-width)
    solid
    var(--focus-ring-color);

  outline-offset:
    var(--focus-ring-offset);
}

/* Keep focused elements away from viewport edges */

:where(
  button,
  input,
  select,
  a,
  [tabindex]
) {
  scroll-margin-block: 16px;
}

/* ==============================
   Accessible touch targets
   ============================== */

button,
.filter-field select,
.search-input-wrapper input {
  min-height: var(--touch-target-size);
}

.clear-button {
  min-width: var(--touch-target-size);
  min-height: var(--touch-target-size);
  flex-shrink: 0;
}

.active-filters button {
  min-width: var(--touch-target-size);
  min-height: var(--touch-target-size);
}

/* ==============================
   Input contrast
   ============================== */

.search-input-wrapper,
.filter-field select {
  border-color: var(--color-control-border);
}

.search-input-wrapper:focus-within {
  border-color: var(--color-primary);

  box-shadow:
    0 0 0 2px var(--color-primary);
}

.search-input-wrapper input:focus-visible {
  outline-offset: 0;
}

input[aria-invalid="true"] {
  color: var(--color-danger-text);
}

.search-input-wrapper:has(
  input[aria-invalid="true"]
) {
  border-color: var(--color-danger-text);
}

/* ==============================
   Disabled controls
   ============================== */

button:disabled,
select:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

/* ==============================
   Skip navigation
   ============================== */

.skip-link {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 1000;

  transform: translateY(-200%);

  padding: 12px 20px;
  min-height: var(--touch-target-size);

  background: var(--color-brand);
  color: white;

  border-radius: var(--radius-md);
  text-decoration: none;
  font-weight: 600;
}

.skip-link:focus {
  transform: translateY(0);
  outline: 3px solid white;

  box-shadow:
    0 0 0 5px var(--color-brand);
}

/* ==============================
   Accessible validation
   ============================== */

.search-error {
  margin-top: var(--space-2);
  color: var(--color-danger-text);
  font-size: var(--font-sm);
  font-weight: 600;
  overflow-wrap: anywhere;
}

/* ==============================
   Reduced motion
   ============================== */

@media (prefers-reduced-motion: reduce) {

  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }

  .skeleton {
    background: #e2e8f0;
  }
}

/* ==============================
   Windows high contrast mode
   ============================== */

@media (forced-colors: active) {

  .status-badge,
  .match-indicator,
  .company-card,
  .stat-card,
  .search-panel {
    border: 1px solid CanvasText;
  }

  .status-dot {
    background: CanvasText;
  }

  .search-highlight {
    background: Highlight;
    color: HighlightText;
  }

  :focus-visible {
    outline: 3px solid Highlight;
  }

  .skeleton {
    border: 1px solid CanvasText;
  }
}
```

## 7.17 Import the new stylesheets

Open `src/App.tsx`\.

Find the existing App.css import and add the new imports immediately after it.

```tsx
import "./App.css";
import "./styles/responsive.css";
import "./styles/accessibility.css";
```

The order matters because our responsive and accessibility styles should override conflicting earlier component styles.

Keep the `tokens.css` import inside `index.css` as before.

---

# Part E - Keyboard navigation

## 7.18 What is keyboard accessibility?

Some users navigate websites without a mouse. They rely on a keyboard, assistive switches or other input devices.

The main keyboard controls are\:

## 7.19 FileSure keyboard navigation order

Simulated keyboard focus order

[Shift + Tab] [Tab]

The actual tab sequence depends on which controls are currently rendered and enabled. This demonstration includes representative controls.

### Important rules

Never use positive `tabIndex` values to manually reorder an entire website.

```tsx
// Avoid this

<button tabIndex={5}>Search</button>
<button tabIndex={1}>Reset</button>
```

Instead, organize the HTML in a logical order.

Use native buttons, links, inputs and selects, which already support keyboard interaction.

Use `tabIndex={-1}` when an element needs programmatic focus but should not become an ordinary tab stop.

---

## 7.20 Create a skip navigation link

A skip link allows keyboard users to bypass repeated header content and move directly to the main content.

**File location\:** `src/components/SkipLink.tsx`

```tsx

export default function SkipLink() {

  return (
    <a
      href="#main-content"
      className="skip-link"
    >
      Skip to main content
    </a>
  );
}
```

## 7.21 Integrate the skip link

Open `src/App.tsx`\.

Add the import\:

```tsx
import SkipLink from "./components/SkipLink";
```

In all three application return branches - loading, error and successful rendering - update the beginning of the JSX.

```tsx
<>
  <SkipLink />

  <PageHeader />

  <main
    id="main-content"
    className="container"
    tabIndex={-1}
  >

    {/* Existing page content */}

  </main>
</>
```

In the loading branch, retain `aria-busy="true"` on the appropriate loading content.

The skip link should appear when the user presses Tab at the beginning of the page.

---

# Part F - Screen readers and semantic HTML

## 7.22 What is a screen reader?

A screen reader is assistive software that converts interface information into synthesized speech or braille output.

Common screen readers include\:

| Screen reader | Platform |
|--------|--------|
| NVDA | Windows |
| Narrator | Windows |
| JAWS | Windows |
| VoiceOver | macOS and iOS |
| TalkBack | Android |

A screen reader does not simply read pixels on the screen. It primarily uses the accessibility information exposed by the browser.

This is why semantic HTML is extremely important.

## 7.23 Semantic HTML vs non-semantic HTML

### Incorrect approach

```tsx
<div onClick={handleResetAll}>
  Reset all
</div>
```

Although a mouse user can click this element, it does not automatically provide native button semantics or keyboard activation.

### Correct approach

```tsx
<button
  type="button"
  onClick={handleResetAll}
>
  Reset all
</button>
```

The browser automatically understands that this element is a button.

## 7.24 Understand ARIA attributes

ARIA stands for Accessible Rich Internet Applications.

It supplements native HTML when additional accessibility information is required.

| Attribute | Purpose |
|--------|--------|
| `aria-label` | Provides an accessible name |
| `aria-labelledby` | References an existing label or heading |
| `aria-describedby` | Associates supporting instructions |
| `aria-hidden` | Hides decorative content from assistive technology |
| `aria-invalid` | Identifies invalid input |
| `aria-live` | Announces dynamic content |
| `aria-busy` | Indicates content is being updated |
| `aria-atomic` | Requests announcement of the complete live region |
| `aria-expanded` | Communicates expanded or collapsed state |

The first rule of ARIA is to prefer native HTML when it already provides the required semantics.

Do not add ARIA attributes simply because they sound professional.

---

# Part G - Accessible search implementation

## 7.25 Improve the SearchBar component

Our search input must have a visible label, meaningful instructions, accessible validation and a properly named clear button.

**File location\:** `src/components/SearchBar.tsx`

Replace the file with the following code.

```tsx

import { useRef } from "react";

import {
  Search,
  X,
} from "lucide-react";

import {
  MAX_QUERY_LENGTH,
} from "../services/searchService";

interface SearchBarProps {
  query: string;

  onChange: (value: string) => void;

  onClear: () => void;

  isQueryTooLong: boolean;
}

export default function SearchBar({
  query,
  onChange,
  onClear,
  isQueryTooLong,
}: SearchBarProps) {

  const inputRef =
    useRef<HTMLInputElement>(null);

  function handleClear() {

    // Move focus before the clear button
    // disappears from the DOM.

    inputRef.current?.focus();

    onClear();
  }

  return (

    <div
      className="search-section"
      role="search"
      aria-label="Company directory search"
    >

      <label htmlFor="company-search">

        Company name or registration number

      </label>

      <div className="search-input-wrapper">

        <Search
          size={20}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          id="company-search"
          type="search"
          value={query}

          onChange={event =>
            onChange(event.target.value)
          }

          placeholder="e.g. Chandika Textiles"

          autoComplete="off"

          aria-invalid={isQueryTooLong}

          aria-describedby={
            isQueryTooLong
              ? "search-help search-error"
              : "search-help"
          }
        />

        {query.length > 0 && (

          <button
            type="button"
            className="clear-button"
            aria-label="Clear search"
            onClick={handleClear}
          >

            <X
              size={20}
              aria-hidden="true"
            />

          </button>

        )}

      </div>

      <p
        id="search-help"
        className="search-help"
      >

        Search by current name, previous name
        or company number. Spelling variations
        are supported.

      </p>

      {isQueryTooLong && (

        <p
          id="search-error"
          className="search-error"
        >

          Search input is too long.
          Please enter {MAX_QUERY_LENGTH}
          {" "}characters or fewer.

        </p>

      )}

    </div>

  );
}
```

### What did we improve?

The visible label identifies the input. `aria-describedby` associates the instructions and validation error with it. `aria-invalid` communicates the invalid state.

The clear button also returns focus to the search input before disappearing.

This prevents keyboard users from losing their position in the interface.

We intentionally do not add the HTML `maxLength` attribute because our existing requirement is to detect excessive input and display a helpful validation message.

## 7.26 Understand React useRef()

```tsx
const inputRef = useRef<HTMLInputElement>(null);
```

`useRef()` allows us to retain a reference to an HTML element.

```tsx
<input ref={inputRef} />
```

This connects the reference to the actual search input.

```tsx
inputRef.current?.focus();
```

This moves keyboard focus to that element.

Focus management when clearing a search

Chandika

Activate Clear search

`inputRef.current?.focus()`

`onClear()`

Search companies

Focus returns to the input, ready for the next search.

---

# Part H - Accessible filtering and company cards

## 7.27 Update FilterBar.tsx

We will preserve the filtering and dynamic facet logic from Step 5.

Open `src/components/FilterBar.tsx` and verify that each select has a visible label associated through matching `htmlFor` and `id` attributes.

For the registration state control, the structure should resemble\:

```tsx
<div className="filter-field">

  <label htmlFor="state-filter">
    Registration state
  </label>

  <select
    id="state-filter"
    value={filters.state}
    disabled={disabled}
    onChange={event =>
      onStateChange(event.target.value)
    }
  >
    {/* Preserve existing dynamic state options */}
  </select>

</div>
```

Apply the same pattern to the other two controls.

```tsx
<label htmlFor="status-filter">
  Company status
</label>
```

```tsx
<select id="status-filter">
  {/* Preserve existing props and status options */}
</select>
```

```tsx
<label htmlFor="sort-filter">
  Sort by
</label>
```

```tsx
<select id="sort-filter">
  {/* Preserve existing props and sorting options */}
</select>
```

These are targeted modifications, not complete replacements for your FilterBar.

Keep your existing TypeScript event handlers, type conversions, dynamic counts and option values.

### Group related filters

Where practical, use a fieldset around the filter controls.

```tsx
<fieldset className="filter-group">

  <legend>Refine company results</legend>

  <div className="filter-grid">

    {/* Existing state filter */}

    {/* Existing status filter */}

    {/* Existing sorting control */}

  </div>

</fieldset>
```

Add the following CSS to `accessibility.css`\.

```css
.filter-group {
  min-width: 0;
  border: 0;
  margin: 0;
  padding: 0;
}

.filter-group legend {
  padding: 0;
  margin-bottom: var(--space-3);
  color: var(--color-text);
  font-size: var(--font-sm);
  font-weight: 600;
}

.filter-field label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: var(--font-sm);
  font-weight: 600;
}
```

Native fieldset and legend elements communicate the relationship between grouped controls.

## 7.28 Improve active filter removal buttons

Open `src/components/ActiveFilters.tsx`\.

If your filter chips use icon-only removal buttons, ensure each button has a descriptive accessible name.

```tsx
<button
  type="button"
  aria-label={`Remove state filter: ${filters.state}`}
  onClick={onRemoveState}
>
  <X size={16} aria-hidden="true" />
</button>
```

Similarly\:

```tsx
<button
  type="button"
  aria-label={`Remove status filter: ${filters.status}`}
  onClick={onRemoveStatus}
>
  <X size={16} aria-hidden="true" />
</button>
```

When removing a filter chip causes its button to disappear, return focus to the associated filter control.

For example, in the existing state chip removal handler\:

```tsx
function handleRemoveState() {

  document
    .getElementById("state-filter")
    ?.focus();

  onRemoveState();
}
```

Use `handleRemoveState` as the button's `onClick` handler. Apply the equivalent approach to the status chip.

## 7.29 Improve CompanyCard accessibility

Open `src/components/CompanyCard.tsx`\.

Currently, company cards use an article with the company name as their accessible label.

However, our dataset contains 600 companies with only 424 distinct current names. Multiple companies can have the same name.

We should distinguish them using both the name and company number.

Find\:

```tsx
<article
  className="company-card"
  aria-label={company.name}
>
```

Replace it with\:

```tsx
<article
  className="company-card"
  aria-labelledby={
    `company-name-${company.company_number}
     company-number-${company.company_number}`
  }
>
```

Update the company name heading\:

```tsx
<h3
  id={`company-name-${company.company_number}`}
  className="company-name"
>
  <HighlightedText
    text={company.name}
    query={query}
  />
</h3>
```

Update the company number paragraph\:

```tsx
<p
  id={`company-number-${company.company_number}`}
  className="company-number"
>
  <HighlightedText
    text={company.company_number}
    query={query}
  />
</p>
```

Because our data validation ensures unique company numbers, these IDs remain unique across the displayed cards.

### Why does this matter?

Illustrative example of two companies with identical names

**Example Industries Private Limited**

EXAMPLE-ID-001

Tamil Nadu · Active

**Example Industries Private Limited**

EXAMPLE-ID-002

Karnataka · Strike Off

---

**Accessible identification**

The article's accessible name includes both the company name and its unique identifier.

We do not make company cards keyboard-focusable because they are informational content, not interactive controls. Screen readers can navigate their headings and content without adding unnecessary tab stops.

---

# Part I - Dynamic search announcements

## 7.30 What is an ARIA live region?

FileSure dynamically updates search results whenever the user types or changes filters.

A sighted user can see the result count changing, but a screen reader user might not automatically know that new results have appeared.

A live region communicates these updates without requiring the user to move focus.

```tsx
<div role="status">
  25 companies found
</div>
```

However, announcing a result count for every keystroke can become distracting.

We will debounce the accessibility announcements while keeping the actual search instantaneous.

## 7.31 Understand debouncing

Debouncing delays an operation until a specified period of inactivity has passed.

The search engine continues to update immediately.

Only the accessibility announcement waits until the user pauses.

## 7.32 Create the debounce hook

**File location\:** `src/hooks/useDebouncedValue.ts`

```typescript

import {
  useEffect,
  useState,
} from "react";

export function useDebouncedValue<T>(
  value: T,
  delay = 500
): T {

  const [
    debouncedValue,
    setDebouncedValue,
  ] = useState(value);

  useEffect(() => {

    const timeoutId = window.setTimeout(
      () => {

        setDebouncedValue(value);

      },
      delay
    );

    return () => {

      window.clearTimeout(timeoutId);

    };

  }, [value, delay]);

  return debouncedValue;
}
```

### Understand the code

| Code | Responsibility |
|--------|--------|
| `<T>` | Allows different value types |
| `useState(value)` | Stores the delayed value |
| `useEffect()` | Responds to value changes |
| `setTimeout()` | Schedules the delayed update |
| `clearTimeout()` | Cancels the previous scheduled update |
| `return debouncedValue` | Returns the latest delayed value |

The cleanup function is particularly important.

If the user types another character before the delay finishes, the previous timer is cancelled.

## 7.33 Create the accessibility announcer

**File location\:** `src/components/AccessibilityAnnouncer.tsx`

```tsx

import {
  useDebouncedValue,
} from "../hooks/useDebouncedValue";

interface AccessibilityAnnouncerProps {
  message: string;
}

export default function AccessibilityAnnouncer({
  message,
}: AccessibilityAnnouncerProps) {

  const announcement =
    useDebouncedValue(message, 500);

  return (

    <div
      className="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >

      {announcement}

    </div>

  );
}
```

The `sr-only` class was created in Step 6.

It visually hides the announcement while keeping it available to assistive technology.

## 7.34 Integrate announcements into App.tsx

Add the import\:

```tsx
import AccessibilityAnnouncer
  from "./components/AccessibilityAnnouncer";
```

Inside the `App` function, after your existing hooks and calculated search values, add\:

```typescript

let accessibilityMessage = "";

if (isQueryTooLong) {

  accessibilityMessage =
    "Search input is too long.";

} else if (hasFilteredOutResults) {

  accessibilityMessage =
    "No companies match the selected filters. " +
    "Try changing or resetting your filters.";

} else if (results.length === 0) {

  accessibilityMessage =
    "No matching companies found.";

} else {

  const companyLabel =
    results.length === 1
      ? "company"
      : "companies";

  const searchDescription =
    isEmptyQuery
      ? "in the directory"
      : `for ${query.trim()}`;

  const filterDescription =
    hasActiveFilters
      ? ` after applying ${activeFilterCount} ` +
        `${activeFilterCount === 1
          ? "filter"
          : "filters"}`
      : "";

  const displayedCount = Math.min(
    visibleCount,
    results.length
  );

  accessibilityMessage =
    `${results.length} ${companyLabel} ` +
    `${searchDescription}${filterDescription}. ` +
    `Showing ${displayedCount} ` +
    `of ${results.length}.`;

}
```

Inside the successful rendering branch, add the announcer immediately after the opening main element.

```tsx
<main
  id="main-content"
  className="container"
  tabIndex={-1}
>

  <AccessibilityAnnouncer
    message={accessibilityMessage}
  />

  {/* Existing application content */}

</main>
```

### Prevent duplicate announcements

In Step 6, our results toolbar contained\:

```tsx
<div role="status">
```

Replace that particular wrapper with\:

```tsx
<div>
```

The visible result count remains unchanged. The new dedicated live region handles the announcement.

Keep the loading message's `role="status"` and the dataset error's `role="alert"` where appropriate.

## 7.35 Expected screen reader announcements

Choose an application state

Empty search

Company name search

Combined search and filter

No matching companies

Excessively long query

---

Visible interface

---

Expected live-region text

Illustrative announcement text with sample search counts. Actual screen reader speech and result counts may differ.

---

# Part J - Advanced focus management

## 7.36 Handle disappearing buttons

Consider the following scenario\:

A keyboard user focuses the Load more companies button. After activating it, all remaining companies become visible, so the button disappears.

Where should keyboard focus go?

If we do nothing, focus may return to the document body, making navigation confusing.

We can explicitly move focus to the first newly displayed company heading.

### Modification 1 - Update CompanyCard.tsx

Add `tabIndex={-1}` to the company name heading we modified earlier.

```tsx
<h3
  id={`company-name-${company.company_number}`}
  className="company-name"
  tabIndex={-1}
>
```

This allows programmatic focus without adding every company heading to the ordinary tab sequence.

### Modification 2 - Update App.tsx

Ensure your React imports include `useRef` and `useEffect`\.

```tsx
import {
  useEffect,
  useRef,
  useState,
} from "react";
```

Retain any other existing imports.

Add this reference alongside your existing hooks.

```tsx
const pendingFocusId =
  useRef<string | null>(null);
```

Add the following effect before the loading and error return branches.

```tsx

useEffect(() => {

  const targetId = pendingFocusId.current;

  if (!targetId) {
    return;
  }

  pendingFocusId.current = null;

  document
    .getElementById(targetId)
    ?.focus();

}, [visibleCount]);
```

Create a dedicated handler\:

```typescript

function handleLoadMore() {

  const firstNewResult =
    results[visibleCount];

  if (!firstNewResult) {
    return;
  }

  pendingFocusId.current =
    `company-name-${
      firstNewResult.company.company_number
    }`;

  setVisibleCount(
    count => count + PAGE_SIZE
  );
}
```

Find the existing Load more companies button and update its handler.

```tsx
<button
  type="button"
  onClick={handleLoadMore}
>
  Load more companies
</button>
```

The newly displayed heading receives focus after React updates the DOM.

### Focus management workflow

## 7.37 Handle reset and empty-state focus

Open `App.tsx` and locate your existing `handleResetAll` function.

At the beginning of the function, add\:

```tsx
document
  .getElementById("company-search")
  ?.focus();
```

Preserve the rest of the existing reset logic.

Apply the same approach to `handleClearSearch`\.

This means that when users clear an unsuccessful search or reset the directory, they can immediately enter another query.

For filter-only reset functionality, returning focus to `state-filter` is a reasonable alternative when that reset button disappears.

Do not automatically move focus on every search keystroke or every filter selection. That would interrupt users while they are interacting with the controls.

---

# Part K - Document-level accessibility

## 7.38 Update index.html

**File location\:** `index.html` in the project root.

Replace the default Vite HTML with\:

```html

<!doctype html>
<html lang="en">

  <head>

    <meta charset="UTF-8" />

    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />

    <meta
      name="description"
      content="FileSure is a company directory
      with intelligent search, spelling
      tolerance and advanced company filters."
    />

    <meta
      name="theme-color"
      content="#11253f"
    />

    <title>
      FileSure | Company Intelligence
    </title>

  </head>

  <body>

    <div id="root"></div>

    <script
      type="module"
      src="/src/main.tsx"
    ></script>

  </body>

</html>
```

### Important accessibility considerations

The `lang="en"` attribute helps screen readers select appropriate pronunciation rules.

The viewport declaration enables responsive rendering on mobile devices.

Never disable user zoom using declarations such as\:

```html
<!-- Avoid this -->

<meta
  name="viewport"
  content="width=device-width,
           maximum-scale=1,
           user-scalable=no"
/>
```

Users with low vision may depend on browser zoom to read company information.

## 7.39 Verify the heading hierarchy

Our application should follow a logical heading structure.

H1

**Find the right company.**

H2

Search companies

H2

Company results

H3

Chandika Textiles Private Limited

H3

Bluepeak Infra India Limited

H3

Kaveriya Trading India Private Limited

Screen reader users frequently navigate websites by headings.

A logical hierarchy makes it easier to locate search controls and individual company records.

---

# Part L - Automated accessibility-related testing

## 7.40 Create a color contrast utility

We are going to implement the WCAG relative luminance and contrast calculations ourselves.

This is useful because we can automatically test our design system's color combinations.

**File location\:** `src/utils/contrast.ts`

```typescript

function hexToRgb(
  hex: string
): [number, number, number] {

  const value = hex.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(value)) {

    throw new Error(
      "Invalid hexadecimal color"
    );

  }

  return [

    parseInt(value.slice(0, 2), 16),

    parseInt(value.slice(2, 4), 16),

    parseInt(value.slice(4, 6), 16),

  ];
}

function linearize(
  channel: number
): number {

  const normalized = channel / 255;

  return normalized <= 0.04045

    ? normalized / 12.92

    : Math.pow(
        (normalized + 0.055) / 1.055,
        2.4
      );
}

export function relativeLuminance(
  hex: string
): number {

  const [red, green, blue] =
    hexToRgb(hex).map(linearize);

  return (

    0.2126 * red +

    0.7152 * green +

    0.0722 * blue

  );
}

export function contrastRatio(
  foreground: string,
  background: string
): number {

  const foregroundLuminance =
    relativeLuminance(foreground);

  const backgroundLuminance =
    relativeLuminance(background);

  const lighter = Math.max(
    foregroundLuminance,
    backgroundLuminance
  );

  const darker = Math.min(
    foregroundLuminance,
    backgroundLuminance
  );

  return (
    (lighter + 0.05) /
    (darker + 0.05)
  );
}

export function passesAA(
  foreground: string,
  background: string,
  largeText = false
): boolean {

  const minimum =
    largeText ? 3 : 4.5;

  return contrastRatio(
    foreground,
    background
  ) >= minimum;
}
```

### Understanding relative luminance

Different colors do not contribute equally to perceived brightness.

The relative luminance calculation uses weighted linear RGB values.

The coefficients are\:

$$
L=0.2126R+0.7152G+0.0722B
$$

Here, R, G and B are linearized color-channel values, not raw 0-255 RGB values.

This explains why calculating contrast using only the average of RGB values would be incorrect.

## 7.41 Create accessibility utility tests

**File location\:** `src/tests/accessibility.test.ts`

```typescript

import {
  describe,
  it,
  expect,
} from "vitest";

import {
  relativeLuminance,
  contrastRatio,
  passesAA,
} from "../utils/contrast";

describe("Accessibility color calculations", () => {

  it("calculates black luminance", () => {

    expect(
      relativeLuminance("#000000")
    ).toBe(0);

  });

  it("calculates white luminance", () => {

    expect(
      relativeLuminance("#ffffff")
    ).toBeCloseTo(1);

  });

  it("calculates maximum contrast", () => {

    expect(
      contrastRatio("#000000", "#ffffff")
    ).toBeCloseTo(21);

  });

  it("calculates identical color contrast", () => {

    expect(
      contrastRatio("#ffffff", "#ffffff")
    ).toBeCloseTo(1);

  });

  it("is independent of color order", () => {

    expect(
      contrastRatio("#11253f", "#ffffff")
    ).toBeCloseTo(
      contrastRatio("#ffffff", "#11253f")
    );

  });

  it("rejects invalid hexadecimal colors", () => {

    expect(
      () => relativeLuminance("invalid")
    ).toThrow("Invalid hexadecimal color");

  });

});

describe("FileSure design system contrast", () => {

  it("passes primary text contrast", () => {

    expect(
      passesAA("#172033", "#ffffff")
    ).toBe(true);

  });

  it("passes secondary text contrast", () => {

    expect(
      passesAA("#475569", "#ffffff")
    ).toBe(true);

  });

  it("passes muted text contrast", () => {

    expect(
      passesAA("#64748b", "#ffffff")
    ).toBe(true);

  });

  it("passes primary button contrast", () => {

    expect(
      passesAA("#ffffff", "#1d4ed8")
    ).toBe(true);

  });

  it("passes brand header contrast", () => {

    expect(
      passesAA("#ffffff", "#11253f")
    ).toBe(true);

  });

  it("passes active status contrast", () => {

    expect(
      passesAA("#166534", "#dcfce7")
    ).toBe(true);

  });

  it("passes strike-off status contrast", () => {

    expect(
      passesAA("#991b1b", "#fee2e2")
    ).toBe(true);

  });

  it("passes amalgamated status contrast", () => {

    expect(
      passesAA("#1e40af", "#dbeafe")
    ).toBe(true);

  });

  it("passes liquidation status contrast", () => {

    expect(
      passesAA("#92400e", "#fef3c7")
    ).toBe(true);

  });

  it("passes search highlight contrast", () => {

    expect(
      passesAA("#78350f", "#fef3c7")
    ).toBe(true);

  });

  it("detects insufficient text contrast", () => {

    expect(
      passesAA("#cbd5e1", "#ffffff")
    ).toBe(false);

  });

  it("passes control boundary contrast", () => {

    expect(
      contrastRatio(
        "#64748b",
        "#ffffff"
      )
    ).toBeGreaterThanOrEqual(3);

  });

});
```

We have added 18 new automated tests.

Expected total automated tests

# 71 tests

These tests verify the selected color pairs and mathematical calculations. They do not prove that the entire rendered application is accessible.

---

# Part M - Professional accessibility testing

## 7.42 Test responsive layouts using Chrome DevTools

Open your FileSure application.

```bash
npm run dev
```

Open [localhost](http://localhost:5173/?utm_source=chatgpt.com)\.

Press `F12`, then press `Ctrl + Shift + M` to enable the device toolbar.

[![在 Device Mode 下模拟移动设备  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/q5j5FyRyw_HclNqbhUXuTfExnmuWkXaRJp0skm7hp3E8Szq09R7riBBctFloorMcETUK01lhYj2Amw9TQm_RoSgNMVVCvt0zWlwaOvkejMjz_WBpvb1mx-QgAWNqtAN_ZfBtF_Uk6vzW1hbxzrOaPUc9a8eUtkpVv1OmgL4nUv30eypgcvXgYSIO8STnx4-v?purpose=fullsize)](https://developer.chrome.com/docs/devtools/device-mode?hl=zh-cn)

Reference for Chrome's responsive device testing toolbar. The exact interface may vary by Chrome version.

Test the following viewport widths.

**Responsive testing checklist**

/12

### Detect horizontal overflow programmatically

Open the DevTools Console and execute\:

```javascript
document.documentElement.scrollWidth >
document.documentElement.clientWidth
```

Expected output\:

```text
false
```

If the result is `true`, some content is wider than the viewport.

To identify potentially overflowing elements\:

```javascript
[...document.querySelectorAll("body *")]
  .filter(element => {
    const rect =
      element.getBoundingClientRect();

    return (
      rect.right >
      document.documentElement.clientWidth + 1
    );
  })
```

Inspect the returned elements.

Do not simply apply `overflow-x: hidden` to the entire page. That may conceal the underlying layout problem and make some content inaccessible.

## 7.43 Test browser zoom and text resizing

Test FileSure at\:

| Zoom level | Expected behavior |
|--------|--------|
| 100% | Normal layout |
| 125% | Readable content |
| 150% | Controls remain accessible |
| 200% | Text and functionality remain available |
| 400% | Content reflows at an equivalent narrow viewport |

At 400% zoom, a browser content area originally 1280 CSS pixels wide becomes approximately equivalent to a 320 CSS pixel viewport.

Check that company names, registration numbers, filters, buttons and validation messages remain available without unnecessary two-dimensional scrolling.

Also test increased default font sizes through Chrome's appearance settings.

## 7.44 Test using Lighthouse

Lighthouse provides an automated accessibility audit.

[![Mastering SEO for Developers | Tower Blog](https://images.openai.com/static-rsc-4/gDIgppHxaWARZPhFr9aZyKg7JIjGClGXowekJiZLRcHiEkx2GCT6Dfa0lX9cZUvJ5qt4yGcXKcjcnWJB7V8hJEObUURO-J5XJKC8x7z2-8r9jcIGtoKhtFOIB0uW05z9QCjjo8h0o_1YAm3Cy3R_v05yZ4h8g0UQmDeaNafpf4PTf2ptOoN6IkQiIKA-73-o?purpose=fullsize)](https://www.git-tower.com/blog/seo-for-developers/)

**Chrome Lighthouse**

Open DevTools, select Lighthouse, enable the Accessibility category and generate a report.

Run the audit for both mobile and desktop configurations where available.

Test the initial directory, successful search, filtered results, no-results state and long-input validation state separately.

Enter your actual Lighthouse accessibility score

[Input placeholder: 0-100] (Current value unavailable.)

Our target is 100 for applicable automated Lighthouse checks. A perfect score does not establish WCAG conformance.

## 7.45 Test using axe DevTools

[![Accessibility Tools course lesson | Uxcel](https://images.openai.com/static-rsc-4/nXjoNrAzSqrZMMKji4ljrPMelozBl5jAuQjOwgs_JoHIq4Qi232DJTC5rnUhqdNhFbqejncv0mVzXAViycqgpyViQvxAcHsWBA6qsq6_5_rDanDnWWjkwOyuNFouMUVdGG1HWObW95vBq0jHoYWvLekkbpelNFDK8ZyCPoqMrV6eFJX1lhT6WzSB7zvQqluX?purpose=fullsize)](https://app.uxcel.com/courses/design-accessibility/accessibility-tools-156)

**axe DevTools**

An accessibility testing extension that identifies common accessibility violations and provides remediation guidance.

[deque.com](https://www.deque.com/axe/devtools/?utm_source=chatgpt.com)

Install the browser extension, open FileSure, launch DevTools and select the axe DevTools panel. Run an available full-page scan.

Common issues to look for include missing labels, insufficient contrast, invalid ARIA attributes, unnamed buttons, duplicate accessibility IDs and incorrect landmark structure.

Our target is zero unresolved applicable automated violations. Manual testing is still required.

## 7.46 Test the accessibility tree

In Chrome DevTools\:

1. Open the Elements panel.
2. Inspect the company search input.
3. Open the Accessibility pane.
4. Examine the computed name, role and description.
5. Repeat for filter controls, clear buttons and company cards.

Expected information\:

| Element | Accessible name | Role |
|--------|--------|--------|
| Search input | Company name or registration number | Searchbox |
| Clear search | Clear search | Button |
| State filter | Registration state | Combobox |
| Status filter | Company status | Combobox |
| Sort filter | Sort by | Combobox |
| Company card | Name and company number | Article |
| Result announcer | Dynamic result message | Status |
| Skip link | Skip to main content | Link |

---

# Part N - Screen reader testing on your Windows laptop

## 7.47 Use Windows Narrator

Since you are developing FileSure on Windows, you can begin testing without installing additional software.

Press\:

Windows

\+

Ctrl

\+

Enter

This is the standard shortcut for toggling Windows Narrator when the shortcut is enabled.

Open FileSure and navigate using your keyboard.

For more comprehensive testing, you can also install NVDA\.

Official website: [nvaccess.org](https://www.nvaccess.org/download/?utm_source=chatgpt.com)

## 7.48 Screen reader testing scenarios

**Screen reader verification**

/16

---

# Part O - Run all quality checks

## 7.49 Verify code quality

Run these commands individually.

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run test
```

```bash
npm run dev
```

### Expected test output

Expected terminal output

✓ src/tests/searchService.test.ts (21 tests)

✓ src/tests/filterService.test.ts (20 tests)

✓ src/tests/uiUtils.test.ts (12 tests)

✓ src/tests/accessibility.test.ts (18 tests)

---

Test Files    4 passed (4)

Tests         71 passed (71)

This is the expected result based on our previous 53 tests and the 18 newly introduced tests. It is not a report from an actual execution of your application.

## 7.50 Comprehensive regression testing

We must ensure that our accessibility improvements have not broken the functionality developed in Steps 1-6.

**Regression testing checklist**

/ passed

---

# Part P - Interview preparation

## 7.51 Important interview questions

**Q1. What is responsive web design?**

Responsive web design is an approach that allows a website to adapt to different screen sizes using flexible layouts, CSS Grid, Flexbox, relative units and media queries. I implemented mobile-first responsive layouts in FileSure.

**Q2. What is the difference between mobile-first and desktop-first design?**

Mobile-first design begins with the smallest screen layout and progressively adds complexity for larger screens. Desktop-first design begins with a large-screen layout and adapts it for smaller devices.

**Q3. What is WCAG?**

WCAG stands for Web Content Accessibility Guidelines. It provides internationally recognized accessibility requirements based on four principles: perceivable, operable, understandable and robust.

**Q4. What is ARIA?**

ARIA stands for Accessible Rich Internet Applications. It provides additional accessibility semantics to assistive technologies when native HTML alone is insufficient.

**Q5. What is the difference between aria-label and aria-labelledby?**

`aria-label` directly supplies an accessible name. `aria-labelledby` references one or more existing elements whose text provides the accessible name.

**Q6. What is aria-live?**

It allows assistive technologies to announce dynamic content changes without requiring users to move focus. I used a polite live region to communicate FileSure search results.

**Q7. What is debouncing?**

Debouncing delays an operation until changes stop for a specified duration. In FileSure, I debounce screen reader announcements by 500 milliseconds while keeping search results instantaneous.

**Q8. What is the purpose of useRef in React?**

`useRef` stores a mutable reference that persists across renders. I used it to reference the search input and manage keyboard focus when users clear their search or load additional results.

**Q9. How did you make FileSure keyboard accessible?**

I used native interactive elements, logical DOM ordering, visible focus indicators, a skip navigation link and programmatic focus management for dynamically removed or added content.

**Q10. What is the minimum WCAG AA contrast ratio?**

Normal text generally requires a contrast ratio of 4.5:1, large text requires 3:1, and applicable non-text visual information requires 3:1.

**Q11. Does a Lighthouse accessibility score of 100 mean a website is fully accessible?**

No. Lighthouse checks a subset of accessibility requirements automatically. Manual keyboard testing, screen reader testing, usability testing and further accessibility evaluation are still necessary.

**Q12. How did you test responsive design?**

I tested multiple viewport widths, breakpoint boundaries, browser zoom, text resizing and horizontal overflow using Chrome DevTools.

**Q13. What is the difference between display: none and visually hidden content?**

`display: none` generally removes an element from both visual rendering and the accessibility tree. A properly implemented visually hidden class can hide content visually while preserving it for assistive technologies.

**Q14. Why should status indicators not depend only on color?**

Users with color vision deficiencies may not distinguish the colors. Providing text labels alongside colors ensures that company status remains understandable.

**Q15. What is progressive enhancement?**

Progressive enhancement means starting with essential, usable functionality and adding enhancements where supported. FileSure uses native HTML controls and CSS enhancements while preserving its core search functionality.

---

## 7.52 Knowledge assessment

**Step 7 knowledge test**

12 questions

[Check answers]

---

# Part Q - Save the development milestone

## 7.53 Commit your changes

Once the implementation and quality checks pass, execute\:

```bash
git add .
```

```bash
git commit -m "feat: implement mobile-first responsive design and accessibility"
```

Verify your Git history\:

```bash
git log --oneline
```

---

# Senior developer review

## FileSure development roadmap

**Development roadmap**

# 70%

Stage 7 of 10. The current stage requires local verification before being marked complete.

## Design decisions and current limitations

I selected the following implementation approaches for FileSure.

| Decision | Selected approach |
|--------|--------|
| Responsive strategy | Mobile-first |
| Main breakpoints | 640px and 1024px |
| Minimum test viewport | 320px |
| Touch target goal | 44×44px |
| Accessibility target | WCAG 2.2 AA |
| Screen reader announcements | Polite live region |
| Announcement debounce | 500 milliseconds |
| Filter controls | Native HTML selects |
| Keyboard focus | Native navigation with targeted focus management |
| Company card identity | Company name and unique company number |
| Accessibility audit | Lighthouse, axe and manual testing |
| Additional runtime dependencies | None |

**Current limitations and verification requirements\:**

- I have not executed the updated React application or its tests on your computer. The implementation assumes that your Step 5 and Step 6 interfaces remain unchanged.
- The responsive stylesheet assumes the `filter-grid` and other existing CSS class names are correctly connected. Check for conflicting legacy styles.
- The automated contrast tests use explicit color values rather than reading CSS tokens dynamically. A future design-token change must also update the corresponding tests.
- The debounce hook, focus management and screen reader interactions require browser-level verification; the new unit tests cover contrast calculations only.
- Some repeated actions producing identical announcement text may not trigger another screen reader announcement. We can refine this during comprehensive testing.
- We are working towards WCAG 2.2 AA, not claiming certified or verified conformance. Testing with additional assistive technologies and users with disabilities would improve confidence.

---

## Step 7 completion checklist

**Step 7 implementation progress**

/

# %

[Continue to Step 8]

---

# Coming next - Step 8: Edge Cases and Performance Optimization

In Step 8, we will start treating FileSure as a production-oriented software application rather than simply a functional prototype.

We will benchmark FileSure against synthetic datasets of 600, 10,000 and potentially 100,000 company records to understand where our current client-side search architecture performs well and where architectural changes may become necessary.

**Complete Step 7 and verify all 71 automated tests before proceeding to Step 8.**

## Prompt:
12/28/2026, 2:59:11 PM

Step 7 completed successfully. Teach me Step 8: Advanced edge-case handling, performance optimization, search benchmarking, React rendering optimization, memoization, input validation, error boundaries, security considerations and scalability for FileSure.

## Response:
12/28/2026, 2:59:42 PM · gpt-6-2

# Step 8 - Advanced Edge-Case Handling and Performance Optimization

(Step 7 completed)

Stage 8 of 10

So far, we have developed FileSure into a functional, intelligent, responsive company search application. Today, we are going to focus on making it reliable, efficient, secure and scalable.

This is an important stage because professional software development is not just about making an application work under normal conditions. It is also about ensuring that the application behaves predictably when something unexpected happens.

We will approach this stage as a senior software engineer preparing an application for production.

## 8.1 Learning objectives

| Concept | What you will learn |
|--------|--------|
| Edge-case handling | Managing unexpected and unusual inputs |
| Input validation | Identifying invalid search queries |
| Performance optimization | Reducing unnecessary computation |
| Search benchmarking | Measuring search execution speed |
| Memoization | Reusing previously calculated results |
| React rendering | Preventing unnecessary component rendering |
| Error boundaries | Recovering from rendering failures |
| Security | Preventing common frontend vulnerabilities |
| Scalability | Supporting increasingly large datasets |
| Stress testing | Evaluating behavior under heavy workloads |

## 8.2 Current FileSure architecture

Today, we will strengthen each layer without unnecessarily replacing the functionality we have already built.

## 8.3 Performance engineering targets

Current dataset

# 600

Company records

Search latency goal

# Under 50ms

95th percentile, current dataset

Maximum query length

# 150

UTF-16 code units

Scalability test

# 100,000

Synthetic company records

These are engineering targets and test configurations, not measured performance results. Actual performance depends on your hardware, browser and search implementation.

---

# Part A - Advanced edge-case handling

## 8.4 What is an edge case?

An edge case is an unusual condition that occurs outside the typical operating scenario or near the boundaries of an application's expected behavior.

For example, searching for `Chandika Textiles` is a normal operation. Searching for 150,000 characters, invisible Unicode characters or an HTML script is an unusual operation that our application should handle safely.

### FileSure edge-case catalogue

| Input or condition | Expected behavior |
|--------|--------|
| Empty search | Browse all companies |
| Whitespace-only search | Browse all companies |
| Uppercase letters | Case-insensitive matching |
| Repeated spaces | Normalize whitespace |
| `Chandka` | Relevant fuzzy matches |
| `Pvt Ltd` | Abbreviation normalization |
| Exactly 150 characters | Accept the query |
| 151 characters | Display validation error |
| Invisible characters only | Display validation error |
| Emoji-only query | Display validation error |
| Special characters only | Display validation error |
| HTML or script text | Treat as plain text; never execute |
| Missing previous name | Search without crashing |
| Identical company names | Distinguish using company number |
| Duplicate company numbers | Reject invalid dataset |
| Empty CSV file | Display recoverable error |
| Network failure | Display retry option |
| No matching filters | Display filter recovery instructions |
| Unexpected rendering error | Display fallback interface |

The important distinction is that **an invalid query and a valid query with no results are not the same thing.**

## 8.5 Search input processing architecture

```svg
<svg viewBox="0 0 340 310" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="95" y="5" width="150" height="35" rx="7" fill="#2563eb" fill-opacity=".09" stroke="#2563eb" /><text x="170" y="27" font-size="12" text-anchor="middle" fill="currentColor">Raw search input</text><path d="M170 40 V60" stroke="currentColor" opacity=".6" /><path d="M170 60 L250 98 L170 136 L90 98Z" fill="#d97706" fill-opacity=".08" stroke="#d97706" /><text x="170" y="94" font-size="11" text-anchor="middle" fill="currentColor">Valid input?</text><text x="170" y="108" font-size="9" text-anchor="middle" fill="currentColor">Length and content</text><path d="M90 98 H48 V155" stroke="#dc2626" fill="none" /><text x="64" y="89" font-size="10" fill="#dc2626">No</text><rect x="5" y="155" width="115" height="48" rx="6" fill="#dc2626" fill-opacity=".08" stroke="#dc2626" /><text x="62" y="175" font-size="10" text-anchor="middle" fill="currentColor">Validation error</text><text x="62" y="189" font-size="9" text-anchor="middle" fill="currentColor">Stop searching</text><path d="M170 136 V155" stroke="#16a34a" /><text x="180" y="148" font-size="10" fill="#16a34a">Yes</text><rect x="140" y="155" width="190" height="40" rx="7" fill="#2563eb" fill-opacity=".08" stroke="#2563eb" /><text x="235" y="179" font-size="11" text-anchor="middle" fill="currentColor">Normalize query</text><path d="M235 195 V211" stroke="currentColor" opacity=".5" /><rect x="140" y="211" width="190" height="40" rx="7" fill="#2563eb" fill-opacity=".08" stroke="#2563eb" /><text x="235" y="235" font-size="11" text-anchor="middle" fill="currentColor">Execute hybrid search</text><path d="M235 251 V267" stroke="currentColor" opacity=".5" /><rect x="140" y="267" width="190" height="35" rx="7" fill="#16a34a" fill-opacity=".08" stroke="#16a34a" /><text x="235" y="289" font-size="11" text-anchor="middle" fill="currentColor">Filter, sort and display</text></svg>
```

Validation should happen before expensive fuzzy search operations.

## 8.6 Update the project structure

We will introduce the following files during this stage.

```text
src/
├── components/
│   ├── ErrorBoundary.tsx          [New]
│   ├── CompanyCard.tsx            [Modify]
│   ├── SearchBar.tsx              [Modify]
│   └── EmptyState.tsx             [Modify]
├── constants/
│   └── searchConfig.ts            [New]
├── hooks/
│   └── useCompanySearch.ts        [Modify]
├── services/
│   └── searchService.ts           [Modify]
├── utils/
│   ├── validateSearchQuery.ts     [New]
│   └── performance.ts            [New]
├── benchmarks/
│   ├── generateCompanies.ts       [New]
│   └── searchBenchmark.ts         [New]
├── tests/
│   ├── edgeCases.test.ts          [New]
│   └── performance.test.ts        [New]
├── App.tsx                        [Modify]
├── App.css                        [Modify]
└── main.tsx                       [Modify]
```

No additional runtime packages are required.

---

## 8.7 Centralize search configuration

Currently, our maximum query length is defined in the search service. As an application grows, shared configuration should be separated from business logic.

**Create\:** `src/constants/searchConfig.ts`

```typescript
export const MAX_QUERY_LENGTH = 150;

export const MIN_FUZZY_QUERY_LENGTH = 3;

export const SEARCH_PERFORMANCE_TARGET_MS = 50;

export const BENCHMARK_ITERATIONS = 30;
```

Open `src/services/searchService.ts`\.

Remove the existing declaration of `MAX_QUERY_LENGTH` and replace it with\:

```typescript
import {
  MAX_QUERY_LENGTH,
} from "../constants/searchConfig";

export {
  MAX_QUERY_LENGTH,
} from "../constants/searchConfig";
```

If the search service no longer directly uses the constant after the modifications below, remove the import but retain the re-export.

The re-export ensures that existing components importing `MAX_QUERY_LENGTH` from the search service continue working.

### Why centralize configuration?

Imagine having the maximum search length defined separately in five files. If we change one from 150 to 200 but forget the remaining four, the application becomes inconsistent.

Centralized configuration creates a single source of truth.

## 8.8 Create advanced input validation

**Create\:** `src/utils/validateSearchQuery.ts`

```typescript

import {
  MAX_QUERY_LENGTH,
} from "../constants/searchConfig";

export type SearchValidationResult =
  | {
      valid: true;
      kind: "empty" | "search";
      query: string;
    }
  | {
      valid: false;
      kind: "too-long" | "invalid-content";
      message: string;
    };

export function validateSearchQuery(
  rawQuery: string
): SearchValidationResult {

  // Check raw length before normalization.

  if (rawQuery.length > MAX_QUERY_LENGTH) {

    return {
      valid: false,
      kind: "too-long",
      message:
        `Search input is too long. ` +
        `Please enter ${MAX_QUERY_LENGTH} ` +
        `characters or fewer.`,
    };

  }

  // A genuinely empty search means browse.

  if (rawQuery.trim().length === 0) {

    return {
      valid: true,
      kind: "empty",
      query: "",
    };

  }

  // Normalize compatible Unicode characters.

  const cleanedQuery = rawQuery

    .normalize("NFKC")

    .replace(
      /[\u200B-\u200D\u2060\uFEFF]/gu,
      ""
    )

    .replace(/\s+/gu, " ")

    .trim();

  // Normalization can expand some characters.

  if (cleanedQuery.length > MAX_QUERY_LENGTH) {

    return {
      valid: false,
      kind: "too-long",
      message:
        "The normalized search input " +
        "exceeds the maximum allowed length.",
    };

  }

  // Require at least one Unicode letter or number.

  if (!/[\p{L}\p{N}]/u.test(cleanedQuery)) {

    return {
      valid: false,
      kind: "invalid-content",
      message:
        "Enter a valid company name " +
        "or registration number.",
    };

  }

  return {
    valid: true,
    kind: "search",
    query: cleanedQuery,
  };
}
```

### Understanding the implementation

| Code | Purpose |
|--------|--------|
| `rawQuery.length` | Rejects excessively long input immediately |
| `trim()` | Removes surrounding whitespace |
| `normalize("NFKC")` | Normalizes compatible Unicode representations |
| `\u200B` | Identifies a zero-width space |
| `\s+` | Matches consecutive whitespace |
| `\p{L}` | Matches Unicode letters |
| `\p{N}` | Matches Unicode numbers |
| `valid: true` | Indicates that searching is permitted |
| `valid: false` | Indicates that searching must stop |

### What is a discriminated union?

Our `SearchValidationResult` type is an example of a TypeScript discriminated union.

When TypeScript sees\:

```typescript
if (validation.valid) {
  console.log(validation.query);
} else {
  console.log(validation.message);
}
```

It understands which properties are available in each branch.

This makes our application safer because TypeScript can detect incorrect property access during development.

## 8.9 Interactive input validation simulator

Try entering different search queries to understand how our new validator behaves.

Raw search input

[Textarea value unavailable]

Input length

/150

---

Normalized input

Notice that HTML-like text can pass input validation. That is intentional. Input validation alone is not an XSS prevention mechanism. We will address safe rendering in the security section.

---

## 8.10 Integrate validation into the search service

Open `src/services/searchService.ts`\.

Add\:

```typescript
import {
  validateSearchQuery,
} from "../utils/validateSearchQuery";
```

Locate your existing public `searchCompanies()` function.

At the beginning of the function, add\:

```typescript
const validation =
  validateSearchQuery(rawQuery);

if (!validation.valid) {
  return [];
}
```

Use the validated query in your existing normalization function.

For example\:

```typescript
const query =
  normalizeText(validation.query);
```

If your Step 4 implementation uses a different normalization function, retain that function.

Do not remove the existing Fuse.js index, abbreviation normalization, hybrid ranking or exact matching logic.

### Optimize very short fuzzy searches

Import\:

```typescript
import {
  MIN_FUZZY_QUERY_LENGTH,
} from "../constants/searchConfig";
```

Locate the section that executes `fuse.search()`\.

Apply the following condition around the existing fuzzy search operation\:

```typescript
const fuzzyMatches =
  query.length >= MIN_FUZZY_QUERY_LENGTH
    ? fuse.search(query)
    : [];
```

Use your existing Fuse instance variable name.

The exact, prefix and partial search logic must continue running for short queries.

| Query | Exact and partial matching | Fuzzy matching |
|--------|--------|--------|
| `A` | Enabled | Disabled |
| `AB` | Enabled | Disabled |
| `ABC` | Enabled | Enabled |
| `Chandka` | Enabled | Enabled |

This reduces potentially noisy fuzzy matches for one-character and two-character searches.

---

## 8.11 Integrate validation into the React search hook

Open `src/hooks/useCompanySearch.ts`\.

Add\:

```typescript
import {
  validateSearchQuery,
} from "../utils/validateSearchQuery";
```

After your existing query state declaration, add\:

```typescript
const validation = useMemo(
  () => validateSearchQuery(query),
  [query]
);

const isQueryTooLong =
  validation.kind === "too-long";

const isInvalidQuery =
  !validation.valid;

const validationMessage =
  validation.valid
    ? ""
    : validation.message;

const isEmptyQuery =
  validation.kind === "empty";
```

Replace any older declarations of `isQueryTooLong` and `isEmptyQuery` to avoid duplicate variables.

In your existing search results `useMemo`, change the early validation condition to\:

```typescript
if (!validation.valid) {
  return [];
}
```

Add `validation` to the memo's dependency array if it is referenced inside the callback.

Pass `validation.query` to your existing search engine after the validation guard.

Finally, expose these additional properties in your hook's return object\:

```typescript
isInvalidQuery,
validationMessage,
```

Preserve all the existing search, filtering, sorting and dynamic count properties.

---

## 8.12 Display the new validation messages

Open `src/components/SearchBar.tsx`\.

Add two optional properties to `SearchBarProps`\.

```typescript
isInvalidQuery?: boolean;

validationMessage?: string;
```

Add these to the component's destructured properties\:

```typescript
isInvalidQuery = isQueryTooLong,

validationMessage = "",
```

Replace the input's accessibility attributes with\:

```tsx
aria-invalid={isInvalidQuery}

aria-describedby={
  isInvalidQuery
    ? "search-help search-error"
    : "search-help"
}
```

Replace the existing validation message section with\:

```tsx
{isInvalidQuery && (
  <p
    id="search-error"
    className="search-error"
  >
    {validationMessage ||
      `Please enter ${MAX_QUERY_LENGTH}
       characters or fewer.`}
  </p>
)}
```

Open `App.tsx` and obtain the new properties from the search hook.

```typescript
isInvalidQuery,
validationMessage,
```

Pass them to your existing SearchBar.

```tsx
<SearchBar
  query={query}
  onChange={handleQueryChange}
  onClear={handleClearSearch}
  isQueryTooLong={isQueryTooLong}
  isInvalidQuery={isInvalidQuery}
  validationMessage={validationMessage}
/>
```

### Handle invalid queries in the results area

Before the existing no-results condition, add an invalid-content branch.

```tsx
{isInvalidQuery && !isQueryTooLong ? (

  <section className="empty-state">

    <h2>Invalid search input</h2>

    <p>{validationMessage}</p>

    <button
      type="button"
      onClick={handleClearSearch}
    >
      Clear search
    </button>

  </section>

) : (

  /* Existing results and empty-state logic */

)}
```

Integrate this into your existing conditional rendering rather than replacing the entire results section.

Also update the accessibility announcement logic from Step 7 so that invalid queries are announced before ordinary no-results messages.

```typescript
if (isInvalidQuery) {

  accessibilityMessage =
    validationMessage;

}
```

Keep the remaining `else if` branches.

**FileSure - Expected validation interface**

Company name or registration number

\!\@\#\$%\^&amp;\*

Enter a valid company name or registration number.

## Invalid search input

Enter a valid company name or registration number.

Clear search

---

# Part B - Performance engineering fundamentals

## 8.13 What is performance optimization?

Performance optimization is the process of improving an application's execution speed, resource consumption and responsiveness.

In FileSure, there are several independent performance concerns.

A common beginner mistake is optimizing code without measuring where the actual performance problem exists.

The professional approach is\:

**Measure → Identify bottleneck → Optimize → Measure again → Verify correctness.**

## 8.14 Understand time complexity

Time complexity describes how an algorithm's computational work grows as the input size increases.

Illustrative growth in computational work, not measured execution times.

### Time complexity in FileSure

| Operation | Approximate complexity |
|--------|--------|
| Map lookup by company number | O(1) average |
| Scan all company records | O(n), with bounded field lengths |
| Filter matching companies | O(n) |
| Sort k matching companies | O(k log k), typical comparison sorting |
| Render 20 visible cards | O(20), assuming bounded card content |
| Fuse.js fuzzy search | Depends on record count, field lengths, query length and matching options |

Fuse.js indexing reduces repeated preparation work, but it does not automatically make every fuzzy search an O(log n) operation.

## 8.15 Interactive complexity simulator

Number of company records

- 600
- 10K
- 100K
- 1M
Current selection unavailable.

Estimated mathematical work units. Bars use a logarithmic scale and do not represent milliseconds.

This explains why algorithms that work perfectly with 600 records can become unsuitable for one million records.

---

# Part C - React rendering optimization

## 8.16 What happens when React re-renders?

Whenever React state changes, React may execute the affected component function again to determine what the interface should look like.

For example\:

```typescript
setQuery("Chandika");
```

This can cause the application to calculate search results, filters, result counts and visible company cards again.

However, not every calculation needs to be repeated.

Re-rendering is normal. Unnecessary expensive re-rendering is what we want to minimize.

## 8.17 Understand the three memoization tools

| React feature | Purpose |
|--------|--------|
| `useMemo()` | Reuses a calculated value |
| `useCallback()` | Reuses a function reference |
| `React.memo()` | Can skip rendering a component when its props remain unchanged |

### Example of useMemo

Without memoization\:

```typescript
const filteredCompanies =
  companies.filter(
    company => company.status === "Active"
  );
```

This calculation executes whenever the component renders.

With memoization\:

```typescript
const filteredCompanies = useMemo(
  () => companies.filter(
    company => company.status === "Active"
  ),
  [companies]
);
```

React can reuse the result while the company array reference remains unchanged.

### Example of useCallback

```typescript
const handleClearSearch = useCallback(
  () => {
    setQuery("");
  },
  [setQuery]
);
```

This can help when the callback is passed to a memoized child component.

### Example of React.memo

```tsx
const CompanyCard = memo(
  function CompanyCard({ result }) {
    return <article>{result.company.name}</article>;
  }
);
```

React compares props using shallow equality by default. If props remain unchanged, it can skip rendering that component.

## 8.18 Interactive memoization demonstration

Simulated calculation counts

Search query

[Input placeholder: Type a company name] (Current value unavailable.)

Unrelated theme state

Does not affect search results

---

Without memoization

Search calculations

With memoization

Search calculations

Unnecessary calculations avoided

[Reset demonstration]

Try typing a company name and then repeatedly changing the theme. Notice that the memoized search does not recalculate when unrelated state changes.

---

## 8.19 Optimize FileSure's search pipeline

Open `src/hooks/useCompanySearch.ts`\.

Your search pipeline should maintain separate memoization stages.

### Critical optimization rule

Changing the state filter should not rebuild the Fuse.js search index.

Changing the sorting option should not execute the fuzzy search again.

Clicking Load more should not recalculate all search results.

Use the following dependency structure to review your existing hook.

| Memoized value | Dependencies |
|--------|--------|
| Search index | `companies` |
| Query validation | `query` |
| Search results | Search index and validated query |
| Filtered results | Search results, selected state, selected status |
| Dynamic filter counts | Search results and relevant filter selections |
| Sorted results | Filtered results and sort order |
| Visible results | Sorted results and visible count |

We already introduced several of these optimizations during Steps 4 and 5. Retain those implementations rather than creating duplicate indexes or duplicate search pipelines.

## 8.20 Memoize CompanyCard

Open `src/components/CompanyCard.tsx`\.

Add\:

```typescript
import { memo } from "react";
```

Find the existing component declaration.

Change\:

```tsx
export default function CompanyCard(
  // Existing props
) {
  // Existing component
}
```

To a normal named function\:

```tsx
function CompanyCard(
  // Keep existing typed props
) {
  // Keep existing component implementation
}
```

At the bottom of the file, add\:

```typescript
export default memo(CompanyCard);
```

Do not remove the existing accessibility attributes, highlighting, status badges or metadata formatting.

### Important limitation

Memoizing CompanyCard is most useful when the `result` and other props retain stable references.

For example, when loading more companies, the previously visible results can retain their existing object references.

However, if every search creates completely new result objects, those cards will still re-render. This is expected.

Avoid writing a custom comparison function that checks only the company number. Doing so could prevent updated highlights or match information from appearing.

## 8.21 Memoize the visible results

Open `App.tsx`\.

Ensure `useMemo` is included in your React imports.

Add the following calculation before any conditional return statements\:

```typescript
const visibleResults = useMemo(
  () => results.slice(0, visibleCount),
  [results, visibleCount]
);
```

Find\:

```tsx
results.slice(0, visibleCount).map(
```

Replace it with\:

```tsx
visibleResults.map(
```

Preserve your existing CompanyCard props and unique company-number keys.

## 8.22 Avoid mutating search results

JavaScript's `sort()` method mutates the original array.

Incorrect\:

```typescript
const sortedResults = results.sort(
  (a, b) => b.score - a.score
);
```

Correct\:

```typescript
const sortedResults = [...results].sort(
  (a, b) => b.score - a.score
);
```

If the original array is memoized or shared across filtering operations, mutating it can introduce difficult-to-diagnose bugs.

Check `src/services/filterService.ts` and your search hook for accidental array mutation.

## 8.23 Should we debounce the search engine?

There are two common approaches.

| Immediate search | Debounced search |
|--------|--------|
| Executes after every query change | Executes after a short pause |
| Results appear immediately | Reduces search frequency |
| Suitable for smaller datasets | Useful for expensive operations |
| May become slow at scale | Introduces a deliberate delay |

For our current 600-record dataset, we will retain immediate search unless benchmarking reveals a responsiveness problem.

The 500ms accessibility announcement debounce from Step 7 remains unchanged.

Do not add delays merely because debouncing is considered an advanced technique.

---

# Part D - Search performance benchmarking

## 8.24 What is benchmarking?

Benchmarking means measuring the performance of an operation under controlled conditions.

We will measure\:

- Search index construction time.
- Average search execution time.
- Median execution time.
- 95th percentile execution time.
- Maximum execution time.
- Behavior as the dataset grows.

## 8.25 Understand average, median and P95

Consider ten illustrative search execution times.

Average

# 8 ms

Median

# 5.5 ms

P95 (nearest rank)

# 31 ms

Maximum

# 31 ms

Example measurements for learning purposes.

The average alone can hide slow individual operations.

P95 represents the execution time at or below which approximately 95% of observations fall, according to the chosen percentile method.

This is why professional engineering teams frequently measure latency percentiles.

## 8.26 Create the performance measurement utility

**Create\:** `src/utils/performance.ts`

```typescript

export interface PerformanceStatistics {
  iterations: number;
  average: number;
  median: number;
  p95: number;
  minimum: number;
  maximum: number;
}

export function calculateStatistics(
  samples: number[]
): PerformanceStatistics {

  if (samples.length === 0) {

    throw new Error(
      "Performance samples cannot be empty"
    );

  }

  if (
    samples.some(
      value =>
        !Number.isFinite(value) ||
        value < 0
    )
  ) {

    throw new Error(
      "Invalid performance sample"
    );

  }

  const sorted = [...samples].sort(
    (a, b) => a - b
  );

  const count = sorted.length;

  const middle = Math.floor(count / 2);

  const median =
    count % 2 === 0

      ? (
          sorted[middle - 1] +
          sorted[middle]
        ) / 2

      : sorted[middle];

  const average =
    sorted.reduce(
      (sum, value) => sum + value,
      0
    ) / count;

  const p95Index =
    Math.ceil(count * 0.95) - 1;

  return {

    iterations: count,

    average,

    median,

    p95: sorted[p95Index],

    minimum: sorted[0],

    maximum: sorted[count - 1],

  };
}

export function measureOperation<T>(
  operation: () => T
): {
  result: T;
  duration: number;
} {

  const start = performance.now();

  const result = operation();

  const duration =
    performance.now() - start;

  return {
    result,
    duration,
  };
}
```

### Why use performance.now()?

`performance.now()` provides a monotonic, high-resolution timestamp suitable for measuring execution duration.

Unlike ordinary wall-clock time, it is not affected in the same way by system clock adjustments.

---

# Part E - Generate large synthetic datasets

## 8.27 Why generate synthetic data?

Our original FileSure dataset contains 600 companies, including repeated names and missing historical names.

To evaluate scalability, we need larger datasets without collecting unnecessary real company information.

We will generate deterministic synthetic datasets.

## 8.28 Create the synthetic company generator

**Create\:** `src/benchmarks/generateCompanies.ts`

```typescript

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
```

### Why deterministic data?

If we use `Math.random()` every time, our benchmark dataset changes on each execution.

Deterministic data allows us to compare performance before and after optimization using the same records.

The generated company numbers are synthetic identifiers in a CIN-like format. They do not represent verified company registrations.

The generator intentionally includes duplicate names, different states, multiple statuses and missing historical names.

---

# Part F - Build the benchmark runner

## 8.29 Create searchBenchmark.ts

**Create\:** `src/benchmarks/searchBenchmark.ts`

The benchmark runner below accepts a search-engine factory. This makes it compatible with the indexed search architecture we introduced in Step 4.

```typescript

import type {
  Company,
} from "../types/company";

import {
  generateCompanies,
} from "./generateCompanies";

import {
  calculateStatistics,
  measureOperation,
} from "../utils/performance";

import {
  BENCHMARK_ITERATIONS,
} from "../constants/searchConfig";

type SearchFunction =
  (query: string) => readonly unknown[];

type SearchFactory =
  (companies: Company[]) => SearchFunction;

export function runSearchBenchmark(
  createSearch: SearchFactory,

  sizes: number[] = [
    600,
    10_000,
  ],

  iterations = BENCHMARK_ITERATIONS
) {

  if (
    !Number.isSafeInteger(iterations) ||
    iterations < 1
  ) {

    throw new Error(
      "Invalid benchmark iteration count"
    );

  }

  const reports = [];

  for (const size of sizes) {

    const companies =
      generateCompanies(size);

    const queries = [

      companies[0]?.name ??
        "Chandika Textiles",

      companies[0]?.company_number ??
        "UNKNOWN",

      "Textiles",

      "Chandka",

      "Everline Solutions",

      "Chandika Pvt Ltd",

      "xyz123random",

      "",

    ];

    const indexMeasurement =
      measureOperation(
        () => createSearch(companies)
      );

    const search =
      indexMeasurement.result;

    for (const query of queries) {

      // Warm up the search operation.

      for (let i = 0; i < 3; i++) {

        search(query);

      }

      const samples: number[] = [];

      let resultCount = 0;

      for (
        let i = 0;
        i < iterations;
        i++
      ) {

        const measurement =
          measureOperation(
            () => search(query)
          );

        samples.push(
          measurement.duration
        );

        resultCount =
          measurement.result.length;

      }

      const statistics =
        calculateStatistics(samples);

      reports.push({

        records: size,

        query: query || "(browse)",

        results: resultCount,

        indexMs: Number(
          indexMeasurement.duration.toFixed(2)
        ),

        averageMs: Number(
          statistics.average.toFixed(3)
        ),

        medianMs: Number(
          statistics.median.toFixed(3)
        ),

        p95Ms: Number(
          statistics.p95.toFixed(3)
        ),

        maxMs: Number(
          statistics.maximum.toFixed(3)
        ),

      });

    }

  }

  console.table(reports);

  return reports;
}
```

## 8.30 Connect the existing search engine

Because the exact function signatures in your current Step 4 search service may differ, select the integration matching your implementation.

### Approach A - Search engine factory

If your service creates a search engine that exposes a `search()` method\:

```typescript
const engine =
  createSearchEngine(companies);

engine.search(query);
```

Use this benchmark adapter\:

```typescript
runSearchBenchmark(
  companies => {

    const engine =
      createSearchEngine(companies);

    return query =>
      engine.search(query);

  }
);
```

### Approach B - Separate search index

If your service exposes an index creation function and a separate search function\:

```typescript
const index =
  createSearchIndex(companies);

searchCompanies(index, query);
```

Use\:

```typescript
runSearchBenchmark(
  companies => {

    const index =
      createSearchIndex(companies);

    return query =>
      searchCompanies(index, query);

  }
);
```

### Approach C - Original array-based search function

If your existing function accepts the company array directly\:

```typescript
runSearchBenchmark(
  companies => query =>
    searchCompanies(companies, query)
);
```

With Approach C, index construction performed internally by `searchCompanies()` will be included in the search timing rather than measured separately.

Use the actual function names and parameter order from your existing search service.

## 8.31 Run the benchmark in your browser

Temporarily add the following imports to `src/main.tsx`\:

```typescript
import {
  runSearchBenchmark,
} from "./benchmarks/searchBenchmark";
```

Import the existing search service functions needed by your selected adapter.

At the bottom of `main.tsx`, add\:

```typescript
if (
  import.meta.env.DEV &&
  new URLSearchParams(
    window.location.search
  ).has("benchmark")
) {

  // Insert your selected benchmark adapter here.

}
```

Run\:

```bash
npm run dev
```

Open\:

[localhost](http://localhost:5173/?benchmark=&utm_source=chatgpt.com)

Press `F12` and open the Console.

You should see a table containing the measured performance statistics.

### Example output format

| Records | Query | Average ms | P95 ms |
|--------|--------|--------|--------|
| 600 | Exact name | Measured | Measured |
| 600 | Chandka | Measured | Measured |
| 600 | xyz123random | Measured | Measured |
| 10,000 | Exact name | Measured | Measured |
| 10,000 | Chandka | Measured | Measured |
| 10,000 | xyz123random | Measured | Measured |

Your actual numerical results will appear in the browser console.

## 8.32 Stress test with 100,000 records

Once the 600-record and 10,000-record benchmarks complete successfully, change the benchmark arguments to\:

```typescript
runSearchBenchmark(
  yourSearchFactory,
  [100_000],
  3
);
```

Here, `yourSearchFactory` represents the adapter callback you selected above.

Start with only three iterations because large fuzzy searches can temporarily block the browser's main thread.

If performance is acceptable, increase the iteration count gradually. Three iterations are suitable for an initial stress test but insufficient for a reliable latency distribution.

Run this in a separate browser tab and avoid running it on the production application.

## 8.33 Record your actual benchmark results

Enter the P95 search times measured for a representative fuzzy query such as `Chandka`\.

## FileSure benchmark results

Enter measured P95 execution times in milliseconds.

### Benchmarking limitations

This benchmark measures synchronous search execution. It does not measure the entire user experience, including network loading, React rendering, browser painting or memory consumption.

Repeated identical queries can also benefit from caching and JavaScript engine warm-up. For a more comprehensive benchmark, test different queries and repeat the measurements in a production build.

Remove the temporary benchmark imports and execution block from `main.tsx` after completing the measurements.

---

# Part G - React performance profiling

## 8.34 Use React Developer Tools

Install the React Developer Tools browser extension.

Official reference: [react.dev](https://react.dev/learn/react-developer-tools?utm_source=chatgpt.com)

Open FileSure and launch Chrome DevTools.

Navigate to the Profiler tab, start recording, perform a company search, change a filter, change the sorting option, click Load more and stop recording.

Inspect the recorded commits to understand which components rendered and how long those renders took.

## 8.35 Add a temporary React Profiler

Open `src/main.tsx`\.

Add\:

```typescript
import { Profiler } from "react";
```

Temporarily wrap your existing App component\:

```tsx
<Profiler
  id="FileSure"
  onRender={(
    id,
    phase,
    actualDuration,
    baseDuration
  ) => {

    console.table({

      component: id,

      phase,

      actualDuration:
        actualDuration.toFixed(2),

      baseDuration:
        baseDuration.toFixed(2),

    });

  }}
>

  <App />

</Profiler>
```

Keep the existing StrictMode and other application wrappers.

| Profiler value | Meaning |
|--------|--------|
| `id` | Identifier of the profiled subtree |
| `phase` | Mount or update phase |
| `actualDuration` | Time spent rendering during the current update |
| `baseDuration` | Estimated rendering cost without memoization benefits |

Development mode and React StrictMode can affect observed rendering behavior. Use profiling to identify relative bottlenecks rather than treating development timings as production guarantees.

Remove the temporary profiler after testing.

## 8.36 Why pagination improves rendering performance

FileSure already displays an initial batch of 20 companies instead of rendering all 600 at once.

Number of visible company cards

> **Slider**
>
> Current value unavailable.
>
> **Range:** 20 to 600
>
> **Step:** 20
>
> **Scale labels:** 20 - 20 · 300 - 300 · 600 - 600

Rendered

cards not rendered

Initial dataset rendered

# %

Card rendering avoided

# %

Illustrates the number of rendered cards, not a measured percentage reduction in execution time.

Rendering 20 cards initially avoids creating the remaining 580 card components.

However, Load more progressively increases the number of rendered cards. For substantially larger datasets, traditional pagination or list virtualization may be preferable.

---

# Part H - Error boundaries and application reliability

## 8.37 What is an error boundary?

An error boundary is a React component that catches certain errors thrown while rendering its descendant components and displays a fallback interface instead of allowing the entire application interface to disappear.

Imagine a company card encounters an unexpected data-formatting error.

Without an error boundary, the application may display a blank screen.

With an error boundary, FileSure can display a helpful recovery message.

Without error boundary

Blank application

With error boundary

Something went wrong

Try reloading FileSure.

Reload application

## 8.38 Create ErrorBoundary.tsx

**Create\:** `src/components/ErrorBoundary.tsx`

```tsx

import {
  Component,
} from "react";

import type {
  ErrorInfo,
  ReactNode,
} from "react";

import {
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

interface ErrorBoundaryProps {

  children: ReactNode;

}

interface ErrorBoundaryState {

  hasError: boolean;

}

export default class ErrorBoundary
  extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
  > {

  state: ErrorBoundaryState = {

    hasError: false,

  };

  static getDerivedStateFromError(
    _error: Error
  ): ErrorBoundaryState {

    return {

      hasError: true,

    };

  }

  componentDidCatch(
    error: Error,
    errorInfo: ErrorInfo
  ) {

    if (import.meta.env.DEV) {

      console.error(
        "FileSure rendering error:",
        error,
        errorInfo.componentStack
      );

    }

  }

  render() {

    if (this.state.hasError) {

      return (

        <main
          className="fatal-error"
        >

          <section
            className="fatal-error-card"
            aria-labelledby="fatal-error-title"
          >

            <AlertTriangle
              size={48}
              aria-hidden="true"
            />

            <h1 id="fatal-error-title">

              Something went wrong

            </h1>

            <p role="alert">

              FileSure encountered an
              unexpected problem.

              Please reload the application
              and try again.

            </p>

            <button
              type="button"
              onClick={() =>
                window.location.reload()
              }
            >

              <RefreshCw
                size={18}
                aria-hidden="true"
              />

              Reload application

            </button>

          </section>

        </main>

      );

    }

    return this.props.children;

  }

}
```

If your ESLint configuration reports `_error` as unused, remove that parameter. The method does not need to inspect the error to return the fallback state.

### Understand the class component

| Method | Responsibility |
|--------|--------|
| `state` | Tracks whether an error occurred |
| `getDerivedStateFromError()` | Updates state after a descendant error |
| `componentDidCatch()` | Handles error reporting |
| `render()` | Displays the normal application or fallback |

Although most of FileSure uses functional components, React's built-in error boundary lifecycle methods are implemented through class components.

## 8.39 Style the fallback interface

Append the following to `src/App.css`\.

```css
.fatal-error {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: #f4f7fb;
}

.fatal-error-card {
  width: 100%;
  max-width: 480px;
  padding: clamp(1rem, 5vw, 2.5rem);
  background: #ffffff;
  border: 1px solid #dce3ec;
  border-radius: 16px;
  text-align: center;
  overflow-wrap: anywhere;
}

.fatal-error-card > svg {
  color: #92400e;
  margin-bottom: 1rem;
}

.fatal-error-card h1 {
  color: #11253f;
  font-size: 1.5rem;
}

.fatal-error-card p {
  color: #475569;
  line-height: 1.7;
  margin-block: 1rem;
}

.fatal-error-card button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.75rem 1.25rem;
  background: #1d4ed8;
  color: #ffffff;
  border: 0;
  border-radius: 8px;
}
```

## 8.40 Integrate the error boundary

Open `src/main.tsx`\.

Add\:

```typescript
import ErrorBoundary
  from "./components/ErrorBoundary";
```

Your root rendering structure should resemble\:

```tsx
createRoot(
  document.getElementById("root")!
).render(

  <StrictMode>

    <ErrorBoundary>

      <App />

    </ErrorBoundary>

  </StrictMode>

);
```

Preserve your existing imports and any additional wrappers.

## 8.41 Test the error boundary

Temporarily create this component inside `App.tsx`, outside the App function.

```tsx
function CrashTest(): never {

  throw new Error(
    "Intentional error boundary test"
  );

}
```

Temporarily render\:

```tsx
<CrashTest />
```

Inside the successful App JSX.

The application should display the error boundary fallback.

Remove the test component and its JSX usage, save the file and reload the application.

**Never leave intentional crash code in the final application.**

## 8.42 What error boundaries cannot catch

| Error category | Caught by error boundary? |
|--------|--------|
| Descendant rendering error | Yes |
| Descendant lifecycle error | Generally yes |
| Ordinary event handler error | No |
| Arbitrary asynchronous callback error | No |
| Network request rejection | Not automatically |
| Error inside the boundary itself | No |
| Browser tab running out of memory | No guarantee |

We still need `try...catch` for asynchronous data loading, network requests and other operations.

---

# Part I - Security engineering

## 8.43 Understand FileSure's security model

FileSure is currently a client-side company directory application.

It does not require authentication, payment processing or a private database.

Nevertheless, frontend security is important because FileSure processes user-controlled search queries and externally loaded CSV data.

## 8.44 Prevent cross-site scripting

Cross-site scripting occurs when untrusted content is interpreted as executable code inside a browser.

Consider this search input\:

```html
<script>alert("test")</script>
```

In FileSure, this should be treated as ordinary text.

### Unsafe rendering

```tsx
<div
  dangerouslySetInnerHTML={{
    __html: query,
  }}
/>
```

Do not use this approach for untrusted company data or search queries.

### Safe rendering

```tsx
<div>{query}</div>
```

React escapes text rendered through ordinary JSX expressions.

### Review the highlighting component

Open the `HighlightedText.tsx` component developed in Step 6.

Highlighted matches should be rendered using React elements\:

```tsx
<mark className="search-highlight">
  {matchedText}
</mark>
```

Avoid building HTML strings and injecting them into the DOM.

Also ensure that any dynamically constructed regular expression escapes special characters in the query.

```typescript
export function escapeRegExp(
  value: string
): string {

  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

}
```

If your existing highlighting utility already escapes regular expressions, retain that implementation.

This prevents queries containing brackets, parentheses or other regex metacharacters from unexpectedly changing the pattern or causing syntax errors.

## 8.45 Input validation vs sanitization vs escaping

| Technique | Responsibility |
|--------|--------|
| Validation | Determines whether input is acceptable |
| Normalization | Converts input into a consistent representation |
| Sanitization | Removes or transforms unsafe content for a specific context |
| Escaping | Prevents text from being interpreted as executable syntax |

These are different security mechanisms.

Our input validator controls search behavior. React's normal JSX escaping protects ordinary text rendering. Neither should be treated as a complete solution for every possible security vulnerability.

## 8.46 Strengthen CSV data loading

Open `src/services/companyService.ts`\.

Our existing service already validates required columns, company statuses, dates, paid-up capital and duplicate company numbers.

We will add a resource limit and request timeout.

Add these constants near the top\:

```typescript
const MAX_DATASET_BYTES =
  10 * 1024 * 1024;

const MAX_COMPANY_RECORDS =
  100_000;

const REQUEST_TIMEOUT_MS =
  15_000;
```

Create the following helper function in the same file.

```typescript

async function fetchCompanyCsv():
  Promise<string> {

  const controller =
    new AbortController();

  const timeoutId =
    window.setTimeout(

      () => controller.abort(),

      REQUEST_TIMEOUT_MS

    );

  try {

    const response = await fetch(

      `${import.meta.env.BASE_URL}` +
      `data/companies.csv`,

      {
        signal: controller.signal,
      }

    );

    if (!response.ok) {

      throw new Error(
        "Unable to load the company dataset"
      );

    }

    const contentLength =
      response.headers.get(
        "content-length"
      );

    if (
      contentLength !== null &&
      Number(contentLength) >
        MAX_DATASET_BYTES
    ) {

      throw new Error(
        "Company dataset is too large"
      );

    }

    const blob =
      await response.blob();

    if (
      blob.size > MAX_DATASET_BYTES
    ) {

      throw new Error(
        "Company dataset is too large"
      );

    }

    return await blob.text();

  } catch (error) {

    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {

      throw new Error(

        "The company dataset request timed out",

        { cause: error }

      );

    }

    throw error;

  } finally {

    window.clearTimeout(timeoutId);

  }

}
```

Inside your existing `loadCompanies()` function, replace the original fetch and `response.text()` statements with\:

```typescript
const csvText =
  await fetchCompanyCsv();
```

Immediately after the Papa Parse operation and its parsing error checks, add\:

```typescript
if (
  parsed.data.length >
  MAX_COMPANY_RECORDS
) {

  throw new Error(
    "Company dataset exceeds the record limit"
  );

}
```

Keep all existing schema and row validation.

### Important limitation

The blob size check occurs after the browser receives the response. It prevents oversized data from proceeding to parsing but is not a strict network download or memory limit.

For untrusted, large remote datasets, a streaming reader with a running byte limit would be more robust.

For our current bundled CSV file, this simpler protection is reasonable.

## 8.47 Understand AbortController

```svg
<svg viewBox="0 0 340 170" width="100%" xmlns="http://www.w3.org/2000/svg"><text x="10" y="18" font-size="12" font-weight="bold" fill="currentColor">Normal request</text><line x1="20" y1="45" x2="320" y2="45" stroke="currentColor" opacity=".25" /><circle cx="20" cy="45" r="5" fill="#2563eb" /><path d="M20 45 H100" stroke="#16a34a" stroke-width="5" /><circle cx="100" cy="45" r="5" fill="#16a34a" /><text x="20" y="65" font-size="10" fill="currentColor">Start</text><text x="100" y="65" font-size="10" fill="#16a34a" text-anchor="middle">Completed</text><text x="10" y="97" font-size="12" font-weight="bold" fill="currentColor">Slow request</text><line x1="20" y1="124" x2="320" y2="124" stroke="currentColor" opacity=".25" /><path d="M20 124 H280" stroke="#d97706" stroke-width="4" stroke-dasharray="6 4" /><circle cx="20" cy="124" r="5" fill="#2563eb" /><circle cx="280" cy="124" r="6" fill="#dc2626" /><path d="M280 107 V141" stroke="#dc2626" stroke-dasharray="3 2" /><text x="20" y="150" font-size="10" fill="currentColor">0 seconds</text><text x="280" y="150" font-size="10" fill="#dc2626" text-anchor="middle">15s: Abort</text></svg>
```

Instead of leaving the user waiting indefinitely, we abort the request after the configured timeout and allow the existing retry interface to handle recovery.

## 8.48 Audit npm dependencies

Run\:

```bash
npm audit
```

To review production dependencies specifically\:

```bash
npm audit --omit=dev
```

To inspect outdated packages\:

```bash
npm outdated
```

If vulnerabilities are reported, review the affected dependency, severity, available fix and whether the vulnerable functionality is used.

You can consider\:

```bash
npm audit fix
```

But do not blindly execute\:

```bash
npm audit fix --force
```

Forced updates can introduce breaking dependency changes.

Always rerun lint, build and tests after updating packages.

## 8.49 Protect sensitive information

FileSure's `public/data/companies.csv` file is publicly downloadable by anyone who can access the deployed application.

Similarly, Vite environment variables beginning with `VITE_` can be exposed to frontend code.

Never place private API keys, database passwords, authentication secrets or confidential company records in these locations.

A frontend environment variable is not a secure secret-storage mechanism.

For deployment, we will also consider appropriate HTTP security headers, including Content Security Policy, during Step 10.

---

# Part J - Scalability and future architecture

## 8.50 What is scalability?

Scalability is an application's ability to handle increased workloads without unacceptable degradation in performance or reliability.

For FileSure, scalability involves more company records, more complex searches, more filters and potentially more concurrent users.

Our current application performs search operations on each user's device.

That is a sensible architecture for a small public dataset, but it has limitations as data grows.

## 8.51 Architecture comparison

## 8.52 When should we change architecture?

| Dataset scale | Architecture to evaluate |
|--------|--------|
| 600 records | Current client-side Fuse.js |
| 10,000 records | Indexed client-side search |
| 100,000 records | Web Worker or server-side search |
| 1 million records | Backend search infrastructure |
| Frequently updated data | Backend API and persistent database |

These are illustrative planning ranges, not universal limits. The correct architecture depends on measured latency, memory consumption, update frequency and device capabilities.

### Web Workers

A Web Worker allows JavaScript computation to execute outside the main UI thread.

If fuzzy searching becomes expensive, we could move the search index and search computation into a worker.

The main React thread would send queries to the worker and receive results asynchronously.

This can improve UI responsiveness, although it does not necessarily reduce the total computational work.

### Server-side search

For a substantially larger company directory, possible technologies include PostgreSQL with trigram similarity, Elasticsearch, OpenSearch, Typesense or Meilisearch.

A backend could handle indexing, pagination, filtering, authentication where required and centralized data updates.

For our current 600-record assignment, introducing a backend solely for scalability would add unnecessary complexity.

---

# Part K - Automated edge-case testing

## 8.53 Create edgeCases.test.ts

**Create\:** `src/tests/edgeCases.test.ts`

```typescript

import {
  describe,
  it,
  expect,
} from "vitest";

import {
  validateSearchQuery,
} from "../utils/validateSearchQuery";

import {
  generateCompanies,
} from "../benchmarks/generateCompanies";

describe("Advanced search input validation", () => {

  it("accepts an empty query", () => {

    expect(
      validateSearchQuery("")
    ).toEqual({

      valid: true,
      kind: "empty",
      query: "",

    });

  });

  it("accepts whitespace-only input", () => {

    expect(
      validateSearchQuery("   ").kind
    ).toBe("empty");

  });

  it("accepts exactly 150 characters", () => {

    expect(
      validateSearchQuery(
        "a".repeat(150)
      ).valid
    ).toBe(true);

  });

  it("rejects 151 characters", () => {

    expect(
      validateSearchQuery(
        "a".repeat(151)
      ).kind
    ).toBe("too-long");

  });

  it("rejects excessive whitespace input", () => {

    expect(
      validateSearchQuery(
        " ".repeat(151)
      ).kind
    ).toBe("too-long");

  });

  it("normalizes repeated whitespace", () => {

    expect(
      validateSearchQuery(
        "  Chandika   Textiles  "
      )
    ).toEqual({

      valid: true,
      kind: "search",
      query: "Chandika Textiles",

    });

  });

  it("normalizes compatible Unicode", () => {

    expect(
      validateSearchQuery("ＡＢＣ")
    ).toEqual({

      valid: true,
      kind: "search",
      query: "ABC",

    });

  });

  it("removes zero-width spaces", () => {

    expect(
      validateSearchQuery(
        "Chan\u200Bdika"
      )
    ).toEqual({

      valid: true,
      kind: "search",
      query: "Chandika",

    });

  });

  it("rejects invisible-only input", () => {

    expect(
      validateSearchQuery(
        "\u200B\u200B"
      ).kind
    ).toBe("invalid-content");

  });

  it("rejects emoji-only input", () => {

    expect(
      validateSearchQuery(
        "😀😀"
      ).kind
    ).toBe("invalid-content");

  });

  it("rejects symbols-only input", () => {

    expect(
      validateSearchQuery(
        "!@#$%^&*"
      ).kind
    ).toBe("invalid-content");

  });

  it("accepts numeric searches", () => {

    expect(
      validateSearchQuery(
        "100000"
      ).valid
    ).toBe(true);

  });

  it("accepts non-English letters", () => {

    expect(
      validateSearchQuery(
        "தமிழ்"
      ).valid
    ).toBe(true);

  });

  it("accepts ordinary punctuation", () => {

    expect(
      validateSearchQuery(
        "A & B Pvt. Ltd."
      ).valid
    ).toBe(true);

  });

  it("rejects normalization expansion", () => {

    expect(
      validateSearchQuery(
        "\uFB03".repeat(51)
      ).kind
    ).toBe("too-long");

  });

  it("preserves HTML-like input as text", () => {

    const query =
      "<script>alert(1)</script>";

    expect(
      validateSearchQuery(query)
    ).toEqual({

      valid: true,
      kind: "search",
      query,

    });

  });

});

describe("Synthetic company datasets", () => {

  it("generates the requested record count", () => {

    expect(
      generateCompanies(600)
    ).toHaveLength(600);

  });

  it("generates unique company numbers", () => {

    const companies =
      generateCompanies(1000);

    const numbers = new Set(

      companies.map(
        company => company.company_number
      )

    );

    expect(numbers.size).toBe(1000);

  });

  it("includes missing previous names", () => {

    expect(

      generateCompanies(600).some(
        company => company.old_name === null
      )

    ).toBe(true);

  });

  it("includes duplicate current names", () => {

    const companies =
      generateCompanies(600);

    const names = new Set(

      companies.map(
        company => company.name
      )

    );

    expect(names.size).toBeLessThan(
      companies.length
    );

  });

  it("generates deterministic records", () => {

    expect(
      generateCompanies(20)
    ).toEqual(
      generateCompanies(20)
    );

  });

  it("rejects invalid dataset sizes", () => {

    expect(
      () => generateCompanies(-1)
    ).toThrow();

  });

  it("rejects oversized datasets", () => {

    expect(
      () => generateCompanies(100_001)
    ).toThrow();

  });

  it("supports an empty synthetic dataset", () => {

    expect(
      generateCompanies(0)
    ).toEqual([]);

  });

});
```

This file adds **24 automated tests**\.

The HTML-like input test verifies validation behavior only. It does not independently prove that the rendered application is protected against XSS.

---

## 8.54 Create performance.test.ts

**Create\:** `src/tests/performance.test.ts`

```typescript

import {
  describe,
  it,
  expect,
} from "vitest";

import {
  calculateStatistics,
  measureOperation,
} from "../utils/performance";

describe("Performance statistics", () => {

  it("calculates the average", () => {

    expect(

      calculateStatistics(
        [10, 20, 30]
      ).average

    ).toBe(20);

  });

  it("calculates an odd-length median", () => {

    expect(

      calculateStatistics(
        [30, 10, 20]
      ).median

    ).toBe(20);

  });

  it("calculates an even-length median", () => {

    expect(

      calculateStatistics(
        [10, 20, 30, 40]
      ).median

    ).toBe(25);

  });

  it("calculates the nearest-rank P95", () => {

    const samples = Array.from(

      { length: 100 },

      (_, index) => index + 1

    );

    expect(

      calculateStatistics(samples).p95

    ).toBe(95);

  });

  it("calculates minimum and maximum", () => {

    const statistics =
      calculateStatistics(
        [40, 5, 10, 20]
      );

    expect(
      statistics.minimum
    ).toBe(5);

    expect(
      statistics.maximum
    ).toBe(40);

  });

  it("supports a single sample", () => {

    expect(
      calculateStatistics([5])
    ).toEqual({

      iterations: 1,
      average: 5,
      median: 5,
      p95: 5,
      minimum: 5,
      maximum: 5,

    });

  });

  it("does not mutate input samples", () => {

    const samples = [30, 10, 20];

    calculateStatistics(samples);

    expect(samples).toEqual(
      [30, 10, 20]
    );

  });

  it("rejects empty samples", () => {

    expect(
      () => calculateStatistics([])
    ).toThrow();

  });

  it("rejects negative samples", () => {

    expect(

      () => calculateStatistics(
        [10, -5]
      )

    ).toThrow();

  });

  it("rejects non-finite samples", () => {

    expect(

      () => calculateStatistics(
        [10, Infinity]
      )

    ).toThrow();

  });

  it("returns the measured operation result", () => {

    const measurement =
      measureOperation(
        () => 2 + 3
      );

    expect(
      measurement.result
    ).toBe(5);

  });

  it("returns a non-negative duration", () => {

    const measurement =
      measureOperation(
        () => "FileSure"
      );

    expect(
      measurement.duration
    ).toBeGreaterThanOrEqual(0);

  });

});
```

This file adds **12 automated tests**\.

Notice that we do not assert that a search must always complete within an exact number of milliseconds in our ordinary unit tests.

Timing-based assertions can become unreliable because different machines and CI environments have different performance characteristics.

## 8.55 Updated automated testing coverage

Expected total automated tests

# 107 tests

---

New tests introduced in Step 8

## \+36

This expected total assumes that all 71 tests from the previous stages remain unchanged.

---

# Part L - Manual stress testing

## 8.56 Test unusual application conditions

**Manual regression checklist**

/

## 8.57 Test network failure using Chrome DevTools

Open FileSure, press `F12` and navigate to the Network tab.

Select the Offline network condition and reload the page.

Because FileSure is a client-side application, a full offline reload might prevent the application itself from loading. To specifically test the CSV error handler, use DevTools request blocking for `data/companies.csv` while allowing the application assets to load.

Expected behavior\:

## Unable to load company data

Please check your connection and try again.

Try again

Disable request blocking and activate the existing retry button. The company directory should recover.

## 8.58 Test production performance

Run\:

```bash
npm run build
```

Then\:

```bash
npm run preview
```

Open the URL displayed in the terminal, typically\:

[localhost](http://localhost:4173/?utm_source=chatgpt.com)

Use the production preview to perform normal searches and record browser performance using the Performance tab.

The temporary development-only benchmark will not run in this build. That is intentional.

Inspect long tasks, JavaScript execution, layout and rendering activity.

---

# Part M - Run all quality checks

## 8.59 Execute the development checks

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run test
```

```bash
npm audit
```

```bash
npm run dev
```

### Expected test summary

Expected terminal output

---

Test Files    6 passed (6)

Tests         107 passed (107)

This is the expected test count, not an actual test execution report.

---

# Part N - Interview preparation

## 8.60 Important interview questions

### Q1. How did you optimize FileSure's performance?

I reused the search index, separated memoized search, filtering and sorting operations, limited fuzzy matching for very short queries, memoized company cards and used incremental rendering to avoid displaying all company records simultaneously.

### Q2. What is memoization?

Memoization is an optimization technique that reuses previously calculated results when the relevant inputs remain unchanged, reducing unnecessary computation.

### Q3. What is the difference between useMemo and useCallback?

`useMemo` memoizes a calculated value, whereas `useCallback` memoizes a function reference.

### Q4. What is React.memo?

React.memo is a higher-order component that can prevent unnecessary component rendering when the component's props remain unchanged.

### Q5. What is an edge case?

An edge case is an unusual input or operating condition that occurs outside normal usage or near the boundaries of expected behavior.

### Q6. How did you benchmark FileSure?

I developed a benchmark utility using `performance.now()` and deterministic synthetic datasets. It measures index construction, average search time, median latency, P95 latency and maximum execution time.

Use this answer after running the benchmarks yourself, and include your actual measurements.

### Q7. Why is P95 latency important?

P95 helps identify slower operations that may not be apparent from average execution time alone.

### Q8. What is an error boundary?

An error boundary is a React component that catches certain descendant rendering errors and displays a fallback interface, improving application reliability.

### Q9. Can error boundaries catch every JavaScript error?

No. Ordinary event handler errors, arbitrary asynchronous callback errors and errors inside the boundary itself require separate handling.

### Q10. What is XSS?

Cross-site scripting is a vulnerability in which untrusted content is interpreted as executable browser code. FileSure uses ordinary JSX text rendering instead of injecting untrusted HTML.

### Q11. What is AbortController?

AbortController allows applications to cancel supported asynchronous operations, such as fetch requests. I used it to implement a timeout for loading the company dataset.

### Q12. Why did you choose client-side search instead of a backend?

The original dataset contains only 600 public synthetic company records. Client-side indexed search provides a simpler architecture without requiring a backend server. I would reconsider the architecture if measured performance or data requirements changed.

### Q13. How would you scale FileSure to one million companies?

I would evaluate moving search and filtering to a backend service with persistent storage, indexed search, server-side pagination and appropriate caching.

### Q14. What is a Web Worker?

A Web Worker allows JavaScript computation to execute in a separate thread from the main browser UI thread, helping maintain interface responsiveness during expensive operations.

### Q15. Why should we measure before optimizing?

Optimization introduces complexity and can sometimes make performance worse. Measuring identifies actual bottlenecks and allows us to verify whether changes provide meaningful improvements.

---

## 8.61 Knowledge assessment

**Step 8 knowledge test**

15 questions

[Check answers]

---

# Part O - Save the development milestone

## 8.62 Commit your changes

Before committing, ensure that the temporary benchmark invocation, intentional crash test and temporary React Profiler have been removed from the application entry points.

Run\:

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "feat: improve search validation performance security and reliability"
```

```bash
git log --oneline
```

---

# Senior developer review

## FileSure development roadmap

**Development roadmap**

# 80%

Stage 8 of 10. Completion requires local verification.

## Engineering decisions and limitations

| Decision | Selected approach |
|--------|--------|
| Maximum query length | 150 UTF-16 code units |
| Minimum fuzzy query length | 3 |
| Search strategy | Immediate indexed hybrid search |
| Performance goal | P95 at or below 50ms for baseline |
| Benchmark datasets | 600, 10,000 and 100,000 synthetic records |
| Normal benchmark iterations | 30 per query |
| Initial stress-test iterations | 3 per query |
| Dataset request timeout | 15 seconds |
| Dataset size limit | 10 MiB |
| Dataset record limit | 100,000 |
| Rendering optimization | Memoization and incremental rendering |
| Error recovery | React error boundary and reload |
| Security approach | Validation, safe rendering and dependency auditing |
| Backend migration | Deferred until justified by requirements |

**Important verification requirements\:** I selected these thresholds as reasonable engineering defaults, rather than deriving them from measured FileSure performance. I have not inspected or executed your current local source code, so the integration snippets must be matched to your existing Step 4-7 function signatures.

The synthetic benchmark does not perfectly reproduce the distribution of the original company dataset. The validator also removes selected invisible Unicode characters and rejects symbols-only queries, which is a deliberate search policy for this directory but could require revision for broader international datasets.

The new unit tests verify validation, synthetic data generation and performance calculations. They do not establish complete application security, browser performance or error-boundary correctness. Those require the manual and integration testing described above.

---

## Step 8 completion checklist

**Step 8 implementation progress**

/

# %

[Continue to Step 9]

---

# Coming next - Step 9: Comprehensive Testing and Senior Developer Code Review

In Step 9, we will evaluate FileSure from the perspective of a senior software engineer reviewing a candidate's technical assignment before approving it for deployment.

**Complete Step 8, record your actual benchmark results and verify the expected 107 automated tests before proceeding.**

## Prompt:
12/28/2026, 5:02:50 PM

Step 8 completed successfully. Teach me Step 9: Comprehensive software testing and senior developer code review for FileSure, including unit testing, integration testing, React Testing Library, end-to-end testing with Playwright, test coverage, search accuracy evaluation, code quality, maintainability and final acceptance testing.

## Response:
12/28/2026, 5:04:08 PM · gpt-6-2

# Step 9 - Comprehensive Software Testing and Senior Developer Code Review

(Step 8 completed)

Stage 9 of 10

We have reached the final engineering stage before deploying FileSure.

Until now, we have been developing the application from the perspective of a software developer. Today, we will also approach it from the perspective of a QA engineer, software architect and senior developer reviewing a candidate's technical assignment.

Our objective is to demonstrate that FileSure is not merely a working application, but a **tested, reliable, maintainable and deployment-ready software product.**

## 9.1 Learning objectives

| Topic | What you will learn |
|--------|--------|
| Unit testing | Testing individual functions |
| Integration testing | Testing multiple components together |
| React Testing Library | Testing React from the user's perspective |
| Playwright | Automating real browser interactions |
| Regression testing | Ensuring existing features remain functional |
| Test coverage | Measuring how much code is exercised |
| Search accuracy | Precision, recall, F1-score and MRR |
| Code quality | Reviewing readability and correctness |
| Maintainability | Organizing code for future developers |
| Acceptance testing | Verifying original project requirements |

## 9.2 Our current engineering position

Original dataset

# 600

Company records

Expected existing tests

# 107

From previous stages

Browser testing targets

# 3

Chromium, Firefox, WebKit

Initial coverage goal

# 80%+

Statement and line coverage

The 107 tests are the expected total from our previous implementation plan. We will verify the actual count using your local test runner rather than assuming every test exists or passes.

---

# Part A - Software testing fundamentals

## 9.3 What is software testing?

Software testing is the process of evaluating an application to determine whether it behaves according to its requirements.

Consider a FileSure user searching for `Chandka`\.

A developer might check whether the search returns some companies. A QA engineer goes further and checks whether\:

- The intended company appears despite the spelling mistake.
- Relevant companies appear before unrelated companies.
- State and status filters continue working.
- Duplicate company names remain distinguishable.
- The application remains responsive.
- Keyboard and screen reader users can access the results.
- No unexpected JavaScript errors occur.

Testing is about verifying correctness, not merely checking whether the application opens.

## 9.4 The software testing pyramid

```svg
<svg viewBox="0 0 340 265" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M170 10 L220 85 H120 Z" fill="#7c3aed" fill-opacity=".85" /><path d="M117 90 H223 L270 160 H70 Z" fill="#2563eb" fill-opacity=".85" /><path d="M67 165 H273 L325 245 H15 Z" fill="#0f766e" fill-opacity=".9" /><text x="170" y="57" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="bold">E2E</text><text x="170" y="122" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="bold">Integration tests</text><text x="170" y="140" font-size="10" fill="#ffffff" text-anchor="middle">React Testing Library</text><text x="170" y="199" font-size="16" fill="#ffffff" text-anchor="middle" font-weight="bold">Unit tests</text><text x="170" y="219" font-size="11" fill="#ffffff" text-anchor="middle">Vitest</text><text x="170" y="261" font-size="10" fill="currentColor" text-anchor="middle">Many fast tests, fewer expensive browser tests</text></svg>
```

---

## 9.5 Testing types in FileSure

| Testing type | FileSure example |
|--------|--------|
| Positive testing | Search using a valid company number |
| Negative testing | Search using invalid symbols |
| Boundary testing | Enter exactly 150 and then 151 characters |
| Regression testing | Verify fuzzy search after adding filters |
| Integration testing | Search and filter simultaneously |
| End-to-end testing | Open FileSure and complete a company search |
| Performance testing | Measure P95 search latency |
| Accessibility testing | Navigate using keyboard and screen reader |
| Security testing | Verify HTML-like input is safely rendered |
| Acceptance testing | Verify every original requirement |

## 9.6 The AAA testing pattern

Professional tests commonly follow the **Arrange, Act, Assert** pattern.

**Arrange**

Prepare data

**Act**

Execute code

**Assert**

Verify result

Example\:

```typescript
it("normalizes company abbreviations", () => {
  // Arrange
  const input = "ABC Pvt. Ltd.";

  // Act
  const result = normalizeCompanyName(input);

  // Assert
  expect(result).toBe("abc private limited");
});
```

A good test should have a clear purpose, predictable input and meaningful assertion.

---

# Part B - Configure the professional testing environment

## 9.7 Technologies we will use

[![Vitest · GitHub](https://images.openai.com/static-rsc-4/x8UbgqVLMCalLkKy2t5_iqcQs5-407RgHJ8uNYfMrqU-a2jmLvVhqKzQ1gb9lvz15-NekGA3nWxyMwb53ltVbfNW0Wf22Ovu4yHKLw30qEt33q91S3Ova3__btvIjQ7ap7sj08pp41XM5vne0yiwzVCnQbDZT5nPv9Y0LRHfDY-d-AQipj3XYCTS3wNR5Rwv?purpose=fullsize)](https://github.com/vitest-dev)

**Vitest**

Unit testing, assertions, mocking and coverage reporting.

---

[![Migrating from enzyme to testing-library/react | geOps](https://images.openai.com/static-rsc-4/KVgCpfLOQgW3c9qTVyBi9R3HQizfiMXVSPLigfgk2ceJfFsdyLwUw3PKOMeUSjWTa1v6GS12t_iWhjGgJYS1pnbyFeRolTOhw1j7y4-kzy0cs8B_UcCKAMX_0jxmeT-4kslflg-qFoIf1PRgad7uRdWC7NQAyt_zzgA7MoHY8ERxuJ2yT_yaQkNxg45zAw0m?purpose=fullsize)](https://geops.com/en/blog/migration-enzyme-react-testing-library)

**React Testing Library**

Testing React components through user-visible behavior.

---

[![Playwright — Features and Comparison | by leedohyung28 | Medium](https://images.openai.com/static-rsc-4/UjQpKtNbfc6hWAEX5znMG3HAQL95ff5Ddio8HPK0mVT1MWsAfwcAJGZTmCoAUg3ZoFsIsn29nG_Ipx_voBXFd4136l-9a4m0jHs8P9lgmAaOh5zMx463BEaYgLjujcd352n2SBJ9yTUOj92NffqKrtOcVfimWDYeqLOiQprQ_vqyYjtWVTkwspB-TU-y_-sq?purpose=fullsize)](https://medium.com/%40dhleee0123/playwright-features-and-comparison-e5d6deb6a4de)

**Playwright**

Automated cross-browser end-to-end testing.

---

[![ESLint Playground - ESLint - Extensible mediante plugins, analizador de errores en JavaScript](https://images.openai.com/static-rsc-4/x_CPoCiUIsWuP3JJma5DaOfY4aKFqs7bJ4_Gu2UW1B5m-Ra7d2UNM0ECJThKXS1hCY69qsXMpVelmHfatbQwpsA-ShrSw6t3bvx9jJUqjxvUxGyLk1mxyv9NiR1nKsocNLwY59ecRf0IawC_zMQ7RLw_7WSGOcjtDA-EujnNHeXVBGm9JgRd9udh_YrjkOp9?purpose=fullsize)](https://es.eslint.org/play/)

**ESLint**

Static code analysis and code quality enforcement.

## 9.8 Install testing dependencies

Open the FileSure project in VS Code and execute the following commands in the project root.

### Install React Testing Library

```bash
npm install -D @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event jsdom
```

### Install Vitest coverage

```bash
npm install -D @vitest/coverage-v8
```

The coverage package version should match your installed Vitest version. If npm reports a peer dependency conflict, check\:

```bash
npm ls vitest @vitest/coverage-v8
```

Install the coverage package with the matching Vitest version rather than forcing incompatible dependencies.

### Install Playwright

```bash
npm install -D @playwright/test
```

### Install browser binaries

```bash
npx playwright install
```

Playwright will install the browser binaries required for testing Chromium, Firefox and WebKit.

### Install automated accessibility testing

```bash
npm install -D @axe-core/playwright
```

We will use axe to automatically detect common accessibility violations in the actual FileSure interface.

## 9.9 Updated folder structure

```text
filesure/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
│   ├── benchmarks/
│   ├── components/
│   ├── constants/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── utils/
│   │
│   ├── evaluation/                    [New]
│   │   ├── searchMetrics.ts
│   │   └── searchCases.ts
│   │
│   ├── tests/
│   │   ├── setup.ts                   [New]
│   │   ├── fixtures/
│   │   │   └── companies.ts           [New]
│   │   ├── integration/
│   │   │   ├── SearchBar.test.tsx
│   │   │   ├── App.test.tsx
│   │   │   └── ErrorBoundary.test.tsx
│   │   ├── searchMetrics.test.ts
│   │   ├── searchEvaluation.test.ts
│   │   └── Existing test files...
│   │
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
│
├── e2e/                               [New]
│   ├── search.spec.ts
│   ├── accessibility.spec.ts
│   └── reliability.spec.ts
│
├── docs/                              [New]
│   ├── TESTING.md
│   └── CODE_REVIEW.md
│
├── vitest.config.ts                   [New]
├── playwright.config.ts               [New]
├── vite.config.ts
├── package.json
└── README.md
```

We will maintain separate directories for unit and integration tests, browser tests, search evaluation and engineering documentation.

## 9.10 Configure Vitest

Create the following file in the project root.

**File\:** `vitest.config.ts`

```typescript

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "node",

    setupFiles: [
      "./src/tests/setup.ts",
    ],

    include: [
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
    ],

    clearMocks: true,

    restoreMocks: true,

    coverage: {
      provider: "v8",

      reporter: [
        "text",
        "html",
        "json-summary",
      ],

      reportsDirectory: "./coverage",

      include: [
        "src/**/*.{ts,tsx}",
      ],

      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/tests/**",
        "src/benchmarks/**",
        "src/**/*.d.ts",
        "src/main.tsx",
      ],

      thresholds: {
        lines: 80,
        statements: 80,
        functions: 75,
        branches: 70,
      },
    },
  },
});
```

### Why use the Node environment?

Most of our existing search, filtering and validation tests do not require a browser DOM.

Using Node as the default environment keeps those tests lightweight.

For React component tests, we will explicitly enable the `jsdom` environment.

If your existing `vite.config.ts` already contains Vitest settings, consolidate those settings rather than maintaining conflicting test configurations.

## 9.11 Configure the test setup file

**Create\:** `src/tests/setup.ts`

```typescript
import "@testing-library/jest-dom/vitest";

import { afterEach } from "vitest";

import { cleanup } from "@testing-library/react";

afterEach(() => {
  cleanup();
});
```

The `jest-dom` package provides useful DOM assertions, such as\:

```typescript
expect(element).toBeInTheDocument();

expect(element).toBeVisible();

expect(element).toHaveAccessibleName();

expect(element).toBeDisabled();
```

The `cleanup()` function removes rendered test components after each test so that one test does not accidentally interfere with another.

## 9.12 Update package.json

Open `package.json` and update only the `scripts` section.

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:report": "playwright show-report",
  "test:all": "npm run lint && npm run build && npm run test:coverage && npm run test:e2e"
}
```

Do not replace your entire `package.json`\. Preserve the existing dependencies and other configuration.

## 9.13 Update .gitignore

Append the following entries if they do not already exist.

```gitignore
# Test artifacts
coverage/
playwright-report/
test-results/
playwright/.cache/
```

Generated reports should not unnecessarily increase the size of your Git repository.

Run\:

```bash
npm run test
```

Confirm that the existing tests still pass before proceeding.

---

# Part C - Professional unit testing

## 9.14 Understand what should be unit tested

We already have unit tests from our previous development stages.

Review the following coverage areas rather than unnecessarily rewriting all existing tests.

| Module | Important test cases |
|--------|--------|
| `normalize.ts` | Case, abbreviations, punctuation, whitespace |
| `validateCompany.ts` | Invalid dates, status, capital, required fields |
| `searchService.ts` | Exact, partial, fuzzy, historical name and CIN |
| `searchIndex.ts` | Index construction and normalized records |
| `filterService.ts` | Combined filters, sorting and dynamic counts |
| `validateSearchQuery.ts` | Empty, long, Unicode and invalid inputs |
| Highlighting utilities | Safe matching and regex escaping |
| `performance.ts` | Average, median, P95 and invalid samples |

## 9.15 What makes a good unit test?

A good unit test should be\:

- Independent of other tests.
- Deterministic and repeatable.
- Fast enough to run frequently.
- Focused on observable behavior.
- Capable of detecting a genuine regression.

For example, this test is weak\:

```typescript
expect(results.length).toBeGreaterThan(0);
```

It passes even if the search returns completely irrelevant companies.

A stronger test verifies the intended company\:

```typescript
expect(
  results.map(
    result => result.company.company_number
  )
).toContain("U63241UP2023PTC100000");
```

An even stronger ranking test verifies that the exact intended company appears first\:

```typescript
expect(
  results[0].company.company_number
).toBe("U63241UP2023PTC100000");
```

This is the difference between checking whether a function produces output and checking whether it produces the correct output.

---

## 9.16 Create reusable test fixtures

A fixture is predefined test data used to create predictable testing conditions.

**Create\:** `src/tests/fixtures/companies.ts`

```typescript

import type {
  Company,
} from "../../types/company";

export const testCompanies: Company[] = [
  {
    company_number: "U63241UP2023PTC100000",
    name: "Chandika Textiles Private Limited",
    old_name: null,
    state: "Uttar Pradesh",
    incorporated: "2023-07-22",
    status: "Strike Off",
    paid_up_capital_inr: 14200000,
  },
  {
    company_number: "U26441RJ1988PLC100137",
    name: "Bluepeak Infra India Limited",
    old_name: null,
    state: "Rajasthan",
    incorporated: "1988-03-18",
    status: "Active",
    paid_up_capital_inr: 1500000,
  },
  {
    company_number: "U63583TN2003PTC100274",
    name: "Kaveriya Trading India Private Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2003-11-25",
    status: "Strike Off",
    paid_up_capital_inr: 10200000,
  },
  {
    company_number: "U91543WB1991PTC100411",
    name: "Quillon Agro India Private Limited",
    old_name: "Everline Foods Pvt Ltd",
    state: "West Bengal",
    incorporated: "1991-10-04",
    status: "Active",
    paid_up_capital_inr: 47400000,
  },
  {
    company_number: "U77625KA1992PTC100548",
    name: "Parvatiya Trading Private Limited",
    old_name: null,
    state: "Karnataka",
    incorporated: "1992-08-08",
    status: "Active",
    paid_up_capital_inr: 46700000,
  },
  {
    company_number: "U63241TN2024PTC999999",
    name: "Chandika Textiles Private Limited",
    old_name: null,
    state: "Tamil Nadu",
    incorporated: "2024-01-15",
    status: "Active",
    paid_up_capital_inr: 5000000,
  },
];
```

The first five records correspond to the original dataset examples. The sixth is an additional synthetic record created specifically to test identical company names with different registration numbers and states.

Duplicate-name test scenario

This fixture helps us verify that FileSure does not accidentally merge two different companies merely because they share the same name.

---

# Part D - React Testing Library

## 9.17 What is React Testing Library?

React Testing Library helps us test components in a way that resembles how users interact with the application.

Instead of directly inspecting internal React state, we simulate user actions and verify the visible outcome.

For example\:

```typescript
await user.type(searchInput, "Chandika");
```

Then\:

```typescript
expect(companyName).toBeInTheDocument();
```

This approach produces tests that are less dependent on implementation details.

## 9.18 Important React Testing Library functions

| Function | Purpose |
|--------|--------|
| `render()` | Render a React component |
| `screen.getByRole()` | Locate an accessible element immediately |
| `screen.getByText()` | Locate an element by text |
| `screen.findByText()` | Wait for asynchronous content |
| `screen.queryByText()` | Check whether content is absent |
| `user.type()` | Simulate typing |
| `user.click()` | Simulate clicking |
| `user.clear()` | Clear an input |
| `within()` | Search inside a particular element |
| `waitFor()` | Wait for an assertion to become true |

### Which query should we prefer?

This is another reason the accessibility work completed in Step 7 is valuable. Accessible components are generally easier to test.

---

## 9.19 Test the SearchBar component

**Create\:** `src/tests/integration/SearchBar.test.tsx`

```tsx

// @vitest-environment jsdom

import { useState } from "react";

import {
  describe,
  it,
  expect,
} from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import SearchBar from "../../components/SearchBar";

import {
  validateSearchQuery,
} from "../../utils/validateSearchQuery";

function SearchBarHarness() {
  const [query, setQuery] = useState("");

  const validation =
    validateSearchQuery(query);

  return (
    <SearchBar
      query={query}
      onChange={setQuery}
      onClear={() => setQuery("")}
      isQueryTooLong={
        validation.kind === "too-long"
      }
      isInvalidQuery={!validation.valid}
      validationMessage={
        validation.valid
          ? ""
          : validation.message
      }
    />
  );
}

describe("SearchBar integration", () => {
  it("renders an accessible search input", () => {
    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    expect(input).toBeInTheDocument();

    expect(input).toHaveAccessibleName();
  });

  it("accepts user typing", async () => {
    const user = userEvent.setup();

    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    await user.type(input, "Chandika");

    expect(input).toHaveValue("Chandika");
  });

  it("clears the search input", async () => {
    const user = userEvent.setup();

    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    await user.type(input, "Chandika");

    await user.click(
      screen.getByRole("button", {
        name: /clear search/i,
      })
    );

    expect(input).toHaveValue("");
  });

  it("marks excessive input as invalid", async () => {
    const user = userEvent.setup();

    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    await user.click(input);

    await user.paste("a".repeat(151));

    expect(input).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  it("rejects symbols-only input", async () => {
    const user = userEvent.setup();

    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    await user.type(input, "!@#$%");

    expect(input).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  it("recovers after invalid input is cleared", async () => {
    const user = userEvent.setup();

    render(<SearchBarHarness />);

    const input =
      screen.getByRole("searchbox");

    await user.type(input, "!!!");

    await user.clear(input);

    expect(input).toHaveValue("");

    expect(input).toHaveAttribute(
      "aria-invalid",
      "false"
    );
  });
});
```

### Understanding the test harness

SearchBar is a controlled React component. It receives its value through props.

If we render SearchBar without providing state updates, typing may not behave like the real application.

The `SearchBarHarness` supplies the state and validation logic needed to simulate realistic interactions.

Run only this test file\:

```bash
npx vitest run src/tests/integration/SearchBar.test.tsx
```

Expected result: six passing tests.

If Step 7 introduced additional required SearchBar props, supply them in the harness using your current component interface.

---

# Part E - Application integration testing

## 9.20 What is integration testing?

Unit testing verifies individual functions.

Integration testing verifies that multiple functions and components work together correctly.

For FileSure, the most important integration is\:

## 9.21 Understand mocking

A mock is a controlled replacement for a real dependency during testing.

Normally, FileSure downloads the CSV file through `loadCompanies()`\.

During integration testing, we can replace this network-dependent function with our test fixtures.

```typescript
vi.mock("../../services/companyService");
```

This makes tests independent of network availability and the development server.

Importantly, we will mock only data loading. The real search engine, filtering logic, React components and state management will continue working.

## 9.22 Create App integration tests

**Create\:** `src/tests/integration/App.test.tsx`

```tsx

// @vitest-environment jsdom

import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  render,
  screen,
  within,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import App from "../../App";

import {
  loadCompanies,
} from "../../services/companyService";

import {
  testCompanies,
} from "../fixtures/companies";

vi.mock(
  "../../services/companyService",
  () => ({
    loadCompanies: vi.fn(),
  })
);

const mockedLoadCompanies =
  vi.mocked(loadCompanies);

async function renderLoadedApp() {
  render(<App />);

  await screen.findByText(
    "U26441RJ1988PLC100137"
  );

  return screen.getByRole("searchbox");
}

describe("FileSure application integration", () => {
  beforeEach(() => {
    mockedLoadCompanies.mockReset();

    mockedLoadCompanies.mockResolvedValue(
      testCompanies
    );
  });

  it("loads the company directory", async () => {
    await renderLoadedApp();

    expect(
      screen.getByText(
        "U63241UP2023PTC100000"
      )
    ).toBeInTheDocument();
  });

  it("finds an exact company number", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(
      input,
      "U26441RJ1988PLC100137"
    );

    expect(
      screen.getByText(
        "U26441RJ1988PLC100137"
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByText(
        "U63241UP2023PTC100000"
      )
    ).not.toBeInTheDocument();
  });

  it("finds a company by its previous name", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "Everline Foods");

    expect(
      screen.getByText(
        "U91543WB1991PTC100411"
      )
    ).toBeInTheDocument();
  });

  it("supports spelling mistakes", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "Chandka");

    expect(
      screen.getByText(
        "U63241UP2023PTC100000"
      )
    ).toBeInTheDocument();
  });

  it("distinguishes identical company names", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "Chandika Textiles");

    expect(
      screen.getByText(
        "U63241UP2023PTC100000"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "U63241TN2024PTC999999"
      )
    ).toBeInTheDocument();
  });

  it("shows no results for an unknown identifier", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "xyz123random");

    expect(
      screen.queryByRole("article")
    ).not.toBeInTheDocument();
  });

  it("restores browse mode after clearing search", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "xyz123random");

    await user.click(
      screen.getByRole("button", {
        name: /clear search/i,
      })
    );

    expect(input).toHaveValue("");

    expect(
      screen.getByText(
        "U26441RJ1988PLC100137"
      )
    ).toBeInTheDocument();
  });

  it("combines search and state filtering", async () => {
    const user = userEvent.setup();

    const input = await renderLoadedApp();

    await user.type(input, "Chandika");

    await user.selectOptions(
      screen.getByRole("combobox", {
        name: /state/i,
      }),
      "Tamil Nadu"
    );

    expect(
      screen.getByText(
        "U63241TN2024PTC999999"
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByText(
        "U63241UP2023PTC100000"
      )
    ).not.toBeInTheDocument();
  });

  it("filters companies by active status", async () => {
    const user = userEvent.setup();

    await renderLoadedApp();

    await user.selectOptions(
      screen.getByRole("combobox", {
        name: /status/i,
      }),
      "Active"
    );

    const cards =
      screen.getAllByRole("article");

    expect(cards.length).toBeGreaterThan(0);

    for (const card of cards) {
      expect(
        within(card).getByText("Active", {
          exact: true,
        })
      ).toBeInTheDocument();
    }
  });

  it("recovers from a dataset loading failure", async () => {
    const user = userEvent.setup();

    mockedLoadCompanies
      .mockRejectedValueOnce(
        new Error("Network failure")
      )
      .mockResolvedValueOnce(testCompanies);

    render(<App />);

    const retryButton =
      await screen.findByRole("button", {
        name: /retry|try again/i,
      });

    await user.click(retryButton);

    expect(
      await screen.findByText(
        "U26441RJ1988PLC100137"
      )
    ).toBeInTheDocument();
  });
});
```

### Important integration note

These tests assume the component structure developed in previous steps\:

- Search input has the `searchbox` role.
- State and status filters are labeled native select controls.
- Company cards use the `article` element.
- Clear search has an accessible name containing "Clear search".
- The error recovery button contains "Retry" or "Try again".

If your implementation uses different accessible names or custom filter components, adapt the test locators to match the actual interface. Do not change correct production behavior merely to satisfy an incorrect test selector.

Run\:

```bash
npx vitest run src/tests/integration/App.test.tsx
```

Expected: ten passing tests after matching the selectors to your implementation.

---

## 9.23 Test the error boundary

In Step 8, we manually tested the error boundary. Now we will automate that verification.

**Create\:** `src/tests/integration/ErrorBoundary.test.tsx`

```tsx

// @vitest-environment jsdom

import {
  describe,
  expect,
  it,
} from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import ErrorBoundary from "../../components/ErrorBoundary";

function BrokenComponent(): never {
  throw new Error(
    "Intentional test rendering error"
  );
}

describe("ErrorBoundary integration", () => {
  it("renders healthy child components", () => {
    render(
      <ErrorBoundary>
        <p>FileSure is working</p>
      </ErrorBoundary>
    );

    expect(
      screen.getByText("FileSure is working")
    ).toBeInTheDocument();
  });

  it("shows fallback UI after a rendering error", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("heading", {
        name: /something went wrong/i,
      })
    ).toBeInTheDocument();
  });

  it("provides an application recovery action", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("button", {
        name: /reload application/i,
      })
    ).toBeInTheDocument();
  });
});
```

The intentional error may appear in the test console. This is expected when testing an error boundary. The test should still pass if the fallback is rendered correctly.

Run all tests\:

```bash
npm run test
```

We have now introduced 19 React integration tests.

---

# Part F - End-to-end testing with Playwright

## 9.24 What is end-to-end testing?

End-to-end testing verifies the complete application in a browser, including the actual frontend, network requests, CSV loading, search functionality and user interactions.

Unlike our mocked integration tests, Playwright will load the real FileSure application and its original company dataset.

Illustration of an automated browser test.

## 9.25 Configure Playwright

**Create\:** `playwright.config.ts` in the project root.

```typescript

import {
  defineConfig,
  devices,
} from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ["list"],
    ["html", { open: "never" }],
  ],

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  use: {
    baseURL: "http://localhost:4173",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
      },
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
      },
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 7"],
      },
    },
  ],

  webServer: {
    command:
      "npm run build && npm run preview -- --host localhost --port 4173 --strictPort",

    url: "http://localhost:4173",

    reuseExistingServer: false,

    timeout: 120_000,
  },
});
```

This configuration tests the production build rather than relying solely on the Vite development server.

### Browser coverage

WebKit testing and mobile emulation are valuable, but they do not replace testing on actual Safari installations and physical mobile devices.

---

## 9.26 Create browser search tests

**Create\:** `e2e/search.spec.ts`

```typescript

import {
  test,
  expect,
} from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("searchbox")
  ).toBeVisible();

  await expect(
    page.getByRole("article").first()
  ).toBeVisible();
});

test("loads the company directory", async ({ page }) => {
  await expect(
    page.getByRole("heading", {
      name: /filesure/i,
    }).first()
  ).toBeVisible();

  await expect(
    page.getByRole("article").first()
  ).toBeVisible();
});

test("searches by exact company number", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "U63241UP2023PTC100000"
  );

  await expect(
    page.getByRole("article")
  ).toHaveCount(1);

  await expect(
    page.getByRole("article").first()
  ).toContainText(
    "U63241UP2023PTC100000"
  );
});

test("searches by current company name", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandika Textiles Private Limited"
  );

  await expect(
    page.getByRole("article").first()
  ).toContainText("Chandika Textiles");
});

test("supports abbreviation normalization", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandika Textiles Pvt Ltd"
  );

  await expect(
    page.getByRole("article").first()
  ).toContainText("Chandika Textiles");
});

test("supports fuzzy search", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandka"
  );

  await expect(
    page.getByRole("article").filter({
      hasText: /Chandika/,
    }).first()
  ).toBeVisible();
});

test("searches previous company names", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Everline Foods Pvt Ltd"
  );

  await expect(
    page.getByRole("article").filter({
      hasText: "U91543WB1991PTC100411",
    }).first()
  ).toBeVisible();
});

test("handles a search with no results", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "xyz123random"
  );

  await expect(
    page.getByRole("article")
  ).toHaveCount(0);

  await expect(
    page.getByRole("heading", {
      name: /no matching|no companies|no results/i,
    })
  ).toBeVisible();
});

test("rejects excessive query length", async ({ page }) => {
  const input = page.getByRole("searchbox");

  await input.fill("a".repeat(151));

  await expect(input).toHaveAttribute(
    "aria-invalid",
    "true"
  );

  await expect(
    page.getByRole("article")
  ).toHaveCount(0);
});

test("clears search and restores browsing", async ({ page }) => {
  const input = page.getByRole("searchbox");

  await input.fill("xyz123random");

  await page.getByRole("button", {
    name: /clear search/i,
  }).click();

  await expect(input).toHaveValue("");

  await expect(
    page.getByRole("article").first()
  ).toBeVisible();
});

test("combines search and state filtering", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "U63241UP2023PTC100000"
  );

  const stateFilter = page.getByRole(
    "combobox",
    { name: /state/i }
  );

  await stateFilter.selectOption({
    label: await stateFilter
      .locator("option")
      .filter({ hasText: /^Uttar Pradesh/ })
      .first()
      .textContent() ?? "Uttar Pradesh",
  });

  await expect(
    page.getByRole("article")
  ).toHaveCount(1);
});

test("filters companies by status", async ({ page }) => {
  const statusFilter = page.getByRole(
    "combobox",
    { name: /status/i }
  );

  await statusFilter.selectOption("Active");

  const cards = page.getByRole("article");

  await expect(cards.first()).toBeVisible();

  for (const card of await cards.all()) {
    await expect(
      card.getByText("Active", {
        exact: true,
      })
    ).toBeVisible();
  }
});

test("loads additional company cards", async ({ page }) => {
  const cards = page.getByRole("article");

  const initialCount = await cards.count();

  await page.getByRole("button", {
    name: /load more/i,
  }).click();

  await expect.poll(
    () => cards.count()
  ).toBeGreaterThan(initialCount);
});
```

For the state filter test, if your select option values are simply the state names, you can simplify the selection to\:

```typescript
await stateFilter.selectOption("Uttar Pradesh");
```

The tests use company identifiers from our original dataset rather than invented production records.

## 9.27 Run your first Playwright test

Start with Chromium only.

```bash
npm run test:e2e -- --project=chromium
```

To watch the browser executing the tests\:

```bash
npm run test:e2e -- --project=chromium --headed
```

To open the interactive test runner\:

```bash
npm run test:e2e:ui
```

The interactive runner allows you to inspect each action, browser snapshot and assertion.

## 9.28 Understand Playwright auto-waiting

Avoid fixed waiting periods such as\:

```typescript
await page.waitForTimeout(5000);
```

This makes tests slower and potentially unreliable.

Prefer assertions that wait for the expected condition\:

```typescript
await expect(
  page.getByRole("article").first()
).toBeVisible();
```

Playwright automatically retries supported assertions until the condition becomes true or the timeout expires.

---

# Part G - Automated accessibility testing

## 9.29 Why accessibility automation matters

In Step 7, we implemented responsive layouts, accessible names, keyboard navigation, focus management and screen reader announcements.

Automated accessibility testing helps prevent those features from regressing when we modify the application.

**Create\:** `e2e/accessibility.spec.ts`

```typescript

import {
  test,
  expect,
} from "@playwright/test";

import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("article").first()
  ).toBeVisible();
});

test("browse page has no detected WCAG A/AA violations",
  async ({ page }) => {

    const results = await new AxeBuilder({
      page,
    })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ])
      .analyze();

    expect(results.violations).toEqual([]);
  }
);

test("invalid query state has no detected accessibility violations",
  async ({ page }) => {

    await page.getByRole("searchbox").fill(
      "!!!"
    );

    await expect(
      page.getByRole("searchbox")
    ).toHaveAttribute(
      "aria-invalid",
      "true"
    );

    const results = await new AxeBuilder({
      page,
    })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ])
      .analyze();

    expect(results.violations).toEqual([]);
  }
);

test("search input supports keyboard interaction",
  async ({ page }) => {

    const input =
      page.getByRole("searchbox");

    await input.focus();

    await expect(input).toBeFocused();

    await page.keyboard.type("Chandika");

    await expect(input).toHaveValue(
      "Chandika"
    );
  }
);

test("page does not overflow horizontally",
  async ({ page }) => {

    await page.setViewportSize({
      width: 320,
      height: 800,
    });

    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        window.innerWidth + 1
    );

    expect(hasOverflow).toBe(false);
  }
);
```

### Important accessibility limitation

Passing axe tests does not prove complete WCAG compliance.

Automated tools cannot fully evaluate the quality of screen reader announcements, logical focus order, understandable content or every real-world accessibility issue.

Your manual accessibility checks from Step 7 remain essential.

---

# Part H - Reliability and security browser tests

## 9.30 Test network failures and safe rendering

**Create\:** `e2e/reliability.spec.ts`

```typescript

import {
  test,
  expect,
} from "@playwright/test";

test("recovers from a failed CSV request",
  async ({ page }) => {

    await page.route(
      "**/data/companies.csv",
      route => route.abort()
    );

    await page.goto("/");

    const retryButton =
      page.getByRole("button", {
        name: /retry|try again/i,
      });

    await expect(retryButton).toBeVisible();

    await page.unroute(
      "**/data/companies.csv"
    );

    await retryButton.click();

    await expect(
      page.getByRole("article").first()
    ).toBeVisible();
  }
);

test("rejects an empty dataset",
  async ({ page }) => {

    await page.route(
      "**/data/companies.csv",
      route =>
        route.fulfill({
          status: 200,
          contentType: "text/csv",
          body:
            "company_number,name,old_name," +
            "state,incorporated,status," +
            "paid_up_capital_inr\n",
        })
    );

    await page.goto("/");

    await expect(
      page.getByRole("button", {
        name: /retry|try again/i,
      })
    ).toBeVisible();
  }
);

test("does not execute HTML-like search input",
  async ({ page }) => {

    let dialogOpened = false;

    page.on("dialog", async dialog => {
      dialogOpened = true;
      await dialog.dismiss();
    });

    await page.goto("/");

    const input =
      page.getByRole("searchbox");

    await expect(input).toBeVisible();

    const payload =
      '<img id="filesure-xss-probe" ' +
      'src="invalid" onerror="alert(1)">';

    await input.fill(payload);

    await expect(input).toHaveValue(payload);

    await expect(
      page.getByRole("article")
    ).toHaveCount(0);

    await expect(
      page.locator("#filesure-xss-probe")
    ).toHaveCount(0);

    expect(dialogOpened).toBe(false);
  }
);

test("normal search produces no uncaught page errors",
  async ({ page }) => {

    const errors: string[] = [];

    page.on("pageerror", error => {
      errors.push(error.message);
    });

    await page.goto("/");

    await expect(
      page.getByRole("article").first()
    ).toBeVisible();

    const input =
      page.getByRole("searchbox");

    await input.fill("Chandika");

    await expect(
      page.getByRole("article").first()
    ).toBeVisible();

    await input.fill("xyz123random");

    await expect(
      page.getByRole("article")
    ).toHaveCount(0);

    expect(errors).toEqual([]);
  }
);
```

These tests exercise controlled failure conditions in your own local application.

The HTML-like input test checks one specific rendering scenario. It is not a comprehensive security audit.

## 9.31 Execute all browser tests

```bash
npm run test:e2e
```

Open the HTML report\:

```bash
npm run test:e2e:report
```

Planned browser testing matrix

Test scenarios

# 20

Browser configurations

# 4

| Test suite | Scenarios | Executions |
|--------|--------|--------|
| **Total** | **20** | **80** |

Expected executions, assuming all four projects are enabled. These are not actual test results.

---

# Part I - Test coverage analysis

## 9.32 What is test coverage?

Test coverage measures which portions of your source code were executed during automated tests.

There are four common coverage metrics.

Consider this function\:

```typescript
function getCompanyStatus(active: boolean) {
  if (active) {
    return "Active";
  }

  return "Inactive";
}
```

If we test only `getCompanyStatus(true)`, the function has been called, but the inactive branch has not been tested.

This is why function coverage alone is insufficient.

## 9.33 Interactive coverage simulator

- [ ] Test getCompanyStatus(true) \(Current selection unavailable.)

- [ ] Test getCompanyStatus(false) \(Current selection unavailable.)

function getCompanyStatus(active) {

if (active) {

return "Active";

}

return "Inactive";

}

Function coverage

# %

Branch coverage

# %

Enable both tests to exercise both decision paths.

## 9.34 Generate the coverage report

Run\:

```bash
npm run test:coverage
```

Vitest will generate a terminal summary and an HTML report.

Open this file in your browser\:

```text
coverage/index.html
```

The report will identify covered and uncovered lines in your source files.

### Our coverage targets

Initial engineering thresholds, not measured results.

Do not artificially increase coverage by writing tests without meaningful assertions or excluding difficult production code.

A project with 85% meaningful coverage can be more reliable than a project with 100% superficial coverage.

## 9.35 Record your actual coverage

## FileSure coverage assessment

Enter the percentages from your Vitest coverage report.

---

# Part J - Search accuracy evaluation

This is one of the most important sections of FileSure.

We have built an intelligent hybrid search engine using exact matching, prefix matching, partial matching, abbreviation normalization and Fuse.js fuzzy matching.

However, how can we scientifically demonstrate that our search engine returns relevant results?

We need information retrieval evaluation metrics.

## 9.36 Understand relevance

Suppose a user searches for\:

```text
Chandka Textiles
```

Imagine that there are four genuinely relevant companies in an evaluation dataset and the search engine returns six companies, of which three are relevant.

Illustrative search results

---

Relevant companies retrieved

**3**

Irrelevant companies retrieved

**3**

Relevant companies missed

**1**

These are illustrative results, not measured FileSure output.

## 9.37 Precision

Precision measures how many retrieved results are relevant.

$$
Precision=\frac{TP}{TP+FP}
$$

In our example\:

$$
Precision=\frac{3}{6}=0.50
$$

Precision = **50%**

High precision means the search engine returns fewer irrelevant companies.

## 9.38 Recall

Recall measures how many genuinely relevant results the search engine successfully retrieves.

$$
Recall=\frac{TP}{TP+FN}
$$

In our example\:

$$
Recall=\frac{3}{4}=0.75
$$

Recall = **75%**

High recall means the search engine misses fewer relevant companies.

## 9.39 F1-score

F1-score is the harmonic mean of precision and recall.

$$
F1=2\times\frac{P\times R}{P+R}
$$

For our example\:

$$
F1=2\times\frac{0.5\times0.75}{0.5+0.75}
$$

$$
F1=0.60
$$

F1-score = **60%**

It provides a combined measurement of precision and recall.

## 9.40 Interactive search accuracy calculator

## Precision, recall and F1-score

Relevant results retrieved (TP)

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 20
>
> **Step:** 1

Irrelevant results retrieved (FP)

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 20
>
> **Step:** 1

Relevant results missed (FN)

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 20
>
> **Step:** 1

---

[Reset example]

Undefined ratios are displayed as zero in this calculator.

Try increasing irrelevant results while keeping the number of relevant results unchanged. Precision decreases, while recall remains unchanged.

This is an important trade-off when tuning fuzzy search.

## 9.41 Precision\@K and Recall\@K

Users rarely inspect hundreds of search results.

We therefore need to evaluate the quality of the first few results.

For example, Precision\@5 measures the proportion of relevant companies among the first five returned positions.

$$
P@5=\frac{\text{Relevant results in top 5}}{5}
$$

Recall\@5 measures the proportion of all relevant companies retrieved within those first five positions.

These metrics are particularly useful for evaluating FileSure's hybrid relevance ranking.

## 9.42 Mean Reciprocal Rank (MRR)

MRR evaluates how quickly the first relevant result appears.

If the first relevant company appears at position 1\:

$$
RR=\frac{1}{1}=1
$$

If it appears at position 4\:

$$
RR=\frac{1}{4}=0.25
$$

MRR is the average reciprocal rank across multiple queries.

## Interactive MRR calculator

Choose the position of the first relevant result for each search.

---

Mean Reciprocal Rank

Illustrative calculation. In a real evaluation, queries with no relevant documents should be evaluated separately.

For company number searches, we expect the intended company to appear first whenever the identifier exists.

For fuzzy searches, MRR helps us determine whether the intended company is ranked sufficiently high.

---

# Part K - Implement the search evaluation engine

## 9.43 Create searchMetrics.ts

**Create\:** `src/evaluation/searchMetrics.ts`

```typescript

export interface SearchMetrics {
  precision: number;
  recall: number;
  f1: number;
  reciprocalRank: number;
  truePositives: number;
  falsePositives: number;
  falseNegatives: number;
}

export function calculateSearchMetrics(
  retrievedIds: readonly string[],
  relevantIds: readonly string[]
): SearchMetrics {

  const retrieved = [...new Set(retrievedIds)];

  const relevant = new Set(relevantIds);

  const truePositives = retrieved.filter(
    id => relevant.has(id)
  ).length;

  const falsePositives =
    retrieved.length - truePositives;

  const falseNegatives =
    relevant.size - truePositives;

  const precision =
    retrieved.length === 0
      ? 0
      : truePositives / retrieved.length;

  const recall =
    relevant.size === 0
      ? 0
      : truePositives / relevant.size;

  const f1 =
    precision + recall === 0
      ? 0
      : (
          2 * precision * recall
        ) / (precision + recall);

  const firstRelevantIndex =
    retrieved.findIndex(
      id => relevant.has(id)
    );

  const reciprocalRank =
    firstRelevantIndex === -1
      ? 0
      : 1 / (firstRelevantIndex + 1);

  return {
    precision,
    recall,
    f1,
    reciprocalRank,
    truePositives,
    falsePositives,
    falseNegatives,
  };
}

export function precisionAtK(
  retrievedIds: readonly string[],
  relevantIds: readonly string[],
  k: number
): number {

  if (!Number.isSafeInteger(k) || k <= 0) {
    throw new Error("Invalid ranking cutoff");
  }

  const relevant = new Set(relevantIds);

  const topResults =
    [...new Set(retrievedIds)].slice(0, k);

  const relevantCount = topResults.filter(
    id => relevant.has(id)
  ).length;

  return relevantCount / k;
}

export function meanReciprocalRank(
  reciprocalRanks: readonly number[]
): number {

  if (reciprocalRanks.length === 0) {
    return 0;
  }

  if (
    reciprocalRanks.some(
      value =>
        !Number.isFinite(value) ||
        value < 0 ||
        value > 1
    )
  ) {
    throw new Error(
      "Invalid reciprocal rank"
    );
  }

  return reciprocalRanks.reduce(
    (sum, value) => sum + value,
    0
  ) / reciprocalRanks.length;
}
```

### Why use a Set?

A `Set` stores unique values.

If a search engine accidentally returns the same company multiple times, duplicate identifiers should not artificially increase the number of relevant results.

However, duplicates remain a separate application defect. Our regression tests should still verify that FileSure does not produce duplicate company numbers.

## 9.44 Create the ground-truth evaluation dataset

Ground truth refers to independently defined expected results against which search output is evaluated.

**Create\:** `src/evaluation/searchCases.ts`

```typescript

export interface SearchEvaluationCase {
  query: string;
  category: string;
  relevantIds: string[];
}

export const searchCases: SearchEvaluationCase[] = [
  {
    query: "Chandika Textiles Private Limited",
    category: "Exact name",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "U26441RJ1988PLC100137",
    category: "Exact identifier",
    relevantIds: [
      "U26441RJ1988PLC100137",
    ],
  },
  {
    query: "Everline Foods",
    category: "Previous name",
    relevantIds: [
      "U91543WB1991PTC100411",
    ],
  },
  {
    query: "Chandka",
    category: "Spelling mistake",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "Chandika Textiles Pvt Ltd",
    category: "Abbreviation",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "Trading",
    category: "Partial name",
    relevantIds: [
      "U63583TN2003PTC100274",
      "U77625KA1992PTC100548",
    ],
  },
  {
    query: "BLUEPEAK",
    category: "Case normalization",
    relevantIds: [
      "U26441RJ1988PLC100137",
    ],
  },
  {
    query: "xyz123random",
    category: "No match",
    relevantIds: [],
  },
];
```

These relevance judgments apply to our six-record test fixture, not the entire original 600-company dataset.

For a full-dataset evaluation, we must independently label every relevant company for each selected query.

## 9.45 Create search evaluation tests

**Create\:** `src/tests/searchEvaluation.test.ts`

```typescript

import {
  describe,
  expect,
  it,
} from "vitest";

import {
  testCompanies,
} from "./fixtures/companies";

import {
  searchCases,
} from "../evaluation/searchCases";

import {
  calculateSearchMetrics,
  precisionAtK,
  meanReciprocalRank,
} from "../evaluation/searchMetrics";

import {
  createCompanySearchIndex,
} from "../services/searchIndex";

import {
  searchCompanies,
} from "../services/searchService";

const index =
  createCompanySearchIndex(testCompanies);

function retrieveIds(query: string): string[] {
  return searchCompanies(index, query).map(
    result => result.company.company_number
  );
}

describe("Search relevance evaluation", () => {
  it.each(searchCases)(
    "retrieves relevant companies for $category",
    ({ query, relevantIds }) => {

      const retrieved = retrieveIds(query);

      expect(
        new Set(retrieved).size
      ).toBe(retrieved.length);

      if (relevantIds.length === 0) {
        expect(retrieved).toHaveLength(0);
        return;
      }

      const metrics = calculateSearchMetrics(
        retrieved,
        relevantIds
      );

      expect(metrics.recall).toBe(1);

      expect(
        metrics.reciprocalRank
      ).toBeGreaterThanOrEqual(0.5);
    }
  );

  it("ranks an exact company identifier first", () => {
    const id = "U26441RJ1988PLC100137";

    const retrieved = retrieveIds(id);

    expect(retrieved[0]).toBe(id);

    expect(retrieved).toHaveLength(1);
  });

  it("generates a search relevance report", () => {
    const positiveCases = searchCases.filter(
      item => item.relevantIds.length > 0
    );

    const reports = positiveCases.map(
      item => {

        const retrieved =
          retrieveIds(item.query);

        const metrics =
          calculateSearchMetrics(
            retrieved,
            item.relevantIds
          );

        return {
          query: item.query,
          category: item.category,
          precision: metrics.precision,
          recall: metrics.recall,
          f1: metrics.f1,
          pAt5: precisionAtK(
            retrieved,
            item.relevantIds,
            5
          ),
          rr: metrics.reciprocalRank,
        };
      }
    );

    console.table(reports);

    const mrr = meanReciprocalRank(
      reports.map(report => report.rr)
    );

    console.log(
      "Mean Reciprocal Rank:",
      mrr.toFixed(4)
    );

    expect(mrr).toBeGreaterThanOrEqual(0.8);
  });
});
```

This uses the indexed search function signatures introduced in Step 4. If you renamed those functions during later stages, update the imports accordingly.

Run\:

```bash
npx vitest run src/tests/searchEvaluation.test.ts
```

The terminal will display the measured precision, recall, F1-score, Precision\@5 and reciprocal rank for each positive query.

## 9.46 Test the evaluation metrics themselves

**Create\:** `src/tests/searchMetrics.test.ts`

```typescript

import {
  describe,
  expect,
  it,
} from "vitest";

import {
  calculateSearchMetrics,
  precisionAtK,
  meanReciprocalRank,
} from "../evaluation/searchMetrics";

describe("Search evaluation metrics", () => {
  it("calculates perfect retrieval", () => {
    const result = calculateSearchMetrics(
      ["A", "B"],
      ["A", "B"]
    );

    expect(result.precision).toBe(1);
    expect(result.recall).toBe(1);
    expect(result.f1).toBe(1);
  });

  it("calculates partial precision", () => {
    const result = calculateSearchMetrics(
      ["A", "B", "C", "D"],
      ["A", "B"]
    );

    expect(result.precision).toBe(0.5);
  });

  it("calculates partial recall", () => {
    const result = calculateSearchMetrics(
      ["A"],
      ["A", "B"]
    );

    expect(result.recall).toBe(0.5);
  });

  it("calculates the F1-score", () => {
    const result = calculateSearchMetrics(
      ["A", "B", "C", "D", "E", "F"],
      ["A", "B", "C", "G"]
    );

    expect(result.f1).toBeCloseTo(0.6);
  });

  it("calculates reciprocal rank", () => {
    const result = calculateSearchMetrics(
      ["X", "Y", "A"],
      ["A"]
    );

    expect(
      result.reciprocalRank
    ).toBeCloseTo(1 / 3);
  });

  it("handles empty retrieved results", () => {
    const result = calculateSearchMetrics(
      [],
      ["A"]
    );

    expect(result.precision).toBe(0);
    expect(result.recall).toBe(0);
    expect(result.reciprocalRank).toBe(0);
  });

  it("handles duplicate identifiers", () => {
    const result = calculateSearchMetrics(
      ["A", "A", "B"],
      ["A", "B"]
    );

    expect(result.truePositives).toBe(2);
  });

  it("calculates precision at a cutoff", () => {
    expect(
      precisionAtK(
        ["A", "X", "B", "Y"],
        ["A", "B"],
        4
      )
    ).toBe(0.5);
  });

  it("rejects invalid ranking cutoffs", () => {
    expect(
      () => precisionAtK(["A"], ["A"], 0)
    ).toThrow();
  });

  it("calculates mean reciprocal rank", () => {
    expect(
      meanReciprocalRank([1, 0.5, 0])
    ).toBe(0.5);
  });

  it("handles an empty rank collection", () => {
    expect(
      meanReciprocalRank([])
    ).toBe(0);
  });

  it("rejects invalid reciprocal ranks", () => {
    expect(
      () => meanReciprocalRank([1, 2])
    ).toThrow();
  });
});
```

We have added 12 metric unit tests and 10 search evaluation tests.

---

## 9.47 Evaluate the complete 600-company dataset

The small fixture provides deterministic regression tests, but it is not sufficient to establish real search quality.

For the original dataset, prepare an evaluation set of approximately 50 independently labeled queries.

For each query, manually identify relevant company numbers using the CSV. Do not generate the ground truth from the same search engine being evaluated.

Suggested evaluation targets\:

| Metric | Initial target |
|--------|--------|
| Exact company number success | 100% |
| Exact company number rank 1 | 100% |
| Known previous name retrieval | 100% |
| Typo query hit rate at 5 | At least 90% |
| MRR for positive queries | At least 0.90 |
| No-match rejection rate | At least 90% |
| Duplicate identifiers in results | 0 |

These are proposed quality goals. They are not claims about FileSure's actual accuracy.

## 9.48 Tune the Fuse.js threshold scientifically

We selected a fuzzy threshold of `0.3` in Step 4.

Lower thresholds generally enforce stricter matching, while higher thresholds permit more approximate matches.

Fuse.js threshold

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 1
>
> **Step:** 0.05
>
> **Scale labels:** 0 - Strict · 0.5 - Moderate · 1 - Permissive

Precision tendency

Recall tendency

Conceptual trade-off only. The curves are not calculated from Fuse.js or measured FileSure results.

Test thresholds such as `0.2`, `0.3` and `0.4` against the same labeled queries.

Record the metrics and select the threshold that produces the best balance of relevance and typo tolerance.

Do not select a threshold based solely on how many results it returns.

---

# Part L - Senior developer code review

## 9.49 What is a code review?

Code review is the systematic examination of source code to identify defects, improve maintainability, verify architectural decisions and ensure that implementation meets the project's requirements.

A senior engineer reviewing FileSure would evaluate several dimensions.

## 9.50 Review the architecture

Our intended architecture follows separation of concerns.

The React interface should not contain the entire fuzzy search algorithm. The search service should not be responsible for rendering company cards. The CSV loader should not control visual filter state.

This separation makes the application easier to test and maintain.

## 9.51 Understand clean code principles

| Principle | Application in FileSure |
|--------|--------|
| DRY | Reuse normalization and validation utilities |
| KISS | Avoid unnecessary architectural complexity |
| YAGNI | Avoid adding a backend without a requirement |
| Single responsibility | Keep data loading, search and rendering separate |
| Immutability | Avoid mutating shared result arrays |
| Type safety | Use TypeScript interfaces and discriminated unions |
| Separation of concerns | Keep UI independent of search implementation |
| Fail safely | Handle invalid datasets and unexpected errors |

### Example: poor naming

```typescript
function doStuff(a: Company[], b: string) {
  return a.filter(x => x.state === b);
}
```

### Improved naming

```typescript
function filterCompaniesByState(
  companies: Company[],
  selectedState: string
): Company[] {
  return companies.filter(
    company => company.state === selectedState
  );
}
```

The second version communicates its intention without requiring additional explanation.

## 9.52 Review technical debt from previous stages

There are several areas I would specifically investigate before approving FileSure.

| Review area | Risk | Recommended action |
|--------|--------|--------|
| Fuzzy result limit before filtering | High | Ensure valid filtered matches are not discarded prematurely |
| Duplicate company names | High | Always use unique company numbers as React keys |
| Numeric company names | Medium | Review whether disabling fuzzy search for all numeric queries is too restrictive |
| Normalization collisions | Medium | Ensure normalized names do not replace company identity |
| Historical-name highlighting | Medium | Verify highlights correspond to the actual matched field |
| Search suggestions | Medium | Avoid presenting uncertain fuzzy matches as guaranteed corrections |
| Dynamic filter counts | Medium | Verify counts reflect the intended cross-filter behavior |
| Large result lists | Low at current scale | Consider virtualization only if measurements justify it |
| Dataset request limits | Low for bundled CSV | Remember that blob checks are not strict download limits |

These are potential review findings based on our earlier implementation decisions. I have not inspected the latest source code on your computer, so some may already have been resolved.

### Critical issue: filtering after fuzzy truncation

Consider a search that finds 50 approximate company matches.

If the search engine returns only the first 30 before applying the Tamil Nadu filter, relevant companies ranked 31-50 may be incorrectly excluded.

Potentially incorrect pipeline

## 50

Matches

## 30

Truncated

## 2

Filtered

---

Preferred pipeline

## 50

Matches

## 8

Filtered

## 8

Displayed

Illustrative counts showing how early truncation can reduce recall.

For our 600-company dataset, retaining relevant fuzzy candidates until filtering is complete is a reasonable approach.

Verify that this was correctly addressed during Step 5.

---

## 9.53 Conduct static code analysis

Run\:

```bash
npm run lint
```

Then\:

```bash
npm run build
```

These commands serve different purposes.

| Command | Responsibility |
|--------|--------|
| `npm run lint` | Detect code quality and configured rule violations |
| `npm run build` | Verify TypeScript compilation and production bundling |
| `npm run test` | Verify functional behavior |
| `npm run test:coverage` | Verify behavior and report exercised code |
| `npm run test:e2e` | Verify browser-level behavior |
| `npm audit` | Identify known dependency vulnerabilities |

All these checks are necessary because passing one does not guarantee passing the others.

## 9.54 Review unused code and dependencies

Run\:

```bash
npm ls --depth=0
```

Review the installed packages.

Check the source code for\:

- Unused imports and variables.
- Temporary debugging statements.
- Intentional crash-test components.
- Benchmark code accidentally executed in production.
- Duplicate utilities.
- Unnecessary commented-out code.
- Hardcoded development URLs.
- Unexplained configuration constants.

Keep useful comments explaining why a decision was made. Remove comments that merely repeat what an obvious line of code does.

## 9.55 Professional code review severity levels

| Severity | Meaning | Example |
|--------|--------|--------|
| Critical | Blocks release | Application crashes during normal search |
| High | Major functional defect | Wrong company returned for exact CIN |
| Medium | Important quality issue | Dynamic filter counts are incorrect |
| Low | Minor improvement | Inconsistent spacing |
| Informational | Optional enhancement | Future Web Worker migration |

Critical and high-severity defects should be resolved before deployment.

---

# Part M - Final acceptance testing

## 9.56 What is acceptance testing?

Acceptance testing verifies whether the application satisfies the original requirements.

We are no longer asking only whether individual functions work. We are asking whether the completed product solves the problem it was designed to solve.

## 9.57 FileSure requirements traceability matrix

| ID | Original requirement | Verification method |
|--------|--------|--------|
| FS-01 | Load 600 companies | Dataset and integration tests |
| FS-02 | Search current name | Unit, integration and E2E |
| FS-03 | Search previous name | Unit, integration and E2E |
| FS-04 | Search company number | Exact identifier tests |
| FS-05 | Handle spelling mistakes | Fuzzy search and relevance evaluation |
| FS-06 | Distinguish similar companies | Duplicate-name fixture |
| FS-07 | Filter by state | Integration and browser tests |
| FS-08 | Filter by status | Integration and browser tests |
| FS-09 | Combine search and filters | Integration and browser tests |
| FS-10 | Sort company results | Filter service tests |
| FS-11 | Show dynamic filter counts | Unit and manual tests |
| FS-12 | Helpful no-match interface | Integration and E2E |
| FS-13 | Handle empty input | Validation and regression tests |
| FS-14 | Handle invalid and long input | Boundary and browser tests |
| FS-15 | Professional interface | Visual review |
| FS-16 | Responsive design | Browser viewport testing |
| FS-17 | Accessibility | axe and manual accessibility tests |
| FS-18 | Acceptable performance | Step 8 benchmark results |
| FS-19 | Recover from failures | Error boundary and network tests |
| FS-20 | Reset functionality | Integration and manual testing |

A traceability matrix is useful in professional software projects because it connects each requirement to its verification method.

## 9.58 Interactive acceptance testing checklist

## FileSure final acceptance report

Passed

Failed

Pending

---

Based on your recorded verification results.

[Copy acceptance report]

---

# Part N - Engineering documentation

## 9.59 Create TESTING.md

**Create\:** `docs/TESTING.md`

**document: **

# FileSure - Software Testing Documentation

## Testing Strategy

FileSure uses a layered testing approach consisting of unit testing, React integration testing, end-to-end browser testing, search relevance evaluation, accessibility testing and manual acceptance testing.

## Testing Tools

- Vitest
- React Testing Library
- Playwright
- axe-core
- ESLint
- TypeScript

## Test Commands

| Command | Purpose |
|---|---|
| npm run test | Execute unit and integration tests |
| npm run test:coverage | Generate code coverage reports |
| npm run test:e2e | Execute browser tests |
| npm run test:e2e:ui | Open the interactive browser test runner |
| npm run test:e2e:report | Open the browser test report |
| npm run test:all | Execute the complete quality-check pipeline |

## Coverage Targets

- Statement coverage: 80%
- Line coverage: 80%
- Function coverage: 75%
- Branch coverage: 70%

## Search Evaluation

Search relevance is evaluated using precision, recall, F1-score, Precision@K and Mean Reciprocal Rank.

The evaluation includes exact company names, company numbers, previous names, abbreviations, spelling mistakes and unknown queries.

## Browser Testing

The automated browser suite targets Chromium, Firefox, WebKit and mobile Chromium emulation.

## Acceptance Criteria

The application must satisfy the original company search requirements, handle invalid inputs safely, provide accessible interactions and recover gracefully from supported failure scenarios.

## Actual Test Results

- Unit and integration tests: Pending local verification
- Browser test results: Pending local verification
- Code coverage: Pending local verification
- Search relevance metrics: Pending local verification
- Performance measurements: Pending local verification
- Final acceptance status: Pending local verification

## Known Limitations

Automated accessibility testing does not establish complete WCAG compliance. Synthetic benchmark results do not represent every real-world workload. Search relevance results depend on the quality and completeness of the labeled evaluation dataset.

Replace the pending fields with your actual measured results after running the tests.

## 9.60 Create CODE\_REVIEW.md

**Create\:** `docs/CODE_REVIEW.md`

**document: **

# FileSure - Engineering Code Review

## Architecture

FileSure is a client-side React and TypeScript application using modular services for CSV ingestion, data validation, hybrid company search, filtering and sorting.

## Review Scope

- Functional correctness
- Search relevance
- Type safety
- Component architecture
- Performance and scalability
- Accessibility
- Security considerations
- Error handling
- Automated testing
- Maintainability

## Architectural Decisions

The application uses client-side indexed search because the original dataset contains 600 public synthetic company records.

Search indexes are reused where possible, and company cards are rendered incrementally to reduce initial rendering work.

The search pipeline combines deterministic matching and Fuse.js approximate matching.

## Review Priorities

1. Verify exact company number searches return the correct unique company.
2. Verify fuzzy candidates are not incorrectly excluded before filtering.
3. Verify duplicate company names remain distinguishable.
4. Verify search highlighting safely renders untrusted text.
5. Verify query validation and error recovery.
6. Verify accessibility and responsive behavior.
7. Verify all quality checks against the production build.

## Known Limitations

- Search is performed locally in the browser.
- The CSV dataset is publicly accessible.
- Search performance depends on the user's device.
- Fuzzy search quality depends on configuration and relevance judgments.
- Automated tests cannot prove the absence of all defects.

## Review Findings

Record each confirmed finding with its severity, affected file, reproduction steps, proposed correction and resolution status.

## Release Decision

Pending verification of lint, production build, automated tests, coverage, search relevance, performance and final acceptance criteria.

This documentation demonstrates professional engineering practices without claiming results that have not yet been measured.

---

# Part O - Final quality gate

## 9.61 Run the complete testing pipeline

```bash
npm run test:all
```

Also run\:

```bash
npm audit
```

The complete pipeline should follow this order\:

Because the commands are joined using `&&`, the pipeline stops if an earlier command fails.

This prevents the application from progressing through the quality gate when an essential check has failed.

## 9.62 Expected automated testing inventory

Unit and integration tests

# 148

Expected total

Browser test executions

# 80

Across four configurations

---

---

Combined planned test executions

# 228

Assumes the previous 107 tests remain unchanged. Your actual test runner output is authoritative.

## 9.63 Troubleshooting common testing errors

| Error | Possible solution |
|--------|--------|
| `document is not defined` | Add the jsdom environment directive to React test files |
| Cannot find `toBeInTheDocument` | Check the jest-dom setup import |
| Multiple elements found | Use more specific accessible names or `within()` |
| Unable to find searchbox | Verify the input uses `type="search"` |
| Playwright executable missing | Run `npx playwright install` |
| Port 4173 already in use | Stop the existing preview server |
| Coverage threshold not met | Inspect uncovered code and add meaningful tests |
| Vitest executes Playwright tests | Verify the Vitest include configuration |
| Filter option not found | Inspect the actual option values and labels |
| Peer dependency conflict | Match Vitest and coverage package versions |
| TypeScript cannot find `process` | Install compatible `@types/node` if required |
| Unexpected error boundary logs | Confirm they originate from intentional failure tests |

Avoid weakening assertions simply to make a failing test pass. First determine whether the failure represents a production defect, incorrect test data or an incorrect test expectation.

---

# Part P - Senior developer assessment

## 9.64 Interactive project quality scorecard

The following is a proposed internal review rubric for FileSure. It is not an official employer assessment rubric.

Self-assessment - score each category after reviewing evidence.

Release blockers must be resolved regardless of the numerical score.

[Copy review score]

---

# Part Q - Interview preparation

## 9.65 Important interview questions and answers

### Q1. How did you test your FileSure application?

I implemented a layered testing strategy using Vitest for unit testing, React Testing Library for integration testing and Playwright for cross-browser end-to-end testing. I also evaluated search relevance, accessibility, error recovery and acceptance criteria.

### Q2. What is the difference between unit, integration and end-to-end testing?

Unit testing verifies individual functions. Integration testing verifies interactions between multiple components or services. End-to-end testing verifies complete user workflows in a real browser environment.

### Q3. Why did you choose Vitest?

Vitest integrates well with Vite and TypeScript. It provides fast test execution, assertions, mocking and code coverage support.

### Q4. Why use React Testing Library?

React Testing Library encourages testing components through observable user behavior rather than internal implementation details. This makes tests more maintainable and helps verify accessible interactions.

### Q5. What is mocking?

Mocking replaces a real dependency with a controlled test implementation. In FileSure, I mocked the CSV loading service to provide deterministic company records while retaining the actual search and filtering logic.

### Q6. Why did you choose Playwright?

Playwright supports automated browser testing across Chromium, Firefox and WebKit. It also provides auto-waiting, screenshots, traces, mobile emulation and failure diagnostics.

### Q7. What is regression testing?

Regression testing ensures that previously working functionality continues working after new features or code changes are introduced.

### Q8. What is test coverage?

Test coverage measures which portions of source code are exercised by automated tests, including statements, branches, functions and lines.

### Q9. Does 100% code coverage mean the application has no bugs?

No. Coverage indicates that code was executed, not that every possible input, interaction or behavior was correctly verified.

### Q10. How did you evaluate your search engine?

I defined expected relevant company identifiers for evaluation queries and compared them with the search engine's ranked results using precision, recall, F1-score, Precision\@K and Mean Reciprocal Rank.

### Q11. What is the difference between precision and recall?

Precision measures the proportion of retrieved results that are relevant. Recall measures the proportion of all relevant results that were successfully retrieved.

### Q12. Why is MRR useful for FileSure?

MRR measures how early the first relevant company appears in ranked results. This is important because users typically inspect the highest-ranked companies first.

### Q13. How would you improve fuzzy search accuracy?

I would create an independently labeled evaluation dataset, compare different fuzzy thresholds and ranking weights, analyze false positives and false negatives, and verify that changes do not reduce exact-match correctness.

### Q14. What is a test fixture?

A test fixture is predefined data or configuration used to establish predictable testing conditions.

### Q15. What is a flaky test?

A flaky test sometimes passes and sometimes fails without a relevant code change. Common causes include timing assumptions, shared state and unreliable external dependencies.

### Q16. What is acceptance testing?

Acceptance testing verifies that the completed software satisfies its original functional and non-functional requirements.

### Q17. What is separation of concerns?

It is an architectural principle that separates different responsibilities into independent modules. FileSure separates presentation, React state, search logic, filtering and data loading.

### Q18. What is a quality gate?

A quality gate is a collection of mandatory checks that must pass before software can proceed to the next development or deployment stage.

### Q19. How did you test accessibility?

I used accessible React queries, automated axe checks, keyboard navigation testing, responsive viewport testing and manual screen reader verification.

### Q20. What makes your project maintainable?

The application uses modular services, reusable utilities, TypeScript interfaces, centralized configuration, meaningful tests, documented architectural decisions and consistent coding practices.

Use these answers after implementing the relevant functionality. For interview questions involving test counts, coverage, latency or accuracy, quote your actual measured results.

---

# Part R - Knowledge assessment

**Step 9 knowledge test**

/15 answered

[Check answers]

---

# Part S - Save the development milestone

## 9.66 Commit your changes

Once the quality checks and acceptance testing are complete\:

```bash
git status
```

```bash
git add .
```

```bash
git commit -m "test: implement comprehensive testing and search relevance evaluation"
```

```bash
git log --oneline
```

Do not commit generated coverage reports, Playwright videos or unnecessary test artifacts.

## 9.67 Engineering decisions and verification limitations

For this stage, I selected the following defaults without requiring additional configuration from you.

| Decision | Selected approach |
|--------|--------|
| Unit testing environment | Node |
| React testing environment | jsdom |
| Browser testing environment | Production preview |
| Browser configurations | Four |
| Coverage targets | 70-80%, depending on metric |
| Search evaluation | Independently labeled company identifiers |
| Initial relevance fixture | Six company records |
| Full evaluation proposal | 50 queries |
| CI retries | Two |
| Browser test timeout | 30 seconds |
| Release approval | Automated and manual checks |

I have not accessed or executed your current local FileSure repository. Therefore, the supplied tests are implementation templates that may require adjustments to your exact component props, accessible names, filter values and function signatures.

The expected 148 unit/integration/evaluation tests and 80 browser executions are calculated from the planned implementation, not actual execution results. The small search evaluation fixture cannot establish search accuracy across all 600 records. The code review identifies potential risks rather than confirmed defects in your latest source code.

Resolve any actual failures before declaring Step 9 complete.

---

# FileSure development roadmap

**Development roadmap**

# 90%

Stage 9 of 10. Completion requires successful local verification.

## Step 9 completion checklist

**Step 9 implementation progress**

/

# %

[Continue to Step 10]

---

# Coming next - Step 10: Production Deployment and Final Project Delivery

Step 10 will be our final development stage. We will transform FileSure from a locally running project into a publicly accessible, professionally documented application that can be submitted as a technical assignment and demonstrated during an interview.

**Before proceeding, complete the testing pipeline, record your actual coverage and search relevance measurements, and resolve any release-blocking defects.**

## Prompt:
12/28/2026, 8:49:52 PM

Step 9 completed successfully. Teach me Step 10: Production deployment and final project delivery for FileSure, including GitHub repository preparation, Vercel deployment, CI/CD with GitHub Actions, production security headers, README documentation, architecture documentation, final submission checklist, project demonstration and interview preparation.

## Response:
12/28/2026, 8:49:53 PM · gpt-6-2

# Step 10 - Production Deployment and Final Project Delivery

(Step 9 completed)

Final stage · 10 of 10

90% of the development roadmap completed. Deployment and final verification remain.

You have successfully completed the nine development stages of FileSure. We have progressed from processing a CSV dataset to developing an intelligent company search application with hybrid search, fuzzy matching, advanced filtering, accessibility, performance optimization and comprehensive testing.

Today, we will complete the remaining engineering work and prepare FileSure for professional submission.

Our objective is to deliver an application that a recruiter, technical interviewer or senior software engineer can open, use, inspect and evaluate without requiring your computer.

## 10.1 Learning objectives

| Topic | What you will learn |
|--------|--------|
| Production build | Preparing optimized application files |
| Git and GitHub | Professional repository management |
| Vercel | Hosting a React application |
| CI/CD | Automated testing and deployment |
| GitHub Actions | Building automated quality gates |
| Security headers | Browser-level production protection |
| Documentation | Professional README and architecture guides |
| Release management | Versioning and publishing releases |
| Project demonstration | Presenting FileSure professionally |
| Interview preparation | Explaining engineering decisions |

## 10.2 Final deliverables

---

# Part A - Understanding production deployment

## 10.3 What is deployment?

Until now, FileSure has been running on your computer using\:

```bash
npm run dev
```

Your application is accessible through an address such as\:

```text
http://localhost:5173
```

However, localhost is primarily intended for local development. A recruiter cannot simply open your localhost address from their computer.

Deployment is the process of publishing your application to an environment where other users can access it.

## 10.4 Development vs production

| Development | Production |
|--------|--------|
| Used by developers | Used by actual users |
| Hot module replacement | Optimized static assets |
| Detailed debugging | Controlled error reporting |
| Localhost | Public HTTPS URL |
| Frequent code modifications | Verified releases |
| `npm run dev` | `npm run build` |

## 10.5 Why Vercel for FileSure?

FileSure currently processes 600 synthetic company records entirely inside the browser.

We do not require a backend server, database server or paid cloud computing infrastructure for the current scope.

Vercel is suitable because it supports\:

- React and Vite applications.
- GitHub repository integration.
- HTTPS certificates.
- Preview deployments.
- Static asset delivery.
- Automatic deployments.
- Configurable HTTP security headers.

A client-side architecture is a deliberate engineering choice for our current dataset size, rather than an attempt to introduce unnecessary complexity.

---

# Part B - Prepare the production build

## 10.6 Run final local verification

Open the FileSure project in VS Code.

Execute\:

```bash
npm run lint
```

```bash
npm run test
```

```bash
npm run test:coverage
```

```bash
npm run test:e2e
```

```bash
npm run build
```

Alternatively, use the combined command created in Step 9\:

```bash
npm run test:all
```

All required checks must pass before continuing.

## 10.7 Understand the production build

When you execute\:

```bash
npm run build
```

Vite generates a production-ready directory named `dist`\.

```text
dist/
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
├── data/
│   └── companies.csv
├── index.html
└── Other public assets
```

The actual filenames will differ because Vite generates content-based hashes.

### What happens during the build?

## 10.8 Preview the production application

Run\:

```bash
npm run preview
```

Open\:

[localhost](http://localhost:4173/?utm_source=chatgpt.com)

Verify that search, fuzzy matching, filters, sorting, highlighting and pagination work in the production build.

Also verify that the dataset is accessible\:

[localhost](http://localhost:4173/data/companies.csv?utm_source=chatgpt.com)

If the CSV fails to load, check that it exists inside\:

```text
public/data/companies.csv
```

Vite copies files from the `public` directory into the production output.

---

# Part C - Professional GitHub repository preparation

## 10.9 Final project folder structure

Your project should approximately resemble the following structure.

```text
filesure/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│   ├── data/
│   │   └── companies.csv
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   ├── benchmarks/
│   ├── components/
│   ├── constants/
│   ├── evaluation/
│   ├── hooks/
│   ├── services/
│   ├── tests/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── e2e/
│   ├── search.spec.ts
│   ├── accessibility.spec.ts
│   └── reliability.spec.ts
│
├── docs/
│   ├── screenshots/
│   ├── ARCHITECTURE.md
│   ├── TESTING.md
│   ├── CODE_REVIEW.md
│   └── PERFORMANCE.md
│
├── .gitignore
├── .nvmrc
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.ts
├── vitest.config.ts
├── vite.config.ts
├── vercel.json
└── README.md
```

Some filenames may differ depending on your implementation in earlier stages.

## 10.10 Finalize `.gitignore`

Open `.gitignore` and ensure the following entries are included.

```gitignore
# Dependencies
node_modules/

# Production build
dist/
dist-ssr/

# Testing artifacts
coverage/
playwright-report/
test-results/
playwright/.cache/

# Environment variables
.env
.env.*
!.env.example

# Logs
*.log
npm-debug.log*

# Local configuration
*.local
.vercel/

# Operating system
.DS_Store
Thumbs.db

# Editor configuration
.idea/
```

Preserve any useful existing rules.

### Important distinction

`.gitignore` prevents untracked files from being added to Git. It does not automatically remove files that are already tracked.

Check\:

```bash
git ls-files
```

If generated coverage files were previously committed, remove them from Git tracking using\:

```bash
git rm -r --cached --ignore-unmatch coverage
```

This removes them from Git tracking without deleting your local coverage report.

## 10.11 Configure ESLint exclusions

Open your existing `eslint.config.js`\.

If you are using Vite's standard flat ESLint configuration, update the existing `globalIgnores` entry\:

```javascript
globalIgnores([
  "dist/**",
  "coverage/**",
  "playwright-report/**",
  "test-results/**",
  ".vercel/**",
]),
```

Do not replace your existing TypeScript, React Hooks or React Refresh linting rules.

This prevents ESLint from unnecessarily analyzing generated test reports and production assets.

Run\:

```bash
npm run lint
```

## 10.12 Pin the Node.js version

Check your installed version\:

```bash
node -v
```

Create a file named\:

```text
.nvmrc
```

For example, if your application has been successfully tested using Node.js 22, enter\:

```text
22
```

In `package.json`, add\:

```json
"engines": {
  "node": "22.x"
}
```

Use the same supported Node.js major version in your local environment, GitHub Actions and Vercel.

Node.js 22 is the example baseline for this tutorial. If your existing dependency requirements or hosting configuration require another supported version, use that consistently instead.

## 10.13 Set the application version

Run\:

```bash
npm version 1.0.0 --no-git-tag-version
```

This updates the project version without automatically creating a Git commit or tag.

Our first stable release will be\:

```text
FileSure v1.0.0
```

### Understanding semantic versioning

## 1

**MAJOR**

# \.

## 0

**MINOR**

# \.

## 0

**PATCH**

---

**Major\:** Incompatible changes to established behavior or interfaces.

**Minor\:** New backward-compatible functionality.

**Patch\:** Backward-compatible bug fixes.

Examples\:

| Version | Example |
|--------|--------|
| 1.0.0 | First stable release |
| 1.0.1 | Fix incorrect filter count |
| 1.1.0 | Add company comparison feature |
| 2.0.0 | Introduce incompatible application changes |

---

# Part D - Production branding and metadata

## 10.14 Create a professional favicon

Create\:

**File\:** `public/favicon.svg`

```xml

<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 64 64">

  <rect width="64"
        height="64"
        rx="14"
        fill="#173E70"/>

  <path d="M32 12 L48 19 V31
           C48 41 41 48 32 53
           C23 48 16 41 16 31
           V19 Z"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="3.5"
        stroke-linejoin="round"/>

  <path d="M24 32 L30 38 L41 26"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"/>

</svg>
```

```svg
<svg viewBox="0 0 64 64" width="90px" height="90px" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="14" fill="#173E70" /><path d="M32 12 L48 19 V31 C48 41 41 48 32 53 C23 48 16 41 16 31 V19 Z" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round" /><path d="M24 32 L30 38 L41 26" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></svg>
```

# FileSure

Proposed application favicon

If you already created a FileSure favicon in Step 6, retain your existing branding instead.

## 10.15 Update `index.html`

Replace the default Vite metadata with the following.

```html

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />

    <link
      rel="icon"
      type="image/svg+xml"
      href="/favicon.svg"
    />

    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />

    <meta
      name="theme-color"
      content="#173E70"
    />

    <meta
      name="description"
      content="FileSure is an intelligent company search application supporting company names, historical names, registration numbers, fuzzy search and advanced filtering."
    />

    <meta
      property="og:title"
      content="FileSure | Intelligent Company Search"
    />

    <meta
      property="og:description"
      content="Explore a synthetic company directory with intelligent search, typo tolerance and advanced filters."
    />

    <meta
      property="og:type"
      content="website"
    />

    <title>
      FileSure | Intelligent Company Search
    </title>
  </head>

  <body>
    <div id="root"></div>

    <script
      type="module"
      src="/src/main.tsx"
    ></script>
  </body>
</html>
```

### Why is this important?

The page title identifies your application in browser tabs. Metadata helps search engines and social sharing services understand the page. The favicon provides a recognizable visual identity.

```svg
<svg viewBox="0 0 64 64" width="20px" height="20px" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="14" fill="#173E70" /><path d="M32 12 L48 19 V31 C48 41 41 48 32 53 C23 48 16 41 16 31 V19 Z" stroke="white" stroke-width="3.5" fill="none" /><path d="M24 32 L30 38 L41 26" stroke="white" stroke-width="4" fill="none" /></svg>
```

FileSure &#124; Intelligent Company Search

your-filesure-project.vercel.app

---

# FileSure

Intelligent Company Search

Illustrative browser preview - not a live deployment.

## 10.16 Add a dataset disclaimer

Since FileSure uses synthetic company information, users should not mistake it for an official government company registry.

Add an appropriate disclaimer to your existing application footer.

```tsx
<footer className="site-footer">
  <p>
    FileSure - Intelligent Company Search
  </p>

  <p>
    This application uses synthetic company data
    for demonstration purposes and is not an
    official company registry.
  </p>
</footer>
```

If the dataset was supplied as part of a technical assignment, confirm that you are permitted to publish it and the assignment solution publicly before pushing to a public repository.

---

# Part E - Production security headers

## 10.17 What are HTTP security headers?

HTTP security headers are instructions sent by the hosting server to the browser.

They help the browser enforce security restrictions on the application.

For example, a Content Security Policy can restrict which JavaScript resources a browser is allowed to execute.

FileSure is a static frontend, but that does not mean security can be ignored.

## 10.18 Create Vercel configuration

Create the following file in the project root.

**File\:** `vercel.json`

```json

{
  "$schema": "https://openapi.vercel.sh/vercel.json",

  "framework": "vite",

  "buildCommand": "npm run build",

  "outputDirectory": "dist",

  "headers": [
    {
      "source": "/(.*)",

      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
        }
      ]
    }
  ]
}
```

This configuration assumes that FileSure uses locally bundled scripts, styles, fonts and data, without external APIs or analytics services.

## 10.19 Understand every security header

## 10.20 Understand the Content Security Policy

| Directive | Purpose |
|--------|--------|
| `default-src 'self'` | Restricts default resource loading to the same origin |
| `script-src 'self'` | Permits same-origin scripts |
| `style-src 'self' 'unsafe-inline'` | Allows local CSS and inline styles |
| `img-src 'self' data:` | Allows local images and data URLs |
| `font-src 'self'` | Permits locally hosted fonts |
| `connect-src 'self'` | Restricts network connections to the same origin |
| `object-src 'none'` | Disables embedded plugin objects |
| `frame-ancestors 'none'` | Prevents framing of FileSure |
| `base-uri 'self'` | Restricts document base URLs |
| `form-action 'self'` | Restricts form submission destinations |

The inline-style exception is a compatibility decision for potential React inline styles. It weakens the style policy compared with a stricter CSP. Remove it if your production application works without it.

Do not add `'unsafe-eval'` or permit arbitrary script origins merely to eliminate browser console warnings.

### Important security limitation

The entire company dataset is downloaded by the browser.

Therefore, anyone accessing FileSure can inspect or download that dataset.

Security headers do not make publicly served CSV data private. A future version containing confidential company information would require authentication, server-side authorization and a different data access architecture.

---

# Part F - CI/CD with GitHub Actions

## 10.21 What is CI/CD?

CI/CD stands for Continuous Integration and Continuous Delivery or Deployment.

### Continuous Integration

Whenever a developer pushes code, automated checks verify that the application remains functional.

### Continuous Delivery

The application is automatically prepared for release after successful verification, but releasing it may require manual approval.

### Continuous Deployment

Verified changes are automatically deployed to production.

For FileSure, we will use GitHub Actions for CI, protected pull requests for integration control, and Vercel for automatic deployment from the production branch.

## 10.22 Create GitHub Actions workflow

Create these folders in your project root\:

```text
.github/
└── workflows/
```

Inside `workflows`, create\:

**File\:** `.github/workflows/ci.yml`

```yaml

name: FileSure CI

on:
  push:
    branches:
      - main

  pull_request:
    branches:
      - main

  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: filesure-ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  quality-checks:
    name: Quality Checks

    runs-on: ubuntu-latest

    timeout-minutes: 15

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version-file: ".nvmrc"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Run ESLint
        run: npm run lint

      - name: Run tests and coverage
        run: npm run test:coverage

      - name: Build production application
        run: npm run build

      - name: Upload coverage report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: coverage/
          if-no-files-found: ignore
          retention-days: 7

  browser-tests:
    name: Browser Tests

    needs: quality-checks

    runs-on: ubuntu-latest

    timeout-minutes: 30

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version-file: ".nvmrc"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Execute end-to-end tests
        run: npm run test:e2e

      - name: Upload Playwright report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
          if-no-files-found: ignore
          retention-days: 7
```

The action versions above are example compatible major-version references, not a claim that they are the latest available versions. For stricter supply-chain security, review and pin trusted actions to verified full commit SHAs.

## 10.23 Understand the workflow

| Configuration | Explanation |
|--------|--------|
| `on: push` | Executes when changes are pushed to main |
| `on: pull_request` | Verifies proposed changes before merging |
| `workflow_dispatch` | Allows manual execution |
| `permissions` | Restricts the workflow's GitHub token permissions |
| `concurrency` | Cancels superseded runs for the same reference |
| `runs-on` | Selects the operating system |
| `npm ci` | Installs dependencies using the lockfile |
| `needs` | Establishes dependencies between jobs |
| `if: always()` | Attempts report upload even when tests fail |
| `retention-days` | Controls artifact retention |

### Why `npm ci` instead of `npm install`?

`npm ci` installs dependencies according to `package-lock.json` and fails when the lockfile and package manifest are inconsistent.

This improves reproducibility in automated environments.

## 10.24 Interactive CI/CD simulation

## FileSure CI pipeline simulator

Select a simulated failure and execute the pipeline.

Current selection unavailable.

---

Production protection requires configured branch rules.

[Run simulation]

The simulator demonstrates the intended quality gate. It does not execute your actual GitHub workflow.

---

# Part G - Professional project documentation

## 10.25 Create the final README

The README is usually the first document a technical reviewer sees when opening your GitHub repository.

It should explain what the application does, why it exists, how it works and how to run it.

Replace your existing `README.md` with the following, updating the placeholders and measured results.

**document: **

# FileSure - Intelligent Company Search

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Type%20Safety-3178C6)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF)
![Vitest](https://img.shields.io/badge/Vitest-Testing-6E9F18)
![Playwright](https://img.shields.io/badge/Playwright-E2E%20Testing-2EAD33)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## Overview

FileSure is a responsive company discovery application designed to help users efficiently search and identify companies within a dataset of 600 synthetic company records.

The application combines deterministic search techniques with fuzzy matching to support company names, historical names, registration numbers, abbreviations and minor spelling mistakes.

It provides advanced filtering, relevance ranking, accessible user interactions and graceful handling of invalid inputs and application failures.

## Live Demonstration

- Live application: [Insert Vercel deployment URL]
- Source code: [Insert GitHub repository URL]

## Problem Statement

Traditional company directories can make it difficult to identify the correct organization when company names are similar, users enter spelling mistakes or companies have changed their registered names.

FileSure addresses these challenges through hybrid search, contextual company information and intuitive filtering.

## Key Features

### Intelligent Search

- Current company name search
- Previous company name search
- Exact and partial registration number search
- Case-insensitive search
- Company abbreviation normalization
- Fuse.js fuzzy matching
- Relevance-based result ranking
- Search suggestions and highlighting

### Advanced Filtering

- Registration state filtering
- Company status filtering
- Dynamic filter counts
- Combined search and filtering
- Alphabetical sorting
- Incorporation date sorting
- Paid-up capital sorting
- Search and filter reset functionality

### User Experience

- Responsive mobile-first interface
- Accessible form controls
- Keyboard navigation
- Screen reader support
- Loading and error states
- Helpful no-result suggestions
- Incremental result rendering

### Engineering Quality

- TypeScript type safety
- CSV parsing and validation
- Modular application architecture
- Memoized search indexing
- Error boundaries
- Unit and integration testing
- Cross-browser end-to-end testing
- Automated accessibility checks
- Search relevance evaluation
- GitHub Actions CI
- Vercel deployment

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React |
| Programming language | TypeScript |
| Build tool | Vite |
| Styling | CSS |
| CSV processing | Papa Parse |
| Fuzzy search | Fuse.js |
| Icons | Lucide React |
| Unit testing | Vitest |
| Integration testing | React Testing Library |
| End-to-end testing | Playwright |
| Accessibility testing | axe-core |
| Code quality | ESLint |
| Continuous integration | GitHub Actions |
| Hosting | Vercel |

## System Architecture

```mermaid
flowchart TD
    A[CSV Dataset] --> B[Data Loading and Validation]
    B --> C[Normalized Company Records]
    C --> D[Reusable Search Index]
    Q[User Search Query] --> E[Query Validation]
    E --> F[Hybrid Search Engine]
    D --> F
    F --> G[Filtering and Sorting]
    G --> H[Incremental Result Rendering]
    H --> I[Responsive React Interface]
```

## Search Strategy

The search engine combines exact, prefix, partial and fuzzy matching.

Exact company registration number matches receive the highest priority. Current and previous company names are normalized before matching, while Fuse.js provides approximate matching for supported misspelled queries.

Results are identified by unique company registration numbers to prevent accidental merging of companies with identical names.

## Dataset

The application uses 600 synthetic company records.

Each record contains:

- Company registration number
- Current company name
- Previous company name, when available
- Registration state
- Incorporation date
- Company status
- Paid-up capital in INR

The dataset is intended for demonstration and software evaluation purposes.

## Installation

### Prerequisites

- A compatible Node.js version matching `.nvmrc`
- npm
- Git

### Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd filesure
```

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open the localhost URL displayed in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

## Testing

```bash
npm run lint
npm run test
npm run test:coverage
```

Install browser dependencies before executing end-to-end tests:

```bash
npx playwright install
npm run test:e2e
```

Run the complete quality pipeline:

```bash
npm run test:all
```

## Engineering Results

| Metric | Measured Result |
|---|---|
| Dataset size | 600 records |
| Unit and integration tests | Insert verified result |
| End-to-end test executions | Insert verified result |
| Statement coverage | Insert measured percentage |
| Branch coverage | Insert measured percentage |
| Search P95 latency | Insert measured value |
| Mean Reciprocal Rank | Insert measured value and evaluation scope |
| Typo search hit rate | Insert measured value |

## Screenshots

Add screenshots of the actual application:

- Desktop company directory
- Fuzzy search results
- Advanced filters
- Mobile interface
- No-result experience

## Deployment

FileSure is deployed using Vercel.

GitHub Actions automates linting, production build verification, unit tests, integration tests, coverage checks and browser tests.

## Documentation

- [Architecture Documentation](docs/ARCHITECTURE.md)
- [Testing Documentation](docs/TESTING.md)
- [Code Review](docs/CODE_REVIEW.md)
- [Performance Documentation](docs/PERFORMANCE.md)

## Design Decisions

The current application uses client-side search because the dataset is small enough to process efficiently in a browser.

This approach reduces infrastructure complexity and eliminates the need for a dedicated search server or database.

The modular architecture allows future migration to a backend search service if dataset size, confidentiality or operational requirements increase.

## Future Enhancements

- Backend-powered company search
- Larger company datasets
- Server-side pagination
- Company comparison
- Search analytics
- Saved searches
- Web Worker-based search processing where justified by benchmarks

## Disclaimer

FileSure uses synthetic company data for demonstration purposes. It is not an official company registry and should not be used as a substitute for verified regulatory information.

## Author

Nithesh

Computer Science and Engineering

GitHub: https://github.com/Nitheshbala10

Do not leave placeholder links or unverified numerical claims in the final published README.

## 10.26 Create architecture documentation

**File\:** `docs/ARCHITECTURE.md`

**document: **

# FileSure - System Architecture

## 1. Architectural Overview

FileSure is a client-side company search application built with React, TypeScript and Vite.

The application separates presentation, application state, business logic and data access responsibilities.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Presentation Layer]
    B --> C[Custom React Hooks]
    C --> D[Query Validation and Normalization]
    D --> E[Hybrid Search Service]
    E --> F[Filtering and Sorting Service]
    F --> B

    G[Static CSV Dataset] --> H[CSV Loading Service]
    H --> I[Record Validation]
    I --> J[Normalized Search Index]
    J --> E
```

## 3. Presentation Layer

The presentation layer contains React components responsible for search input, filters, company cards, suggestions, loading indicators, empty states and error recovery.

Components receive typed props and render application state.

## 4. Application State Layer

Custom React hooks coordinate search queries, validation, filters, sorting and derived search results.

Memoization is used where appropriate to avoid unnecessary index construction and repeated computations.

## 5. Business Logic Layer

The business logic layer implements:

- Company name normalization
- Registration number normalization
- Exact matching
- Prefix matching
- Partial matching
- Fuzzy matching
- Relevance ranking
- Dynamic filter counts
- Filtering and sorting

Search logic is separated from React rendering to improve testability and maintainability.

## 6. Data Access Layer

The company service retrieves the static CSV dataset and parses it using Papa Parse.

Records are validated for required fields, supported company statuses, valid dates, capital values and unique company registration numbers.

Invalid datasets are handled through controlled error states.

## 7. Search Processing

1. Receive the raw search query.
2. Validate input length and supported content.
3. Normalize company names and identifiers.
4. Execute deterministic matching.
5. Execute eligible fuzzy matching.
6. Deduplicate results using company registration numbers.
7. Rank search results.
8. Apply selected filters.
9. Apply sorting.
10. Render the appropriate result window.

## 8. Performance Strategy

The application uses reusable search indexes, memoized derived values and incremental company-card rendering.

Performance improvements are evaluated using repeatable benchmarks rather than assumptions.

## 9. Security Considerations

The application treats search input and dataset content as untrusted text.

React text rendering is preferred over raw HTML insertion.

Production security headers restrict resource loading, framing and unnecessary browser permissions.

The dataset is publicly accessible because it is delivered as a static asset. No confidential data should be stored in this architecture.

## 10. Accessibility

The application is designed around semantic HTML, accessible names, keyboard interaction, visible focus indicators, responsive layouts and meaningful result announcements.

Automated accessibility checks are supplemented by manual verification.

## 11. Deployment Architecture

```mermaid
flowchart LR
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Verified Pull Request]
    D --> E[Production Branch]
    E --> F[Vercel Build]
    F --> G[HTTPS Static Hosting]
    G --> H[User Browser]
```

## 12. Architectural Trade-offs

Client-side search provides low infrastructure complexity for the current 600-record dataset.

However, increasing dataset size may introduce higher download costs, memory consumption and search latency.

Confidential datasets would require authenticated server-side data access.

Future architecture changes should be driven by measured performance, security requirements and actual user needs.

## 10.27 Create performance documentation

**File\:** `docs/PERFORMANCE.md`

**document: **

# FileSure - Performance Evaluation

## Objective

Evaluate the responsiveness of FileSure's indexed hybrid company search and identify potential scalability limitations.

## Benchmark Environment

- Operating system: [Insert actual environment]
- Processor: [Insert actual processor]
- Memory: [Insert actual memory]
- Node.js version: [Insert actual version]
- Browser: [Insert actual browser]
- Application version: 1.0.0

## Methodology

Search indexes are constructed before measuring repeated search operations unless index construction is the specific operation under evaluation.

Representative queries include exact identifiers, current names, historical names, spelling mistakes, partial names and unknown queries.

Record warm-up iterations, measured iterations and the dataset size for reproducibility.

## Results

| Dataset Size | Index Build Time | Median Search | P95 Search |
|---|---|---|---|
| 600 records | Pending | Pending | Pending |
| 6,000 records | Pending | Pending | Pending |
| 60,000 records | Pending | Pending | Pending |

Larger datasets should be clearly identified as synthetic benchmark datasets.

## Optimization Techniques

- Reusable normalized search indexes
- Memoization of derived search results
- Controlled query validation
- Efficient result deduplication
- Incremental rendering
- Avoidance of unnecessary component rendering

## Limitations

Search-function benchmarks do not necessarily measure complete browser interaction latency.

Results depend on hardware, browser engine, dataset characteristics and query complexity.

Synthetic scalability tests do not establish production capacity.

## Conclusion

Complete this section using actual benchmark measurements and identify whether further optimization is justified.

Use the benchmark results you obtained in Step 8. Do not invent performance measurements for dataset sizes you did not test.

---

# Part H - Upload FileSure to GitHub

## 10.28 Create the repository

Open\:

[github.com](https://github.com/new?utm_source=chatgpt.com)

Use the following configuration.

## New repository configuration

Repository name

FileSure

Description

Intelligent company search with hybrid matching, advanced filters, accessible UI and automated testing.

Visibility

**Public, if publication is permitted**

Initialize README

No

Add .gitignore

No

Add license

Decide after reviewing ownership

Do not initialize the repository with another README because we already have a complete local project and Git history.

If the assignment is confidential, use a private repository and provide access only to authorized reviewers.

## 10.29 Connect your local repository

First check your existing repository\:

```bash
git status
```

```bash
git remote -v
```

```bash
git branch
```

If Git has not been initialized\:

```bash
git init
```

Stage and commit your final changes\:

```bash
git add .
```

```bash
git commit -m "chore: prepare FileSure v1.0.0 for production deployment"
```

Rename the current branch to main\:

```bash
git branch -M main
```

Add the GitHub repository\:

```bash
git remote add origin https://github.com/Nitheshbala10/FileSure.git
```

If `origin` already exists, inspect it first. Only change it if it points to the wrong repository.

```bash
git remote set-url origin https://github.com/Nitheshbala10/FileSure.git
```

Push the application\:

```bash
git push -u origin main
```

Your intended repository address will be\:

[github.com](https://github.com/Nitheshbala10/FileSure?utm_source=chatgpt.com)

This is the proposed repository URL, not a repository I have verified as existing.

## 10.30 Verify GitHub Actions

Open your GitHub repository and navigate to the **Actions** tab.

You should see the FileSure CI workflow.

**FileSure CI**

Expected workflow

---

Illustrative successful workflow. Verify your actual GitHub Actions results.

If a workflow fails, click the failed job and inspect its logs.

A successful local test does not guarantee successful CI because the operating system, dependency installation and environment may differ.

## 10.31 Configure branch protection

Once the workflow has executed at least once\:

1. Open your GitHub repository settings.
2. Navigate to Rules or Branches, depending on the available interface.
3. Create a protection rule or ruleset targeting `main`\.
4. Require a pull request before merging.
5. Require the `Quality Checks` and `Browser Tests` status checks.
6. Prevent force pushes and branch deletion.
7. Save the configuration.

For a solo project, avoid requiring an approval from another reviewer unless someone is available to review your pull requests.

The availability of branch protection features depends on repository visibility and GitHub plan.

### Why this matters

Vercel's automatic deployment does not inherently wait for a separate GitHub Actions workflow to pass.

Protecting the main branch ensures that ordinary feature changes must pass the required checks before being merged into the production branch.

Without that protection, a direct push to main may trigger deployment even while CI is still running.

## 10.32 Professional Git workflow

For future modifications, create a feature branch\:

```bash
git checkout -b fix/search-ranking
```

Make your changes.

```bash
git add .
```

```bash
git commit -m "fix: improve company search ranking"
```

```bash
git push -u origin fix/search-ranking
```

Create a pull request on GitHub, wait for CI to pass, review the changes and merge.

---

# Part I - Deploy FileSure to Vercel

## 10.33 Create your Vercel account

Open\:

[vercel.com](https://vercel.com/signup?utm_source=chatgpt.com)

Sign in using your GitHub account and authorize the repository access required for FileSure.

## 10.34 Import your GitHub repository

[![Image](https://images.openai.com/static-rsc-4/i0O6C9MZwC03e0N-jjKOjgFeeZaPo_hsT0ctFpCpjHXz37aJ5pDv313l2lojbSE8zhl5EO-h59tQz8dU_A8QWNaSou4XYKFiDpFu9XUzbq2D9c4A9sp5QRIOTjuH0yuWvk1QmbI8jj3wY9xoYTWyn2RC2Xkoa8Oo5ZJE981y5m0__ITGtPZ0awVlH_Rp77KK?purpose=fullsize)](https://juejin.cn/post/7397285224350007334)

**1\. Create a project**

Open the Vercel dashboard and select the option to add a new project.

---

[![Image](https://images.openai.com/static-rsc-4/FNYZag_VD_FYC6BqTrs0NBc_WD8xLwXMJ9ROzs4h9p6acgU3sEc6LjtgYrSeldzyd84wHqxV-xcTkc4VmuDDZDkSSpQ5diujLx1CboalvffYyskaDniRk6WvFVOwy_WYHS7pe-P9HJjotAwmOm2DM3Q57G_BvEwL0KgV8W5PHXr8J1PsLmxXq-VkpC7bbMp2?purpose=fullsize)](https://vercel.com/docs/git)

**2\. Import FileSure**

Locate the FileSure GitHub repository and select Import.

---

[![Viteでフロントエンド開発環境を作成+Vercelにデプロイ](https://images.openai.com/static-rsc-4/U7ymodckR2UP4gMFLuf3EJx2Fs73EiryQc_qoBXn0FZ529_IUU4hvlA2ebY_UY6wMM0ZJrHGFb8RjFCqR2nclFswcmKCnll3IK2BpFW5WcfFoRkxLfIhsOEmjO1MGZPHNM3w73-CXhd8vFP1pfGT9HN7kDUabPJgsubovFrNOHXsr7QuUXKdwmKTui5cYaca?purpose=fullsize)](https://zenn.dev/carknow/articles/b9e1f565121ac6)

**3\. Configure the build**

Verify the Vite framework preset, build command and output directory.

---

[![How to Host Your Application on Vercel with a Custom Domain](https://images.openai.com/static-rsc-4/exxv2DwGDF5tZ29erNdIM5oWjvDSRbJ6yCrr2WR2_5jp4CZOfkxbqwQ_aWKvdm9wHR65gh0ZH8KHuapZfVCLpJ8fCaSm4IbRcYDmexFfsKpiHehLQT4pdRyi2NiArnvVDmCuU3pYWjE8PShZqE1gWwws_wsi72Fhd4ttjDbUOXF5xKJFk-irmfTRQ5TN3UwL?purpose=fullsize)](https://ricardomorais.hashnode.dev/how-to-host-your-application-on-vercel-with-a-custom-domain)

**4\. Deploy**

Start the deployment and wait for the production build to complete.

The screenshots are general interface references. The exact Vercel interface may differ.

## 10.35 Vercel build configuration

Use the following settings.

| Setting | Value |
|--------|--------|
| Project name | `filesure` |
| Framework preset | Vite |
| Root directory | `./` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm ci` |
| Node.js version | Match `.nvmrc` |
| Production branch | `main` |
| Environment variables | None required for current implementation |

Your `vercel.json` already defines several of these settings.

If your repository contains another parent folder above the actual Vite project, change the root directory accordingly.

## 10.36 Deploy the application

Click **Deploy**\.

Vercel will retrieve your repository, install dependencies, build the application and publish the resulting static assets.

After a successful deployment, Vercel will provide a public URL.

It may resemble\:

```text
https://filesure.vercel.app
```

The actual domain depends on project name availability.

**FileSure production deployment**

Example deployment configuration

---

Actual deployment status must be verified in your Vercel dashboard.

## 10.37 Production deployment vs preview deployment

| Preview | Production |
|--------|--------|
| Used for proposed changes | Used by actual users |
| Often associated with feature branches | Associated with the production branch |
| Temporary or branch-specific URL | Stable production URL |
| Useful for reviewing changes | Intended for verified releases |

This allows you to inspect changes before they become part of the main application.

---

# Part J - Production verification

## 10.38 Verify HTTP security headers

Since you are working on Windows, open PowerShell.

Run the following command after replacing the URL with your actual deployment address\:

```powershell
curl.exe -I https://YOUR-PROJECT.vercel.app
```

You should inspect the returned headers for\:

```text
HTTP/2 200

x-content-type-options: nosniff

x-frame-options: DENY

referrer-policy: strict-origin-when-cross-origin

permissions-policy: camera=(), microphone=(), geolocation=()

content-security-policy: default-src 'self'; ...
```

Header capitalization and protocol version may differ.

Also inspect whether the hosting platform provides Strict-Transport-Security and confirm that HTTP requests redirect to HTTPS.

## 10.39 Verify using browser developer tools

Open your deployed FileSure application.

Press\:

```text
F12
```

Navigate to the Network tab and reload the page.

Select the main document request and inspect its response headers.

Verify\:

- The main document loads successfully.
- JavaScript and CSS assets load successfully.
- The CSV request returns a successful response.
- No unexpected external resources are requested.
- The browser console contains no unexpected errors or CSP violations.

## 10.40 Run production browser smoke tests

Local Playwright tests are valuable, but we should also verify the actual hosted application.

Create\:

**File\:** `scripts/smoke-production.mjs`

```javascript

import { chromium } from "@playwright/test";

const url = process.argv[2];

if (!url) {
  console.error(
    "Usage: node scripts/smoke-production.mjs <URL>"
  );

  process.exit(1);
}

const parsedUrl = new URL(url);

if (parsedUrl.protocol !== "https:") {
  throw new Error(
    "Production URL must use HTTPS"
  );
}

const browser = await chromium.launch({
  headless: true,
});

try {
  const page = await browser.newPage();

  const errors = [];

  page.on("pageerror", error => {
    errors.push(error.message);
  });

  const response = await page.goto(url);

  if (!response || !response.ok()) {
    throw new Error(
      "Production application failed to load"
    );
  }

  const input = page.getByRole("searchbox");

  await input.waitFor({
    state: "visible",
  });

  await page.getByRole("article")
    .first()
    .waitFor({
      state: "visible",
    });

  console.log("PASS: Application loaded");

  await input.fill(
    "U63241UP2023PTC100000"
  );

  await page.getByRole("article")
    .filter({
      hasText: "U63241UP2023PTC100000",
    })
    .first()
    .waitFor({
      state: "visible",
    });

  console.log("PASS: Exact company search");

  await input.fill("xyz123random");

  await page.getByRole("heading", {
    name: /no matching|no companies|no results/i,
  }).waitFor({
    state: "visible",
  });

  if (
    await page.getByRole("article").count() !== 0
  ) {
    throw new Error(
      "Unexpected company results"
    );
  }

  console.log("PASS: No-match handling");

  if (errors.length > 0) {
    throw new Error(
      errors.join("\n")
    );
  }

  console.log(
    "PASS: No uncaught page errors"
  );

  console.log(
    "Production smoke tests completed."
  );

} finally {
  await browser.close();
}
```

Add the following script inside your existing `package.json` scripts section\:

```json
"test:production": "node scripts/smoke-production.mjs"
```

Execute\:

```bash
npm run test:production -- https://YOUR-PROJECT.vercel.app
```

Expected output\:

```text
PASS: Application loaded
PASS: Exact company search
PASS: No-match handling
PASS: No uncaught page errors
Production smoke tests completed.
```

This is a small smoke-test suite, not a replacement for the full Step 9 testing pipeline.

The script assumes that the accessible names and company-card roles remain consistent with our earlier implementation.

## 10.41 Troubleshooting deployment errors

| Problem | Possible solution |
|--------|--------|
| Build fails on Vercel | Inspect deployment logs and run the same build locally |
| TypeScript compilation error | Fix the reported type errors |
| CSV returns 404 | Verify the file is committed inside `public/data/` |
| Blank page | Inspect JavaScript errors, asset paths and CSP violations |
| Works on Windows but not CI | Check case-sensitive filenames and imports |
| Node.js version mismatch | Align local, CI and hosting versions |
| Dependency installation fails | Verify `package-lock.json` and run `npm ci` |
| Styles blocked by CSP | Inspect blocked resources and adjust only necessary directives |
| Deployment not updating | Check Git integration and production branch |
| Production URL inaccessible | Inspect deployment protection and access settings |

Linux environments generally use case-sensitive filenames. An import such as `Companycard.tsx` may work on some Windows setups but fail when the actual filename is `CompanyCard.tsx`\.

---

# Part K - Capture professional project screenshots

## 10.42 Screenshots required for submission

Capture the actual deployed application, not a mockup.

These illustrations show what to capture. They are not screenshots of your completed application.

Save your actual screenshots inside\:

```text
docs/screenshots/
├── desktop.png
├── fuzzy-search.png
├── filters.png
├── mobile.png
├── no-results.png
└── ci-results.png
```

Add them to your README\:

```markdown
## Application Screenshots

### Desktop Experience

![Desktop](docs/screenshots/desktop.png)

### Intelligent Fuzzy Search

![Fuzzy Search](docs/screenshots/fuzzy-search.png)

### Mobile Experience

![Mobile](docs/screenshots/mobile.png)
```

Before publishing screenshots, ensure they do not expose account information, credentials or unrelated personal information.

---

# Part L - Record your final engineering results

## 10.43 FileSure final project metrics

Enter your actual results from Steps 8 and 9.

## FileSure engineering results

Use verified measurements only.

---

[Copy README metrics table]

When presenting search accuracy, mention the evaluation dataset size and methodology.

For example, an MRR of 0.95 measured against six fixture companies should not be presented as proof of 95% search accuracy across all 600 companies.

---

# Part M - Publish the first stable release

## 10.44 Commit the final documentation

Once deployment, screenshots and documentation are complete\:

```bash
git checkout main
```

```bash
git pull --ff-only origin main
```

```bash
git checkout -b docs/final-delivery
```

Make your final documentation changes.

```bash
git add .
```

```bash
git commit -m "docs: finalize FileSure deployment and engineering documentation"
```

```bash
git push -u origin docs/final-delivery
```

Create a pull request, wait for CI and merge.

## 10.45 Create a Git release tag

After the final pull request is merged and the production deployment is verified\:

```bash
git checkout main
```

```bash
git pull --ff-only origin main
```

```bash
git tag -a v1.0.0 -m "FileSure first stable release"
```

```bash
git push origin v1.0.0
```

Open your GitHub repository, navigate to Releases and create a release using the `v1.0.0` tag.

### Release title

```text
FileSure v1.0.0 - Initial Stable Release
```

### Release description

**standard: **

## FileSure v1.0.0 - Initial Stable Release

The first stable release of FileSure, an intelligent company discovery application built with React, TypeScript and Vite.

### Features

- Search across 600 synthetic company records.
- Current name, previous name and registration number search.
- Hybrid search with fuzzy matching and relevance ranking.
- Advanced state and status filtering.
- Dynamic filter counts and multiple sorting options.
- Responsive and accessible user interface.
- Input validation and application error recovery.
- Automated unit, integration and cross-browser testing.
- Search relevance evaluation and performance benchmarking.
- GitHub Actions CI and Vercel production deployment.

### Documentation

Includes installation instructions, architecture documentation, testing methodology, performance evaluation and engineering code review.

### Dataset Notice

The application uses synthetic company records for demonstration purposes and is not an official company registry.

Publish the release only after verifying the final application.

---

# Part N - Prepare your project demonstration

## 10.46 Five-minute technical demonstration

When demonstrating FileSure, avoid spending the entire presentation explaining code. First demonstrate the problem, then the working application, followed by your engineering decisions.

Five-minute presentation plan

## 10.47 Live demonstration search queries

Use these queries during your demonstration.

Rehearse these queries on the production application before the interview.

## 10.48 Professional project presentation script

**standard: **

Good morning.

I developed FileSure, an intelligent company search application designed to simplify company discovery within a dataset of 600 synthetic company records.

The main problem I addressed was that traditional search systems can struggle when users enter spelling mistakes, abbreviated company names, historical names or names shared by multiple organizations.

To solve this, I implemented a hybrid search engine that combines exact matching, prefix matching, partial matching and Fuse.js fuzzy matching. I also developed normalization techniques to handle differences in capitalization, whitespace and common company abbreviations.

Each company is uniquely identified by its registration number, which prevents companies with identical names from being incorrectly merged.

The application provides advanced state and status filters, dynamic filter counts, multiple sorting options, search suggestions and a responsive user interface.

From an architectural perspective, I separated the presentation layer, React state management, business logic and data access layer. This improves maintainability and allows individual modules to be tested independently.

I optimized the application using reusable search indexes, memoization and incremental rendering. I also implemented input validation, error boundaries and accessible user interactions.

For software quality, I used Vitest, React Testing Library and Playwright to perform unit, integration and end-to-end testing. Search relevance was evaluated using precision, recall, F1-score and Mean Reciprocal Rank.

Finally, I configured GitHub Actions for automated quality checks and deployed the application using Vercel.

Through this project, I gained practical experience in the complete software development lifecycle, including requirement analysis, system design, implementation, optimization, testing, deployment and documentation.

In the future, FileSure can be extended to support larger datasets, authenticated data access and server-side search infrastructure.

---

# Part O - Final interview preparation

## 10.49 Project-specific technical questions

### Q1. Explain FileSure in simple terms.

FileSure is an intelligent company search application that helps users find companies even when they enter incomplete names, spelling mistakes, historical names or company registration numbers.

### Q2. Why did you choose React?

React provides a component-based architecture and declarative state-driven rendering. It allowed me to create reusable search inputs, filters, company cards and error states.

### Q3. Why did you use TypeScript instead of JavaScript?

TypeScript provides static type checking, which helps detect incorrect data structures, invalid component props and incompatible function arguments before runtime.

### Q4. Why did you choose Vite?

Vite provides a fast development environment and optimized production builds. It integrates well with React, TypeScript and Vitest.

### Q5. Why did you use CSV instead of MySQL?

The original requirement involved 600 synthetic company records. A static CSV was sufficient for this scope and avoided unnecessary database infrastructure.

For larger or frequently updated datasets, I would consider a database-backed architecture.

### Q6. Why did you not develop a backend?

The current dataset is small and public, and all required operations can be performed efficiently inside the browser.

A backend would become necessary if the application required authentication, confidential data, frequent updates or large-scale search.

### Q7. What is hybrid search?

Hybrid search combines multiple matching strategies.

FileSure uses exact, prefix and partial matching for deterministic retrieval and Fuse.js fuzzy matching for approximate company name retrieval.

### Q8. What algorithm does Fuse.js use?

Fuse.js uses a modified Bitap algorithm for approximate string matching. It supports configurable thresholds, weighted fields and relevance scoring.

### Q9. Is FileSure an AI application?

FileSure is primarily an intelligent information retrieval application using deterministic search and approximate string matching.

It does not currently use a trained machine learning model, generative AI or an LLM.

### Q10. How do you handle companies with identical names?

I use company registration numbers as unique identifiers and display contextual information such as registration state, incorporation date and company status.

### Q11. What is the time complexity of your search?

The deterministic search examines indexed company records, so its cost grows approximately linearly with the number of records when field lengths are bounded.

Fuzzy matching adds algorithm-dependent processing, and sorting can require approximately $O(m\log m)$ comparisons for $m$ matching results.

The search index reduces repeated normalization work but does not guarantee constant-time search.

### Q12. What is memoization?

Memoization reuses previously computed values when their dependencies remain unchanged.

In FileSure, it helps avoid rebuilding search indexes and recalculating derived values unnecessarily.

### Q13. What is the difference between `useMemo` and `React.memo`?

`useMemo` memoizes a calculated value inside a component.

`React.memo` can skip a component re-render when its props remain equivalent.

Both should be applied where they provide measurable or meaningful benefits.

### Q14. How did you ensure security?

I implemented input validation, safe React text rendering, dependency review and production HTTP security headers.

I also recognize that a static client-side dataset is publicly accessible and should not contain confidential information.

### Q15. How did you test your application?

I used Vitest for unit tests, React Testing Library for integration tests, Playwright for browser tests and axe for automated accessibility checks.

I also evaluated search relevance and performed manual acceptance testing.

### Q16. What is CI/CD?

Continuous Integration automatically verifies code changes through testing and build checks.

Continuous Delivery or Deployment automates preparation and release of verified software changes.

### Q17. How does your GitHub Actions workflow work?

When a pull request is created or updated, the workflow installs locked dependencies, executes ESLint, runs tests and coverage, builds the application and performs browser testing.

Required status checks can prevent unsuccessful changes from being merged into main.

### Q18. What happens when deployment fails?

I inspect deployment logs, identify whether the failure is related to dependencies, compilation, configuration or assets, correct the underlying problem and redeploy.

If a production release introduces a regression, I can revert the offending commit or restore a previously verified deployment.

### Q19. How would you scale FileSure to one million companies?

I would avoid downloading the entire dataset into the browser.

Instead, I would introduce a backend API, database or dedicated search engine, server-side filtering, pagination, caching and appropriate search indexes.

The decision would be based on measured workloads and security requirements.

### Q20. What was the biggest engineering challenge?

A strong answer would be\:

The biggest challenge was balancing typo tolerance with search relevance. Permissive fuzzy matching can retrieve unrelated companies, while strict matching can miss the intended result. I addressed this through deterministic ranking priorities, normalization, configurable fuzzy matching and search relevance evaluation.

Use this answer only if it reflects your actual experience.

### Q21. What would you improve in the next version?

I would expand the independently labeled search evaluation dataset, improve ranking for difficult queries, evaluate backend search infrastructure for larger datasets and introduce company comparison if required.

### Q22. What makes FileSure different from a simple search bar?

FileSure combines structured data validation, historical-name search, typo tolerance, deterministic ranking, unique company identification, dynamic filtering, accessibility, automated testing and deployment engineering.

---

# Part P - Resume and portfolio preparation

## 10.50 Resume project description

**FileSure - Intelligent Company Search**

*React, TypeScript, Vite, Fuse.js, Papa Parse, Vitest, Playwright, GitHub Actions, Vercel*

**standard: **

- Developed a responsive company discovery application for 600 synthetic records, implementing hybrid search with exact, partial and fuzzy matching, historical-name retrieval, relevance ranking and dynamic filtering.
- Engineered a modular TypeScript architecture with input validation, memoized search indexing, accessibility, automated testing and GitHub Actions CI/CD for reliable Vercel deployment.

Once your measured results are available, you can strengthen these bullets with verified coverage, search latency or relevance metrics.

## 10.51 GitHub repository description

Intelligent company search using React, TypeScript and Fuse.js with hybrid ranking, advanced filtering, accessibility and automated CI/CD.

### Recommended GitHub topics

## 10.52 Technical assignment submission email

**email: Technical Assignment Submission - FileSure Company Search Application**

Dear Hiring Team,

I am writing to submit my completed FileSure company search application for your review.

The application supports current and historical company name searches, registration number searches, typo-tolerant fuzzy matching, relevance ranking, advanced filtering and responsive user interactions.

I have also implemented automated testing, accessibility checks, performance evaluation and a continuous integration pipeline.

Please find the project details below:

Live Application: [Vercel URL]

GitHub Repository: [GitHub URL]

Project documentation, installation instructions, architecture details and testing information are included in the repository.

Thank you for the opportunity to work on this assignment. I look forward to your feedback and the opportunity to discuss my implementation and engineering decisions.

Best regards,
Nithesh

Replace both links and verify they are accessible to the intended reviewer before sending.

---

# Part Q - Knowledge assessment

**Step 10 knowledge test**

/15 answered

[Check answers]

---

# Part R - Final project submission checklist

## 10.53 Release readiness assessment

Complete each item after verifying it in your actual project.

**FileSure release readiness**

/

## %

---

Based on your recorded checks.

[Copy release checklist]

## 10.54 Final delivery details

## FileSure project delivery record

GitHub repository URL

[Input placeholder: https://github\.com/\.\.\./FileSure] (Current value unavailable.)

Live application URL

[Input placeholder: https://\.\.\.vercel\.app] (Current value unavailable.)

Release version

[Input value unavailable]

[Copy final project details][Submit for final project evaluation]

---

# Part S - Complete FileSure development roadmap

## FileSure development journey

## What you have learned throughout this project

## Engineering decisions and verification limitations

For this final stage, I selected the following implementation defaults\:

| Decision | Selected approach |
|--------|--------|
| Hosting | Vercel static deployment |
| CI provider | GitHub Actions |
| Production branch | `main` |
| Release version | `1.0.0` |
| Node.js example baseline | 22.x |
| Deployment architecture | Client-side application |
| CI artifact retention | 7 days |
| Security policy | Same-origin resource restrictions |
| Release strategy | Verified pull requests and semantic versioning |

I have not accessed your current local repository, executed its latest source code, created the GitHub repository or deployed FileSure on your behalf. The configuration files are provided for you to implement and verify. GitHub and Vercel interface details, supported versions and plan-specific features may vary.

Your actual test results, performance measurements, coverage percentages, deployment URL and release status must be confirmed locally and on the hosting platforms.

---

# Final milestone - FileSure v1.0.0

```svg
<svg viewBox="0 0 100 100" width="88px" height="88px" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="92" height="92" rx="22" fill="#173e70" /><path d="M50 19 L74 29 V47 C74 63 63 75 50 82 C37 75 26 63 26 47 V29 Z" stroke="white" stroke-width="4" stroke-linejoin="round" fill="none" /><path d="M37 49 L46 58 L63 40" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" /></svg>
```

# FileSure

Intelligent Company Search

Version 1.0.0 · Release candidate

---

# 600

Companies

# 10

Engineering stages

# 1

Complete application

The most valuable aspect of this project is not simply that you built a company search website. You have worked through the complete software development lifecycle: understanding requirements, designing architecture, implementing search algorithms, developing an accessible interface, optimizing performance, testing functionality and preparing production deployment.

Once the final deployment and release checklist is complete, FileSure will be ready for your portfolio, technical assignment submission and interview demonstration.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)