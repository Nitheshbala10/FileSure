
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
