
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
      screen.queryAllByTestId("company-card")
    ).toHaveLength(0);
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

    await waitFor(() => {
      const cards = screen.queryAllByTestId("company-card");

      expect(cards).toHaveLength(4);

      for (const card of cards) {
        expect(
          within(card).getByText(/^active$/i)
        ).toBeInTheDocument();
      }
    });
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
async function waitFor(callback: () => void): Promise<void> {
  const timeout = 1000;
  const interval = 50;
  const deadline = Date.now() + timeout;
  let lastError: unknown;

  do {
    try {
      callback();
      return;
    } catch (error) {
      lastError = error;
    }

    if (Date.now() >= deadline) {
      throw lastError;
    }

    await new Promise((resolve) => setTimeout(resolve, interval));
  } while (Date.now() < deadline);
}

