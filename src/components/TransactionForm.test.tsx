import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { TransactionForm } from "./TransactionForm.tsx";
import userEvent from "@testing-library/user-event";

afterEach(() => {
  cleanup();
});

describe("TransactionForm", () => {
  it("renders all required fields", () => {
    render(<TransactionForm onAddTransaction={vi.fn()} onUpdateTransaction={vi.fn()} />);

    expect(screen.getByLabelText("Description")).toBeDefined();
    expect(screen.getByLabelText("Amount")).toBeDefined();
    expect(screen.getByLabelText("Type")).toBeDefined();
    expect(screen.getByLabelText("Category")).toBeDefined();
    expect(screen.getByLabelText("Date")).toBeDefined();
  });

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();

    render(<TransactionForm onAddTransaction={vi.fn()} onUpdateTransaction={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Add Transaction" }));

    expect(screen.getByText("Description is required")).toBeDefined();
    expect(
      screen.getByText("Enter a valid amount greater than zero (up to 2 decimal places)"),
    ).toBeDefined();
    expect(screen.getByText("Invalid date")).toBeDefined();
  });

  it("submits a valid expense transaction", async () => {
    const user = userEvent.setup();
    const onAddTransaction = vi.fn();

    render(<TransactionForm onAddTransaction={onAddTransaction} onUpdateTransaction={vi.fn()} />);

    await user.type(screen.getByLabelText("Description"), "Groceries");
    await user.type(screen.getByLabelText("Amount"), "125.50");
    await user.type(screen.getByLabelText("Date"), "2026-11-15");

    await user.click(screen.getByRole("button", { name: "Add Transaction" }));

    expect(onAddTransaction).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        description: "Groceries",
        amount: 12550,
        type: "expense",
        category: "food",
        date: "2026-11-15",
      }),
    );
  });

  it("populates the form and updates an existing transaction ", async () => {
    const user = userEvent.setup();
    const onAddTransaction = vi.fn();
    const onUpdateTransaction = vi.fn();

    const existingTransaction = {
      id: "transaction-1",
      description: "Groceries",
      amount: 12550,
      type: "expense" as const,
      category: "food" as const,
      date: "2026-11-15",
    };

    render(
      <TransactionForm
        transaction={existingTransaction}
        onAddTransaction={onAddTransaction}
        onUpdateTransaction={onUpdateTransaction}
      />,
    );

    // Verify existing values populate the form
    expect(screen.getByLabelText("Description")).toHaveProperty("value", "Groceries");
    expect(screen.getByLabelText("Amount")).toHaveProperty("value", "125.50");
    expect(screen.getByLabelText("Date")).toHaveProperty("value", "2026-11-15");

    // Change the description and amount
    await user.clear(screen.getByLabelText("Description"));
    await user.type(screen.getByLabelText("Description"), "Weekly Groceries");

    await user.clear(screen.getByLabelText("Amount"));
    await user.type(screen.getByLabelText("Amount"), "150.00");

    await user.click(screen.getByRole("button", { name: "Edit Transaction" }));

    expect(onUpdateTransaction).toHaveBeenCalledExactlyOnceWith({
      id: "transaction-1",
      description: "Weekly Groceries",
      amount: 15000,
      type: "expense",
      category: "food",
      date: "2026-11-15",
    });

    // Editing must not create a new transaction
    expect(onAddTransaction).not.toHaveBeenCalled();
  });
});
