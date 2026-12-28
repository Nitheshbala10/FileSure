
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
