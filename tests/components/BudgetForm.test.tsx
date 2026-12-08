import { afterEach, describe, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BudgetForm from "../../src/components/BudgetForm.tsx";
import type { Budget } from "../../src/types/budget.ts";

afterEach(() => {
  cleanup();
});

describe("BudgetForm", () => {
  it("renders all required fields", () => {
    render(
      <BudgetForm
        onAddBudget={vi.fn()}
        onUpdateBudget={vi.fn()}
        existingBudgets={[]}
      />,
    );

    expect(screen.getByLabelText("Category")).toBeDefined();
    expect(screen.getByLabelText("Monthly Limit (CAD)")).toBeDefined();
    expect(screen.getByLabelText("Month")).toBeDefined();
    expect(screen.getByRole("button", { name: "Create Budget" })).toBeDefined();
  });

  it("shows 'Edit Budget' heading and button when editing", () => {
    const budget: Budget = {
      id: "b1",
      category: "food",
      limit: 50000,
      month: "2026-11",
    };

    render(
      <BudgetForm
        budget={budget}
        onAddBudget={vi.fn()}
        onUpdateBudget={vi.fn()}
        existingBudgets={[]}
      />,
    );

    expect(screen.getByRole("heading", { name: "Edit Budget" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Edit Budget" })).toBeDefined();
  });

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();

    render(
      <BudgetForm
        onAddBudget={vi.fn()}
        onUpdateBudget={vi.fn()}
        existingBudgets={[]}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Create Budget" }));

    expect(screen.getByText("Enter a positive amount with up to two decimal places.")).toBeDefined();
    expect(screen.getByText("Enter a valid month in YYYY-MM format.")).toBeDefined();
  });

  it("submits a valid new budget", async () => {
    const user = userEvent.setup();
    const onAddBudget = vi.fn();

    render(
      <BudgetForm
        onAddBudget={onAddBudget}
        onUpdateBudget={vi.fn()}
        existingBudgets={[]}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Category"), "housing");
    await user.type(screen.getByLabelText("Monthly Limit (CAD)"), "1500");
    await user.type(screen.getByLabelText("Month"), "2026-12");

    await user.click(screen.getByRole("button", { name: "Create Budget" }));

    expect(onAddBudget).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        category: "housing",
        limit: 150000,
        month: "2026-12",
      }),
    );
  });

  it("prevents duplicate budget for same category and month", async () => {
    const user = userEvent.setup();
    const existing: Budget[] = [
      { id: "b1", category: "food", limit: 50000, month: "2026-11" },
    ];

    render(
      <BudgetForm
        onAddBudget={vi.fn()}
        onUpdateBudget={vi.fn()}
        existingBudgets={existing}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Category"), "food");
    await user.type(screen.getByLabelText("Monthly Limit (CAD)"), "300");
    await user.type(screen.getByLabelText("Month"), "2026-11");

    await user.click(screen.getByRole("button", { name: "Create Budget" }));

    expect(screen.getByText("A budget already exists for this category and month.")).toBeDefined();
  });

  it("populates and updates an existing budget", async () => {
    const user = userEvent.setup();
    const onUpdateBudget = vi.fn();
    const onAddBudget = vi.fn();

    const budget: Budget = {
      id: "b1",
      category: "food",
      limit: 50000,
      month: "2026-11",
    };

    render(
      <BudgetForm
        budget={budget}
        onAddBudget={onAddBudget}
        onUpdateBudget={onUpdateBudget}
        existingBudgets={[budget]}
      />,
    );

    expect(screen.getByLabelText("Category")).toHaveProperty("value", "food");
    expect(screen.getByLabelText("Monthly Limit (CAD)")).toHaveProperty("value", "500.00");
    expect(screen.getByLabelText("Month")).toHaveProperty("value", "2026-11");

    await user.clear(screen.getByLabelText("Monthly Limit (CAD)"));
    await user.type(screen.getByLabelText("Monthly Limit (CAD)"), "600");

    await user.click(screen.getByRole("button", { name: "Edit Budget" }));

    expect(onUpdateBudget).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        id: "b1",
        category: "food",
        limit: 60000,
        month: "2026-11",
      }),
    );

    expect(onAddBudget).not.toHaveBeenCalled();
  });

  it("resets form fields after successful creation", async () => {
    const user = userEvent.setup();

    render(
      <BudgetForm
        onAddBudget={vi.fn()}
        onUpdateBudget={vi.fn()}
        existingBudgets={[]}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Category"), "housing");
    await user.type(screen.getByLabelText("Monthly Limit (CAD)"), "1500");
    await user.type(screen.getByLabelText("Month"), "2026-12");

    await user.click(screen.getByRole("button", { name: "Create Budget" }));

    expect(screen.getByLabelText("Category")).toHaveProperty("value", "food");
    expect(screen.getByLabelText("Monthly Limit (CAD)")).toHaveProperty("value", "");
    expect(screen.getByLabelText("Month")).toHaveProperty("value", "");
  });
});
