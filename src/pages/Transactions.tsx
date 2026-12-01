import TransactionTable from "../components/TransactionTable.tsx";
import { useState } from "react";
import type { Transaction, TransactionCategory, TransactionType } from "../types/transaction.ts";
import { ChevronDown } from "lucide-react";
import { TransactionForm } from "../components/TransactionForm.tsx";
import type { Dispatch, SetStateAction } from "react";

type SortOption = "newest" | "oldest" | "amount-high" | "amount-low";

interface TransactionsProps {
  transactions: Transaction[];
  setTransactions: Dispatch<SetStateAction<Transaction[]>>;
}

export default function Transactions({ transactions, setTransactions }: TransactionsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TransactionType | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | "all">("all");
  const [sortOption, setSortOption] = useState<SortOption>("newest");
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categories = [...new Set(transactions.map((transaction) => transaction.category))].sort();

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description.toLowerCase().includes(normalizedQuery);
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    const matchesCategory = categoryFilter === "all" || transaction.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    switch (sortOption) {
      case "newest":
        return b.date.localeCompare(a.date);
      case "oldest":
        return a.date.localeCompare(b.date);
      case "amount-high":
        return b.amount - a.amount;
      case "amount-low":
        return a.amount - b.amount;
    }
  });

  function handleAddTransaction(newTransaction: Transaction) {
    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions]);
  }

  function handleEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction);
  }

  function handleUpdateTransaction(updatedTransaction: Transaction) {
    setTransactions((previousTransactions) =>
      previousTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id ? updatedTransaction : transaction,
      ),
    );

    setEditingTransaction(null);
  }

  function handleDeleteTransaction(deletedTransaction: Transaction) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${deletedTransaction.description}"?`,
    );

    if (!confirmed) return;

    if (editingTransaction?.id === deletedTransaction.id) {
      setEditingTransaction(null);
    }

    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== deletedTransaction.id),
    );
  }

  return (
    <div className="space-y-6">
      <TransactionForm
        onAddTransaction={handleAddTransaction}
        transaction={editingTransaction}
        key={editingTransaction?.id ?? "new"}
        onUpdateTransaction={handleUpdateTransaction}
      />

      {editingTransaction && (
        <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200">
          <p>
            Editing: <strong>{editingTransaction.description}</strong>
          </p>

          <button
            type="button"
            onClick={() => setEditingTransaction(null)}
            className="mt-2 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Cancel editing
          </button>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search transactions..."
              aria-label="Search transactions"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50"
            />
          </div>

          <div className="relative">
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value as TransactionType | "all")}
              aria-label="Filter by transaction type"
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50 sm:w-48"
            >
              <option value="all">All transactions</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value as TransactionCategory | "all")
              }
              aria-label="Filter by category"
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50 sm:w-48"
            >
              <option value="all">All categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value as SortOption)}
              aria-label="Sort transactions"
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50 sm:w-48"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="amount-high">Amount: high to low</option>
              <option value="amount-low">Amount: low to high</option>
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400"
            />
          </div>
        </div>

        <TransactionTable
          transactions={sortedTransactions}
          onEditTransaction={handleEditTransaction}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </div>
    </div>
  );
}
