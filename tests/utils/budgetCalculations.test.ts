import { describe, expect, it } from "vitest";
import {
  calculateBudgetSpent,
  calculateBudgetRemaining,
  calculateBudgetPercentage,
} from "../../src/utils/budgetCalculations.ts";
import type { Budget } from "../../src/types/budget.ts";
import type { Transaction } from "../../src/types/transaction.ts";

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
  {
    id: "3",
    description: "Rent",
    amount: 150000,
    type: "expense",
    category: "housing",
    date: "2026-11-01",
  },
  {
    id: "4",
    description: "October Groceries",
    amount: 8000,
    type: "expense",
    category: "food",
    date: "2026-10-20",
  },
];

describe("calculateBudgetSpent", () => {
  it("returns zero when there are no transactions", () => {
    expect(calculateBudgetSpent(budget, [])).toBe(0);
  });

  it("sums expenses matching the category and month", () => {
    expect(calculateBudgetSpent(budget, transactions)).toBe(25000);
  });

  it("ignores transactions from other categories", () => {
    const housingTransactions = transactions.filter(
      (transaction) => transaction.category === "housing",
    );

    expect(calculateBudgetSpent(budget, housingTransactions)).toBe(0);
  });

  it("ignores transactions from other months", () => {
    const octoberTransactions = transactions.filter((transaction) =>
      transaction.date.startsWith("2026-10"),
    );

    expect(calculateBudgetSpent(budget, octoberTransactions)).toBe(0);
  });
});

describe("calculateBudgetRemaining", () => {
  it("returns the full budget when nothing has been spent", () => {
    expect(calculateBudgetRemaining(budget, [])).toBe(50000);
  });

  it("subtracts spending from the budget limit", () => {
    expect(calculateBudgetRemaining(budget, transactions)).toBe(25000);
  });

  it("returns a negative amount when spending exceeds the budget", () => {
    const overspending: Transaction[] = [
      {
        id: "5",
        description: "Large Grocery Purchase",
        amount: 65000,
        type: "expense",
        category: "food",
        date: "2026-11-15",
      },
    ];

    expect(calculateBudgetRemaining(budget, overspending)).toBe(-15000);
  });
});

describe("calculateBudgetPercentage", () => {
  it("returns zero when nothing has been spent", () => {
    expect(calculateBudgetPercentage(budget, [])).toBe(0);
  });

  it("calculates the percentage of budget used", () => {
    expect(calculateBudgetPercentage(budget, transactions)).toBe(50);
  });

  it("returns 100 when the entire budget is used", () => {
    const fullSpending: Transaction[] = [
      {
        id: "6",
        description: "Groceries",
        amount: 50000,
        type: "expense",
        category: "food",
        date: "2026-11-20",
      },
    ];

    expect(calculateBudgetPercentage(budget, fullSpending)).toBe(100);
  });

  it("returns a percentage above 100 when over budget", () => {
    const overspending: Transaction[] = [
      {
        id: "7",
        description: "Groceries",
        amount: 60000,
        type: "expense",
        category: "food",
        date: "2026-11-20",
      },
    ];

    expect(calculateBudgetPercentage(budget, overspending)).toBe(120);
  });

  it("returns zero when the budget limit is zero", () => {
    const zeroBudget: Budget = {
      id: "budget-zero",
      category: "food",
      limit: 0,
      month: "2026-11",
    };

    expect(calculateBudgetPercentage(zeroBudget, transactions)).toBe(0);
  });
});
