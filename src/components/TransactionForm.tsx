import type {
  ExpenseCategory,
  IncomeCategory,
  Transaction,
  TransactionCategory,
  TransactionType,
} from "../types/transaction.ts";
import { useState } from "react";

interface FormErrors {
  description?: string;
  amount?: string;
  type?: string;
  category?: string;
  date?: string;
}

interface TransactionFormProps {
  onAddTransaction: (transaction: Transaction) => void;
  onUpdateTransaction: (transaction: Transaction) => void;
  transaction?: Transaction | null;
}

const incomeCategories: IncomeCategory[] = ["salary", "freelance", "investment", "gift", "other"];

const expenseCategories: ExpenseCategory[] = [
  "food",
  "housing",
  "transportation",
  "utilities",
  "entertainment",
  "health",
  "shopping",
  "other",
];

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsedDate = new Date(`${value}T00:00:00Z`);

  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
}

function isValidAmount(value: string): boolean {
  const trimmedValue = value.trim();
  const numericAmount = Number(trimmedValue);

  return (
    /^\d+(\.\d{1,2})?$/.test(trimmedValue) && Number.isFinite(numericAmount) && numericAmount > 0
  );
}

export function TransactionForm({
  onAddTransaction,
  transaction,
  onUpdateTransaction,
}: TransactionFormProps) {
  const [description, setDescription] = useState(transaction?.description ?? "");
  const [amount, setAmount] = useState(transaction ? (transaction.amount / 100).toFixed(2) : "");
  const [type, setType] = useState<TransactionType>(transaction?.type ?? "expense");
  const [category, setCategory] = useState<TransactionCategory>(transaction?.category ?? "food");
  const [date, setDate] = useState(transaction?.date ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!isValidAmount(amount)) {
      newErrors.amount = "Enter a valid amount greater than zero (up to 2 decimal places)";
    }

    if (type !== "income" && type !== "expense") {
      newErrors.type = "Invalid transaction type";
    }

    if (!availableCategories.some((item) => item === category)) {
      newErrors.category = "Invalid category for this transaction type";
    }

    if (!isValidDate(date.trim())) {
      newErrors.date = "Invalid date";
    }

    return newErrors;
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const baseTransaction = {
      id: transaction?.id ?? crypto.randomUUID(),
      description: description.trim(),
      amount: Math.round(Number(amount) * 100),
      date: date.trim(),
    };

    let newTransaction: Transaction;

    if (type === "income") {
      newTransaction = {
        ...baseTransaction,
        type: "income",
        category: category as IncomeCategory,
      };
    } else {
      newTransaction = {
        ...baseTransaction,
        type: "expense",
        category: category as ExpenseCategory,
      };
    }

    if (transaction) {
      onUpdateTransaction(newTransaction);
    } else {
      onAddTransaction(newTransaction);
    }

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
    setDate("");
    setErrors({});
  }

  const availableCategories = type === "income" ? incomeCategories : expenseCategories;

  const inputClasses =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:[color-scheme:dark]";

  const labelClasses = "block text-sm font-medium text-slate-700 dark:text-slate-200";

  const errorClasses = "text-sm text-red-600 dark:text-red-400";

  return (
    <form
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        {transaction ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <div className="space-y-1">
        <label htmlFor="description" className={labelClasses}>
          Description
        </label>

        <input
          id="description"
          type="text"
          required
          placeholder="e.g. Grocery shopping"
          className={inputClasses}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
        />

        {errors.description && (
          <p id="description-error" role="alert" className={errorClasses}>
            {errors.description}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="amount" className={labelClasses}>
          Amount
        </label>

        <input
          id="amount"
          type="number"
          required
          min="0.01"
          step="0.01"
          placeholder="0.00"
          className={inputClasses}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={Boolean(errors.amount)}
          aria-describedby={errors.amount ? "amount-error" : undefined}
        />

        {errors.amount && (
          <p id="amount-error" role="alert" className={errorClasses}>
            {errors.amount}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="type" className={labelClasses}>
          Type
        </label>

        <select
          id="type"
          required
          className={inputClasses}
          value={type}
          onChange={(event) => {
            const newType = event.target.value as TransactionType;
            setType(newType);
            setCategory(newType === "income" ? "salary" : "food");
          }}
          aria-invalid={Boolean(errors.type)}
          aria-describedby={errors.type ? "type-error" : undefined}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {errors.type && (
          <p id="type-error" role="alert" className={errorClasses}>
            {errors.type}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="category" className={labelClasses}>
          Category
        </label>

        <select
          id="category"
          required
          className={inputClasses}
          value={category}
          onChange={(event) => {
            const newCategory = event.target.value as TransactionCategory;
            setCategory(newCategory);
          }}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
        >
          {availableCategories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>

        {errors.category && (
          <p id="category-error" role="alert" className={errorClasses}>
            {errors.category}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="date" className={labelClasses}>
          Date
        </label>

        <input
          id="date"
          type="date"
          required
          className={inputClasses}
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
        />

        {errors.date && (
          <p id="date-error" role="alert" className={errorClasses}>
            {errors.date}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
      >
        {transaction ? "Edit Transaction" : "Add Transaction"}
      </button>
    </form>
  );
}
