import { afterEach, describe, it, expect, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TransactionTable from "../../src/components/TransactionTable.tsx";
import type { Transaction } from "../../src/types/transaction.ts";

afterEach(() => {
  cleanup();
});

const transactions: Transaction[] = [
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
];

describe("TransactionTable", () => {
  it("renders column headers", () => {
    render(<TransactionTable transactions={transactions} />);

    expect(screen.getByText("Description")).toBeDefined();
    expect(screen.getByText("Category")).toBeDefined();
    expect(screen.getByText("Date")).toBeDefined();
    expect(screen.getByText("Type")).toBeDefined();
    expect(screen.getByText("Amount")).toBeDefined();
    expect(screen.getByText("Actions")).toBeDefined();
  });

  it("renders all transactions", () => {
    render(<TransactionTable transactions={transactions} />);

    expect(screen.getByText("Monthly Salary")).toBeDefined();
    expect(screen.getByText("Apartment Rent")).toBeDefined();
  });

  it("displays income amounts with a + prefix", () => {
    render(<TransactionTable transactions={transactions} />);

    const rows = screen.getAllByRole("row");
    const incomeRow = rows[1];
    expect(within(incomeRow).getByText(/^\+/)).toBeDefined();
  });

  it("displays expense amounts with a - prefix", () => {
    render(<TransactionTable transactions={transactions} />);

    const rows = screen.getAllByRole("row");
    const expenseRow = rows[2];
    expect(within(expenseRow).getByText(/^-/)).toBeDefined();
  });

  it("renders an empty table when there are no transactions", () => {
    render(<TransactionTable transactions={[]} />);

    const rows = screen.getAllByRole("row");
    expect(rows).toHaveLength(1);
  });

  it("calls onEditTransaction when the Edit button is clicked", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    render(<TransactionTable transactions={transactions} onEditTransaction={onEdit} />);

    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    await user.click(editButtons[0]);

    expect(onEdit).toHaveBeenCalledExactlyOnceWith(transactions[0]);
  });

  it("calls onDeleteTransaction when the Delete button is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(<TransactionTable transactions={transactions} onDeleteTransaction={onDelete} />);

    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });
    await user.click(deleteButtons[1]);

    expect(onDelete).toHaveBeenCalledExactlyOnceWith(transactions[1]);
  });

  it("disables action buttons when handlers are not provided", () => {
    render(<TransactionTable transactions={transactions} />);

    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });

    for (const button of [...editButtons, ...deleteButtons]) {
      expect(button).toHaveProperty("disabled", true);
    }
  });
});
