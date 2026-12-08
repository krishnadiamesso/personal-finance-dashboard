import { test, expect } from "@playwright/test";

test.describe("Analytics", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Analytics" }).click();
    await expect(page.getByRole("heading", { name: "Analytics" })).toBeVisible();
  });

  test("displays the transaction count", async ({ page }) => {
    await expect(page.getByText(/Analyzing \d+ transactions/)).toBeVisible();
  });

  test("displays summary cards", async ({ page }) => {
    await expect(page.getByText("Total Income")).toBeVisible();
    await expect(page.getByText("Total Expenses")).toBeVisible();
    await expect(page.getByText("Net Savings")).toBeVisible();
    await expect(page.getByText("Savings Rate")).toBeVisible();
  });

  test("displays chart sections", async ({ page }) => {
    await expect(page.getByText("Income vs. Expenses")).toBeVisible();
    await expect(page.getByText("Spending by Category")).toBeVisible();
  });

  test("filters by date range", async ({ page }) => {
    await page.getByLabel("Start date").fill("2026-11-01");
    await page.getByLabel("End date").fill("2026-11-30");

    await expect(page.getByText(/Analyzing \d+ transactions/)).toBeVisible();
  });

  test("shows error for invalid date range", async ({ page }) => {
    await page.getByLabel("Start date").fill("2026-12-01");
    await page.getByLabel("End date").fill("2026-11-01");

    await expect(page.getByText("Start date must not be later than end date.")).toBeVisible();
  });

  test("clears date filters", async ({ page }) => {
    await page.getByLabel("Start date").fill("2026-11-01");
    await page.getByLabel("End date").fill("2026-11-30");

    await page.getByRole("button", { name: "Clear dates" }).click();

    await expect(page.getByLabel("Start date")).toHaveValue("");
    await expect(page.getByLabel("End date")).toHaveValue("");
  });
});
