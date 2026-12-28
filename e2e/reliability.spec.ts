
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
      page.locator(".results-section .company-list article").first()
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
     page.locator(".results-section .company-list article")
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
      page.locator(".results-section .company-list article").first()
    ).toBeVisible();

    const input =
      page.getByRole("searchbox");

    await input.fill("Chandika");

    await expect(
      page.locator(".results-section .company-list article").first()
    ).toBeVisible();

    await input.fill("xyz123random");

    await expect(
      page.locator(".results-section .company-list article")
    ).toHaveCount(0);

    expect(errors).toEqual([]);
  }
);

