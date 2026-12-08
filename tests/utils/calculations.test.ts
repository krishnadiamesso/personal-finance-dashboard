import { describe, it, expect } from "vitest";
import {
  calculateSavingsRate,
  calculateTotalBalance,
  calculateTotalExpenses,
  calculateTotalIncome,
} from "../../src/utils/calculations.ts";

describe("calculateTotalIncome", () => {
  it("returns zero for an empty array", () => {
    expect(calculateTotalIncome([])).toBe(0);
  });

  it("sums multiple income transactions correctly.", () => {
    expect(
      calculateTotalIncome([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 500000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
        {
          id: "4",
          description: "Dividend from investments",
          amount: 95500,
          type: "income",
          category: "investment",
          date: "2026-10-09",
        },
      ]),
    ).toBe(595500);
  });

  it("ignores expense transactions", () => {
    expect(
      calculateTotalIncome([
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
      ]),
    ).toBe(0);
  });
});

describe("calculateTotalExpenses", () => {
  it("returns zero for an empty array", () => {
    expect(calculateTotalExpenses([])).toBe(0);
  });

  it("sums multiple expenses correctly", () => {
    expect(
      calculateTotalExpenses([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 500000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
        {
          id: "3",
          description: "Groceries",
          amount: 12550,
          type: "expense",
          category: "food",
          date: "2026-11-03",
        },
      ]),
    ).toBe(162550);
  });

  it("ignores income transactions", () => {
    expect(
      calculateTotalExpenses([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 500000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
      ]),
    ).toBe(0);
  });
});

describe("calculateTotalBalance", () => {
  it("returns zero for an empty array", () => {
    expect(calculateTotalBalance([])).toBe(0);
  });

  it("calculates a positive balance", () => {
    expect(
      calculateTotalBalance([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 500000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
      ]),
    ).toBe(350000);
  });

  it("calculates a negative balance", () => {
    expect(
      calculateTotalBalance([
        {
          id: "1",
          description: "Freelance Income",
          amount: 100000,
          type: "income",
          category: "freelance",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 175000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
      ]),
    ).toBe(-75000);
  });

  it("returns the full income amount when there are no expenses", () => {
    expect(
      calculateTotalBalance([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 250000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
      ]),
    ).toBe(250000);
  });
});

describe("calculateSavingsRate", () => {
  it("returns zero for an empty array", () => {
    expect(calculateSavingsRate([])).toBe(0);
  });

  it("calculates the savings rate correctly", () => {
    expect(
      calculateSavingsRate([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 500000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
      ]),
    ).toBe(70);
  });

  it("returns 100 when there are no expenses", () => {
    expect(
      calculateSavingsRate([
        {
          id: "1",
          description: "Monthly Salary",
          amount: 250000,
          type: "income",
          category: "salary",
          date: "2026-11-01",
        },
      ]),
    ).toBe(100);
  });

  it("returns a negative savings rate when expenses exceed income", () => {
    expect(
      calculateSavingsRate([
        {
          id: "1",
          description: "Freelance Income",
          amount: 100000,
          type: "income",
          category: "freelance",
          date: "2026-11-01",
        },
        {
          id: "2",
          description: "Apartment Rent",
          amount: 150000,
          type: "expense",
          category: "housing",
          date: "2026-11-02",
        },
      ]),
    ).toBe(-50);
  });

  it("returns zero when there are expenses but no income", () => {
    expect(
      calculateSavingsRate([
        {
          id: "1",
          description: "Groceries",
          amount: 12550,
          type: "expense",
          category: "food",
          date: "2026-11-03",
        },
      ]),
    ).toBe(0);
  });
});
