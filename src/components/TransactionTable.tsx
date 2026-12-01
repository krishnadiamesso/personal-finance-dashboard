import type { Transaction } from "../types/transaction.ts";
import { formatCurrency } from "../utils/currency.ts";
import { Pencil, Trash2 } from "lucide-react";

interface TransactionTableProps {
  transactions: Transaction[];
  onEditTransaction?: (transaction: Transaction) => void;
  onDeleteTransaction?: (transaction: Transaction) => void;
}

export default function TransactionTable({
  transactions,
  onEditTransaction,
  onDeleteTransaction,
}: TransactionTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-700/50 dark:text-slate-300">
          <tr>
            <th scope="col" className="px-6 py-4">
              Description
            </th>
            <th scope="col" className="px-6 py-4">
              Category
            </th>
            <th scope="col" className="px-6 py-4">
              Date
            </th>
            <th scope="col" className="px-6 py-4">
              Type
            </th>
            <th scope="col" className="px-6 py-4 text-right">
              Amount
            </th>
            <th scope="col" className="px-6 py-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
              <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                {transaction.description}
              </td>

              <td className="px-6 py-4 capitalize text-slate-600 dark:text-slate-300">
                {transaction.category}
              </td>

              <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{transaction.date}</td>

              <td className="px-6 py-4 capitalize text-slate-600 dark:text-slate-300">
                {transaction.type}
              </td>

              <td
                className={`whitespace-nowrap px-6 py-4 text-right font-semibold ${
                  transaction.type === "income"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </td>

              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditTransaction?.(transaction)}
                    disabled={!onEditTransaction}
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 disabled:opacity-50 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                  >
                    <Pencil size={16} aria-hidden="true" />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteTransaction?.(transaction)}
                    disabled={!onDeleteTransaction}
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-900/30"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
