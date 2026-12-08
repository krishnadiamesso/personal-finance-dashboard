import { test, expect } from "@playwright/test";

test.describe("Transactions", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Transactions" }).click();
    await expect(page.getByRole("heading", { name: "Transactions" })).toBeVisible();
  });

  test("displays the transaction form", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Add Transaction" })).toBeVisible();
    await expect(page.getByLabel("Description")).toBeVisible();
    await expect(page.getByLabel("Amount")).toBeVisible();
    await expect(page.getByLabel("Type", { exact: true })).toBeVisible();
    await expect(page.getByLabel("Category", { exact: true })).toBeVisible();
    await expect(page.getByLabel("Date")).toBeVisible();
  });

  test("displays the transaction table with mock data", async ({ page }) => {
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByText("Monthly Salary")).toBeVisible();
    await expect(page.getByText("Apartment Rent")).toBeVisible();
    await expect(page.getByText("Groceries")).toBeVisible();
  });

  test("adds a new transaction", async ({ page }) => {
    await page.getByLabel("Description").fill("Test Coffee Purchase");
    await page.getByLabel("Amount").fill("4.50");
    await page.getByLabel("Type", { exact: true }).selectOption("expense");
    await page.getByLabel("Category", { exact: true }).selectOption("food");
    await page.getByLabel("Date").fill("2026-12-01");
    await page.getByRole("button", { name: "Add Transaction" }).click();

    await expect(page.getByText("Test Coffee Purchase")).toBeVisible();
  });

  test("shows validation errors for empty form submission", async ({ page }) => {
    await page.getByRole("button", { name: "Add Transaction" }).click();

    await expect(page.getByText("Description is required")).toBeVisible();
    await expect(page.getByText("Invalid date")).toBeVisible();
  });

  test("searches transactions by description", async ({ page }) => {
    const searchInput = page.getByPlaceholder("Search transactions...");
    await searchInput.fill("Salary");

    await expect(page.getByText("Monthly Salary")).toBeVisible();
    await expect(page.getByText("Apartment Rent")).not.toBeVisible();
  });

  test("filters transactions by type", async ({ page }) => {
    await page.getByLabel("Filter by transaction type").selectOption("income");

    await expect(page.getByText("Monthly Salary")).toBeVisible();
    await expect(page.getByText("Apartment Rent")).not.toBeVisible();
  });

  test("filters transactions by category", async ({ page }) => {
    await page.getByLabel("Filter by category").selectOption("housing");

    await expect(page.getByText("Apartment Rent")).toBeVisible();
    await expect(page.getByText("Groceries")).not.toBeVisible();
  });

  test("sorts transactions by amount high to low", async ({ page }) => {
    await page.getByLabel("Sort transactions").selectOption("amount-high");

    const rows = page.locator("tbody tr");
    const firstRowText = await rows.first().textContent();
    expect(firstRowText).toContain("Monthly Salary");
  });

  test("edits a transaction", async ({ page }) => {
    const editButtons = page.getByRole("button", { name: "Edit" });
    await editButtons.first().click();

    await expect(page.getByRole("heading", { name: "Edit Transaction" })).toBeVisible();
    await expect(page.getByText("Editing:")).toBeVisible();

    await page.getByLabel("Description").fill("Updated Transaction");
    await page.getByRole("button", { name: "Edit Transaction" }).click();

    await expect(page.getByText("Updated Transaction")).toBeVisible();
  });

  test("cancels editing a transaction", async ({ page }) => {
    await page.getByRole("button", { name: "Edit" }).first().click();
    await expect(page.getByText("Editing:")).toBeVisible();

    await page.getByRole("button", { name: "Cancel editing" }).click();
    await expect(page.getByText("Editing:")).not.toBeVisible();
    await expect(page.getByRole("heading", { name: "Add Transaction" })).toBeVisible();
  });

  test("deletes a transaction", async ({ page }) => {
    const description = await page.locator("tbody tr").first().locator("td").first().textContent();

    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Delete" }).first().click();

    await expect(page.getByText(description!).first()).not.toBeVisible();
  });

  test("changes categories when switching transaction type", async ({ page }) => {
    await page.getByLabel("Type", { exact: true }).selectOption("income");
    const incomeOptions = await page
      .getByLabel("Category", { exact: true })
      .locator("option")
      .allTextContents();
    expect(incomeOptions).toContain("Salary");
    expect(incomeOptions).not.toContain("Food");

    await page.getByLabel("Type", { exact: true }).selectOption("expense");
    const expenseOptions = await page
      .getByLabel("Category", { exact: true })
      .locator("option")
      .allTextContents();
    expect(expenseOptions).toContain("Food");
    expect(expenseOptions).not.toContain("Salary");
  });
});
