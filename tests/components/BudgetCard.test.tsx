import { afterEach, describe, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BudgetCard from "../../src/components/BudgetCard.tsx";
import type { Budget } from "../../src/types/budget.ts";
import type { Transaction } from "../../src/types/transaction.ts";

afterEach(() => {
  cleanup();
});

const budget: Budget = {
  id: "budget-1",
  category: "food",
  limit: 50000,
  month: "2026-11",
};

const transactions: Transaction[] = [
  {
    id: "1",
    description: "Groceries",
    amount: 15000,
    type: "expense",
    category: "food",
    date: "2026-11-05",
  },
  {
    id: "2",
    description: "Restaurant",
    amount: 10000,
    type: "expense",
    category: "food",
    date: "2026-11-12",
  },
];

describe("BudgetCard", () => {
  it("renders the capitalized category name", () => {
    render(<BudgetCard budget={budget} transactions={[]} />);

    expect(screen.getByRole("heading", { name: "Food" })).toBeDefined();
  });

  it("displays the monthly limit", () => {
    render(<BudgetCard budget={budget} transactions={[]} />);

    expect(screen.getByText("Monthly limit: $500.00")).toBeDefined();
  });

  it("shows the percentage used", () => {
    render(<BudgetCard budget={budget} transactions={transactions} />);

    expect(screen.getByText("50.0% used")).toBeDefined();
  });

  it("displays the spent amount", () => {
    render(<BudgetCard budget={budget} transactions={transactions} />);

    expect(screen.getByText("Spent")).toBeDefined();
    const spentSection = screen.getByText("Spent").closest("div")!;
    expect(spentSection.textContent).toContain("$250.00");
  });

  it("displays the remaining amount", () => {
    render(<BudgetCard budget={budget} transactions={transactions} />);

    expect(screen.getByText("Remaining")).toBeDefined();
  });

  it("shows 'Over budget' when spending exceeds the limit", () => {
    const overBudgetTransactions: Transaction[] = [
      {
        id: "1",
        description: "Big grocery haul",
        amount: 60000,
        type: "expense",
        category: "food",
        date: "2026-11-15",
      },
    ];

    render(<BudgetCard budget={budget} transactions={overBudgetTransactions} />);

    expect(screen.getByText("Over budget")).toBeDefined();
  });

  it("renders a progress bar with correct aria attributes", () => {
    render(<BudgetCard budget={budget} transactions={transactions} />);

    const progressBar = screen.getByRole("progressbar");
    expect(progressBar.getAttribute("aria-valuenow")).toBe("50");
    expect(progressBar.getAttribute("aria-valuemin")).toBe("0");
    expect(progressBar.getAttribute("aria-valuemax")).toBe("100");
  });

  it("calls onEditBudget when Edit Budget is clicked", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    render(<BudgetCard budget={budget} transactions={[]} onEditBudget={onEdit} />);

    await user.click(screen.getByRole("button", { name: "Edit Budget" }));

    expect(onEdit).toHaveBeenCalledExactlyOnceWith(budget);
  });

  it("calls onDeleteBudget when Delete is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(<BudgetCard budget={budget} transactions={[]} onDeleteBudget={onDelete} />);

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(onDelete).toHaveBeenCalledExactlyOnceWith(budget);
  });

  it("disables action buttons when handlers are not provided", () => {
    render(<BudgetCard budget={budget} transactions={[]} />);

    expect(screen.getByRole("button", { name: "Edit Budget" })).toHaveProperty("disabled", true);
    expect(screen.getByRole("button", { name: "Delete" })).toHaveProperty("disabled", true);
  });
});
