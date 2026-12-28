// @vitest-environment jsdom


import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  cleanup,
  render,
  screen,
} from "@testing-library/react";

import ErrorBoundary from "../components/ErrorBoundary";

function HealthyComponent() {
  return (
    <div>
      FileSure is working correctly
    </div>
  );
}

function BrokenComponent(): never {
  throw new Error(
    "Intentional rendering failure"
  );
}

describe("FileSure Error Boundary", () => {
  beforeEach(() => {
    vi.spyOn(
      console,
      "error"
    ).mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders healthy child components", () => {
    render(
      <ErrorBoundary>
        <HealthyComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByText(
        "FileSure is working correctly"
      )
    ).toBeInTheDocument();
  });

  it("does not show fallback for healthy children", () => {
    render(
      <ErrorBoundary>
        <HealthyComponent />
      </ErrorBoundary>
    );

    expect(
      screen.queryByRole("heading", {
        name: "Something went wrong",
      })
    ).not.toBeInTheDocument();
  });

  it("catches rendering errors", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("heading", {
        name: "Something went wrong",
      })
    ).toBeInTheDocument();
  });

  it("displays an accessible error message", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("alert")
    ).toHaveTextContent(
      /FileSure encountered an unexpected problem/i
    );
  });

  it("displays the reload application button", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    const reloadButton = screen.getByRole(
      "button",
      {
        name: "Reload application",
      }
    );

    expect(reloadButton).toBeInTheDocument();

    expect(reloadButton).toBeEnabled();
  });

  it("provides a main landmark in the fallback", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("main")
    ).toBeInTheDocument();
  });

  it("provides an accessible fallback region", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("region", {
        name: "Something went wrong",
      })
    ).toBeInTheDocument();
  });

  it("removes the failed child content", () => {
    render(
      <ErrorBoundary>
        <HealthyComponent />
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.queryByText(
        "FileSure is working correctly"
      )
    ).not.toBeInTheDocument();
  });

  it("derives the correct error state", () => {
    expect(
      ErrorBoundary.getDerivedStateFromError()
    ).toEqual({
      hasError: true,
    });
  });

  it("logs rendering errors in development", () => {
    const consoleError = vi.mocked(console.error);

    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    if (import.meta.env.DEV) {
      expect(consoleError).toHaveBeenCalledWith(
        "FileSure rendering error:",
        expect.any(Error),
        expect.any(String)
      );
    }

    expect(
      screen.getByRole("alert")
    ).toBeInTheDocument();
  });

  it("renders healthy content after a fresh mount", () => {
    const { unmount } = render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole("alert")
    ).toBeInTheDocument();

    unmount();

    render(
      <ErrorBoundary>
        <HealthyComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByText(
        "FileSure is working correctly"
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("alert")
    ).not.toBeInTheDocument();
  });
});

