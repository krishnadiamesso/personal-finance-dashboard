import { describe, expect, it } from "vitest";
import {
  calculateMonthlySummary,
  calculateSpendingByCategory,
  filterTransactionsByDate,
} from "../../src/utils/analyticsCalculations.ts";
import type { Transaction } from "../../src/types/transaction.ts";

const transactions: Transaction[] = [
  {
    id: "1",
    description: "November Salary",
    amount: 500000,
    type: "income",
    category: "salary",
    date: "2026-11-01",
  },
  {
    id: "2",
    description: "November Groceries",
    amount: 15000,
    type: "expense",
    category: "food",
    date: "2026-11-05",
  },
  {
    id: "3",
    description: "November Restaurant",
    amount: 10000,
    type: "expense",
    category: "food",
    date: "2026-11-12",
  },
  {
    id: "4",
    description: "November Rent",
    amount: 150000,
    type: "expense",
    category: "housing",
    date: "2026-11-20",
  },
  {
    id: "5",
    description: "October Freelance",
    amount: 100000,
    type: "income",
    category: "freelance",
    date: "2026-10-10",
  },
  {
    id: "6",
    description: "October Groceries",
    amount: 8000,
    type: "expense",
    category: "food",
    date: "2026-10-15",
  },
];

describe("calculateMonthlySummary", () => {
  it("returns an empty array when there are no transactions", () => {
    expect(calculateMonthlySummary([])).toEqual([]);
  });

  it("groups income and expenses by month", () => {
    expect(calculateMonthlySummary(transactions)).toEqual([
      {
        month: "2026-10",
        income: 100000,
        expenses: 8000,
      },
      {
        month: "2026-11",
        income: 500000,
        expenses: 175000,
      },
    ]);
  });

  it("returns months in chronological order", () => {
    const result = calculateMonthlySummary(transactions);

    expect(result.map((item) => item.month)).toEqual(["2026-10", "2026-11"]);
  });
});

describe("calculateSpendingByCategory", () => {
  it("returns an empty array when there are no transactions", () => {
    expect(calculateSpendingByCategory([])).toEqual([]);
  });

  it("groups expenses by category", () => {
    expect(calculateSpendingByCategory(transactions)).toEqual([
      {
        category: "housing",
        total: 150000,
      },
      {
        category: "food",
        total: 33000,
      },
    ]);
  });

  it("ignores income transactions", () => {
    const incomeTransactions = transactions.filter((transaction) => transaction.type === "income");

    expect(calculateSpendingByCategory(incomeTransactions)).toEqual([]);
  });

  it("sorts categories by highest spending first", () => {
    const result = calculateSpendingByCategory(transactions);

    expect(result.map((item) => item.category)).toEqual(["housing", "food"]);
  });
});

describe("filterTransactionsByDate", () => {
  it("returns all transactions when no dates are provided", () => {
    expect(filterTransactionsByDate(transactions, "", "")).toEqual(transactions);
  });

  it("filters transactions using a start date", () => {
    const result = filterTransactionsByDate(transactions, "2026-11-01", "");

    expect(result).toHaveLength(4);

    expect(result.every((transaction) => transaction.date >= "2026-11-01")).toBe(true);
  });

  it("filters transactions using an end date", () => {
    const result = filterTransactionsByDate(transactions, "", "2026-10-31");

    expect(result).toHaveLength(2);
  });

  it("includes transactions on both date boundaries", () => {
    const result = filterTransactionsByDate(transactions, "2026-11-05", "2026-11-12");

    expect(result.map((transaction) => transaction.id)).toEqual(["2", "3"]);
  });

  it("returns an empty array for an invalid date range", () => {
    expect(filterTransactionsByDate(transactions, "2026-12-01", "2026-11-01")).toEqual([]);
  });

  it("returns an empty array when no transactions match", () => {
    expect(filterTransactionsByDate(transactions, "2027-01-01", "2027-01-31")).toEqual([]);
  });
});
