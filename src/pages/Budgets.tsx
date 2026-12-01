import { type Dispatch, type SetStateAction, useState } from "react";
import BudgetCard from "../components/BudgetCard.tsx";
import type { Transaction } from "../types/transaction.ts";
import type { Budget } from "../types/budget.ts";
import BudgetForm from "../components/BudgetForm.tsx";

interface BudgetsProps {
  transactions: Transaction[];
  budgets: Budget[];
  setBudgets: Dispatch<SetStateAction<Budget[]>>;
}

export default function Budgets({ transactions, budgets, setBudgets }: BudgetsProps) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  });
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

  const filteredBudgets = budgets.filter((budget) => budget.month === selectedMonth);

  function handleAddBudget(newBudget: Budget) {
    setBudgets((prevBudgets) => [...prevBudgets, newBudget]);
    setSelectedMonth(newBudget.month);
  }

  function handleEditBudget(budget: Budget) {
    setEditingBudget(budget);
  }

  function handleUpdateBudget(updatedBudget: Budget) {
    setBudgets((prevBudgets) =>
      prevBudgets.map((prevBudget) =>
        prevBudget.id === updatedBudget.id ? updatedBudget : prevBudget,
      ),
    );

    setEditingBudget(null);
    setSelectedMonth(updatedBudget.month);
  }

  function handleDeleteBudget(deletedBudget: Budget) {
    const formattedMonth = new Intl.DateTimeFormat("en-CA", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${deletedBudget.month}-01T00:00:00Z`));

    const confirmed = window.confirm(
      `Are you sure you want to delete the ${deletedBudget.category} budget for ${formattedMonth}?`,
    );

    if (!confirmed) return;

    setBudgets((prevBudgets) =>
      prevBudgets.filter((prevBudget) => prevBudget.id !== deletedBudget.id),
    );

    if (editingBudget?.id === deletedBudget.id) {
      setEditingBudget(null);
    }
  }

  return (
    <div className="space-y-6">
      <BudgetForm
        key={editingBudget?.id ?? "new"}
        budget={editingBudget}
        existingBudgets={budgets}
        onAddBudget={handleAddBudget}
        onUpdateBudget={handleUpdateBudget}
      />

      {editingBudget && (
        <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200">
          <p>
            Editing budget:{" "}
            <strong>
              {editingBudget.category.charAt(0).toUpperCase() + editingBudget.category.slice(1)}
            </strong>
            {" — "}
            {editingBudget.month}
          </p>

          <button
            type="button"
            onClick={() => setEditingBudget(null)}
            className="mt-2 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Cancel editing
          </button>
        </div>
      )}

      <div>
        <label
          htmlFor="budget-filter-month"
          className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-200"
        >
          Select month
        </label>

        <input
          id="budget-filter-month"
          type="month"
          value={selectedMonth}
          onChange={(event) => setSelectedMonth(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:scheme:dark"
        />
      </div>

      {filteredBudgets.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredBudgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              transactions={transactions}
              onEditBudget={handleEditBudget}
              onDeleteBudget={handleDeleteBudget}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No budgets found for this month.
        </p>
      )}
    </div>
  );
}
