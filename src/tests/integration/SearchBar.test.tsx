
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
