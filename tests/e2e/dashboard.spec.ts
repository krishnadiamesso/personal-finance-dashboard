import { test, expect } from "@playwright/test";

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("displays the four stat cards", async ({ page }) => {
    await expect(page.getByText("Balance")).toBeVisible();
    await expect(page.getByText("Total Income")).toBeVisible();
    await expect(page.getByText("Total Expenses")).toBeVisible();
    await expect(page.getByText("Savings Rate")).toBeVisible();
  });

  test("displays monetary values with dollar signs", async ({ page }) => {
    const balanceCard = page.locator("section").first();
    await expect(balanceCard).toContainText("$");
  });

  test("displays the savings rate as a percentage", async ({ page }) => {
    await expect(page.getByText(/%$/)).toBeVisible();
  });

  test("shows the income vs expenses chart section", async ({ page }) => {
    await expect(page.getByText("Income vs Expenses")).toBeVisible();
  });
});
