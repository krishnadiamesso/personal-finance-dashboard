import { afterEach, describe, it, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import IncomeExpenseChart from "../../src/components/IncomeExpenseChart.tsx";
import type { Transaction } from "../../src/types/transaction.ts";

afterEach(() => {
  cleanup();
});

const transactions: Transaction[] = [
  {
    id: "1",
    description: "Salary",
    amount: 500000,
    type: "income",
    category: "salary",
    date: "2026-11-01",
  },
  {
    id: "2",
    description: "Rent",
    amount: 150000,
    type: "expense",
    category: "housing",
    date: "2026-11-02",
  },
];

describe("IncomeExpenseChart", () => {
  it("renders the chart heading", () => {
    render(<IncomeExpenseChart transactions={transactions} />);

    expect(screen.getByRole("heading", { name: "Income vs Expenses" })).toBeDefined();
  });

  it("renders without crashing with empty transactions", () => {
    render(<IncomeExpenseChart transactions={[]} />);

    expect(screen.getByRole("heading", { name: "Income vs Expenses" })).toBeDefined();
  });
});
