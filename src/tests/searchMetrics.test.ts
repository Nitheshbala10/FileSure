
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
