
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
