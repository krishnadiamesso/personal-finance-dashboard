import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads the dashboard by default", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Overview of your finances")).toBeVisible();
  });

  test("navigates between all pages via sidebar", async ({ page }) => {
    const pages = [
      { name: "Transactions", subtitle: "Manage your income and expenses" },
      { name: "Budgets", subtitle: "Track your monthly spending limits" },
      { name: "Analytics", subtitle: "Understand your spending patterns" },
      { name: "Settings", subtitle: "Customize your preferences" },
      { name: "Dashboard", subtitle: "Overview of your finances" },
    ];

    for (const p of pages) {
      await page.getByRole("button", { name: p.name }).click();
      await expect(page.getByRole("heading", { name: p.name, level: 1 })).toBeVisible();
      await expect(page.getByText(p.subtitle)).toBeVisible();
    }
  });

  test("highlights the active navigation item", async ({ page }) => {
    const dashboardButton = page.getByRole("button", { name: "Dashboard" });
    await expect(dashboardButton).toHaveAttribute("aria-current", "page");

    await page.getByRole("button", { name: "Transactions" }).click();
    await expect(dashboardButton).not.toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("button", { name: "Transactions" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("displays the FinTrack brand name", async ({ page }) => {
    await expect(page.getByText("FinTrack")).toBeVisible();
  });
});
