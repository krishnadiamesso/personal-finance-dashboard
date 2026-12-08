import { test, expect } from "@playwright/test";

test.describe("Budgets", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Budgets" }).click();
    await expect(page.getByRole("heading", { name: "Budgets" })).toBeVisible();
  });

  test("displays the budget form", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Create Budget" })).toBeVisible();
    await expect(page.getByLabel("Category")).toBeVisible();
    await expect(page.getByLabel(/Monthly Limit/)).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Month", exact: true })).toBeVisible();
  });

  test("displays budget cards for the selected month", async ({ page }) => {
    await page.getByLabel("Select month").fill("2026-11");
    await expect(page.getByRole("heading", { name: "Food" })).toBeVisible();
  });

  test("shows no budgets message for a month with none", async ({ page }) => {
    await page.getByLabel("Select month").fill("2020-01");
    await expect(page.getByText("No budgets found for this month.")).toBeVisible();
  });

  test("creates a new budget", async ({ page }) => {
    await page.getByLabel("Category").selectOption("health");
    await page.getByLabel(/Monthly Limit/).fill("200");
    await page.getByRole("textbox", { name: "Month", exact: true }).fill("2026-12");
    await page.getByRole("button", { name: "Create Budget" }).click();

    await expect(page.getByRole("heading", { name: "Health" })).toBeVisible();
  });

  test("shows validation errors for empty budget form", async ({ page }) => {
    await page.getByRole("button", { name: "Create Budget" }).click();

    await expect(page.getByText("Enter a positive amount")).toBeVisible();
    await expect(page.getByText("Enter a valid month")).toBeVisible();
  });

  test("prevents duplicate budget for same category and month", async ({ page }) => {
    await page.getByLabel("Category").selectOption("food");
    await page.getByLabel(/Monthly Limit/).fill("300");
    await page.getByRole("textbox", { name: "Month", exact: true }).fill("2026-11");
    await page.getByRole("button", { name: "Create Budget" }).click();

    await expect(page.getByText("A budget already exists")).toBeVisible();
  });

  test("deletes a budget", async ({ page }) => {
    await page.getByLabel("Select month").fill("2026-11");

    page.on("dialog", (dialog) => dialog.accept());
    const deleteButtons = page.getByRole("button", { name: "Delete" });
    const count = await deleteButtons.count();
    expect(count).toBeGreaterThan(0);

    await deleteButtons.first().click();

    const newCount = await page.getByRole("button", { name: "Delete" }).count();
    expect(newCount).toBe(count - 1);
  });
});
