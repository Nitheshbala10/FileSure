// @vitest-environment jsdom
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { loadCompanies } from "../services/companyService";

const HEADER =
  "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";

const VALID_ROW =
  "U12345TN2020PTC000001,Chandika Textiles Private Limited,,Tamil Nadu,2020-01-15,Active,500000";

const VALID_CSV = `${HEADER}\n${VALID_ROW}`;

const MAX_DATASET_BYTES = 10 * 1024 * 1024;

const fetchMock = vi.fn();

function mockCsv(
  csv: string,
  options: {
    ok?: boolean;
    contentLength?: string | null;
    blobSize?: number;
  } = {}
) {
  fetchMock.mockResolvedValue({
    ok: options.ok ?? true,

    headers: {
      get: vi.fn().mockReturnValue(
        options.contentLength ?? null
      ),
    },

    blob: vi.fn().mockResolvedValue({
      size:
        options.blobSize ??
        new TextEncoder().encode(csv).length,

      text: vi.fn().mockResolvedValue(csv),
    }),
  });
}

describe("Company dataset service", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("loads a valid company dataset", async () => {
    mockCsv(VALID_CSV);

    const companies = await loadCompanies();

    expect(companies).toHaveLength(1);

    expect(companies[0]).toEqual({
      company_number: "U12345TN2020PTC000001",
      name: "Chandika Textiles Private Limited",
      old_name: null,
      state: "Tamil Nadu",
      incorporated: "2020-01-15",
      status: "Active",
      paid_up_capital_inr: 500000,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("requests the correct CSV file", async () => {
    mockCsv(VALID_CSV);

    await loadCompanies();

    expect(fetchMock).toHaveBeenCalledWith(
      `${import.meta.env.BASE_URL}data/companies.csv`,
      expect.objectContaining({
        signal: expect.any(AbortSignal),
      })
    );
  });

  it("loads multiple company records", async () => {
    const secondRow =
      "U12345KA2021PTC000002,Bluepeak Technologies,,Karnataka,2021-02-10,Active,100000";

    mockCsv(`${VALID_CSV}\n${secondRow}`);

    const companies = await loadCompanies();

    expect(companies).toHaveLength(2);
  });

  it("trims whitespace from CSV headers", async () => {
    const spacedHeader = HEADER
      .split(",")
      .map((column) => ` ${column} `)
      .join(",");

    mockCsv(`${spacedHeader}\n${VALID_ROW}`);

    const companies = await loadCompanies();

    expect(companies).toHaveLength(1);
  });

  it("ignores empty CSV lines", async () => {
    mockCsv(`${VALID_CSV}\n\n   \n`);

    const companies = await loadCompanies();

    expect(companies).toHaveLength(1);
  });

  it("rejects an unsuccessful HTTP response", async () => {
    mockCsv("", { ok: false });

    await expect(loadCompanies()).rejects.toThrow(
      "Unable to load the company dataset"
    );
  });

  it("propagates network errors", async () => {
    fetchMock.mockRejectedValue(
      new Error("Network failure")
    );

    await expect(loadCompanies()).rejects.toThrow(
      "Network failure"
    );
  });

  it("handles an aborted request", async () => {
    fetchMock.mockRejectedValue(
      new DOMException(
        "Request aborted",
        "AbortError"
      )
    );

    await expect(loadCompanies()).rejects.toThrow(
      "The company dataset request timed out"
    );
  });

  it("aborts requests after the timeout", async () => {
    vi.useFakeTimers();

    fetchMock.mockImplementation(
      (
        _url: string,
        options: { signal: AbortSignal }
      ) =>
        new Promise((_resolve, reject) => {
          options.signal.addEventListener(
            "abort",
            () => {
              reject(
                new DOMException(
                  "Request aborted",
                  "AbortError"
                )
              );
            },
            { once: true }
          );
        })
    );

    const request = loadCompanies();

    await Promise.all([
      expect(request).rejects.toThrow(
        "The company dataset request timed out"
      ),
      vi.advanceTimersByTimeAsync(15_000),
    ]);
  });

  it("rejects oversized content-length headers", async () => {
    mockCsv(VALID_CSV, {
      contentLength: String(MAX_DATASET_BYTES + 1),
    });

    await expect(loadCompanies()).rejects.toThrow(
      "Company dataset is too large"
    );
  });

  it("rejects oversized downloaded files", async () => {
    mockCsv(VALID_CSV, {
      blobSize: MAX_DATASET_BYTES + 1,
    });

    await expect(loadCompanies()).rejects.toThrow(
      "Company dataset is too large"
    );
  });

  it("accepts a valid content-length header", async () => {
    mockCsv(VALID_CSV, {
      contentLength: "500",
    });

    await expect(loadCompanies()).resolves.toHaveLength(1);
  });

  it("rejects malformed CSV records", async () => {
    mockCsv(`${HEADER}\n123,Incomplete Company`);

    await expect(loadCompanies()).rejects.toThrow(
      "CSV parsing failed"
    );
  });

  it("rejects missing required CSV columns", async () => {
    mockCsv(
      "company_number,name,state\n123,Test Company,Tamil Nadu"
    );

    await expect(loadCompanies()).rejects.toThrow(
      "Missing CSV columns"
    );
  });

  it("rejects duplicate company numbers", async () => {
    mockCsv(`${VALID_CSV}\n${VALID_ROW}`);

    await expect(loadCompanies()).rejects.toThrow(
      "CSV record 2: Duplicate company number"
    );
  });

  it("rejects invalid company status", async () => {
    mockCsv(
      VALID_CSV.replace(",Active,", ",Unknown,")
    );

    await expect(loadCompanies()).rejects.toThrow(
      "CSV record 1: Invalid company status"
    );
  });

  it("rejects invalid incorporation dates", async () => {
    mockCsv(
      VALID_CSV.replace(
        "2020-01-15",
        "2020-02-30"
      )
    );

    await expect(loadCompanies()).rejects.toThrow(
      "CSV record 1: Invalid incorporation date"
    );
  });

  it("rejects invalid paid-up capital", async () => {
    mockCsv(
      VALID_CSV.replace(",500000", ",-500")
    );

    await expect(loadCompanies()).rejects.toThrow(
      "CSV record 1: Invalid paid-up capital"
    );
  });

  it("rejects missing company information", async () => {
    mockCsv(
      VALID_CSV.replace(
        "Chandika Textiles Private Limited",
        ""
      )
    );

    await expect(loadCompanies()).rejects.toThrow(
      "CSV record 1: Missing required company information"
    );
  });

  it("rejects a dataset containing no records", async () => {
    mockCsv(`${HEADER}\n`);

    await expect(loadCompanies()).rejects.toThrow(
      "The company dataset is empty"
    );
  });

  it("rejects more than 100000 company records", async () => {
    const rows = Array(100_001)
      .fill("X,A,,TN,2020-01-01,Active,0")
      .join("\n");

    mockCsv(`${HEADER}\n${rows}`);

    await expect(loadCompanies()).rejects.toThrow(
      "Company dataset exceeds the maximum allowed limit"
    );
  });

  it("clears the request timeout after success", async () => {
    vi.useFakeTimers();

    mockCsv(VALID_CSV);

    await loadCompanies();

    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears the request timeout after failure", async () => {
    vi.useFakeTimers();

    fetchMock.mockRejectedValue(
      new Error("Network failure")
    );

    await expect(loadCompanies()).rejects.toThrow(
      "Network failure"
    );

    expect(vi.getTimerCount()).toBe(0);
  });
});

