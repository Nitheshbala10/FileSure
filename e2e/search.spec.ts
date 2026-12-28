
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
    page.locator(".results-section .company-list article").first()
  ).toBeVisible();
});

test("loads the company directory", async ({ page }) => {
  await expect(
    page.getByRole("heading", {
      name: "Find the right company.",
    }).first()
  ).toBeVisible();

  await expect(
    page.locator(".results-section .company-list article").first()
  ).toBeVisible();
});

test("searches by exact company number", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "U63241UP2023PTC100000"
  );

  await expect(
    page.locator(".results-section .company-list article")
  ).toHaveCount(1);

  await expect(
    page.locator(".results-section .company-list article").first()
  ).toContainText(
    "U63241UP2023PTC100000"
  );
});

test("searches by current company name", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandika Textiles Private Limited"
  );

  await expect(
    page.locator(".results-section .company-list article").first()
  ).toContainText("Chandika Textiles");
});

test("supports abbreviation normalization", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandika Textiles Pvt Ltd"
  );

  await expect(
    page.locator(".results-section .company-list article").first()
  ).toContainText("Chandika Textiles");
});

test("supports fuzzy search", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Chandka"
  );

  await expect(
    page.locator(".results-section .company-list article").filter({
      hasText: /Chandika/,
    }).first()
  ).toBeVisible();
});

test("searches previous company names", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "Everline Foods Pvt Ltd"
  );

  await expect(
    page.locator(".results-section .company-list article").filter({
      hasText: "U91543WB1991PTC100411",
    }).first()
  ).toBeVisible();
});

test("handles a search with no results", async ({ page }) => {
  await page.getByRole("searchbox").fill(
    "xyz123random"
  );

  await expect(
    page.locator(".results-section .company-list article")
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
    page.locator(".results-section .company-list article")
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
    page.locator(".results-section .company-list article").first()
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
    page.locator(".results-section .company-list article")
  ).toHaveCount(1);
});

test("filters companies by status", async ({ page }) => {
  const statusFilter = page.getByRole(
    "combobox",
    { name: /status/i }
  );

  await statusFilter.selectOption("Active");

  const cards = page.locator(".results-section .company-list article");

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
  const cards = page.locator(".results-section .company-list article");

  const initialCount = await cards.count();

  await page.getByRole("button", {
    name: /load more/i,
  }).click();

  await expect.poll(
    () => cards.count()
  ).toBeGreaterThan(initialCount);
});

