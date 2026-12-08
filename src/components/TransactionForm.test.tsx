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
});
