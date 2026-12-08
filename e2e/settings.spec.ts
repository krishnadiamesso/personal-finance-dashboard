import { test, expect } from "@playwright/test";

test.describe("Settings", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Settings" }).click();
    await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  });

  test("displays all settings sections", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Appearance" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Currency" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Data Management" })).toBeVisible();
  });

  test("switches theme to dark mode", async ({ page }) => {
    await page.getByLabel("Theme").selectOption("dark");

    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("switches theme back to light mode", async ({ page }) => {
    await page.getByLabel("Theme").selectOption("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.getByLabel("Theme").selectOption("light");
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("changes currency", async ({ page }) => {
    await page.getByLabel("Display currency").selectOption("USD");
    await expect(page.getByLabel("Display currency")).toHaveValue("USD");

    await page.getByLabel("Display currency").selectOption("EUR");
    await expect(page.getByLabel("Display currency")).toHaveValue("EUR");
  });

  test("persists theme across page reload", async ({ page }) => {
    await page.getByLabel("Theme").selectOption("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.reload();
    await page.getByRole("button", { name: "Settings" }).click();

    await expect(page.getByLabel("Theme")).toHaveValue("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("persists currency across page reload", async ({ page }) => {
    await page.getByLabel("Display currency").selectOption("EUR");

    await page.reload();
    await page.getByRole("button", { name: "Settings" }).click();

    await expect(page.getByLabel("Display currency")).toHaveValue("EUR");
  });

  test("clears all data after confirmation", async ({ page }) => {
    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Clear all data" }).click();

    await page.getByRole("button", { name: "Transactions" }).click();
    await expect(page.getByRole("table")).toBeVisible();
    const rows = page.locator("tbody tr");
    await expect(rows).toHaveCount(0);
  });

  test("does not clear data when dialog is dismissed", async ({ page }) => {
    page.on("dialog", (dialog) => dialog.dismiss());
    await page.getByRole("button", { name: "Clear all data" }).click();

    await page.getByRole("button", { name: "Transactions" }).click();
    await expect(page.getByText("Monthly Salary")).toBeVisible();
  });
});
