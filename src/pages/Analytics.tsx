import type { Transaction } from "../types/transaction.ts";
import {
  calculateMonthlySummary,
  calculateSpendingByCategory,
  filterTransactionsByDate,
} from "../utils/analyticsCalculations.ts";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useState } from "react";
import { formatCurrency } from "../utils/currency.ts";
import {
  calculateSavingsRate,
  calculateTotalBalance,
  calculateTotalExpenses,
  calculateTotalIncome,
} from "../utils/calculations.ts";

interface AnalyticsProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS = [
  "#6366f1",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
];

export default function Analytics({ transactions }: AnalyticsProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const isInvalidRange = Boolean(startDate && endDate && startDate > endDate);

  const filteredTransactions = filterTransactionsByDate(transactions, startDate, endDate);
  const monthlySummary = calculateMonthlySummary(filteredTransactions);
  const categorySummary = calculateSpendingByCategory(filteredTransactions);

  const totalIncome = calculateTotalIncome(filteredTransactions);
  const totalExpenses = calculateTotalExpenses(filteredTransactions);
  const netSavings = calculateTotalBalance(filteredTransactions);
  const savingsRate = calculateSavingsRate(filteredTransactions);

  const summaryCards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
    },
    {
      title: "Net Savings",
      value: formatCurrency(netSavings),
    },
    {
      title: "Savings Rate",
      value: `${savingsRate.toFixed(1)}%`,
    },
  ];

  const categoryChartData = categorySummary.map((summary, index) => ({
    name: summary.category.charAt(0).toUpperCase() + summary.category.slice(1),
    value: summary.total / 100,
    fill: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
  }));

  const chartData = monthlySummary.map((summary) => ({
    month: new Intl.DateTimeFormat("en-CA", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${summary.month}-01T00:00:00Z`)),
    income: summary.income / 100,
    expenses: summary.expenses / 100,
  }));

  return (
    <div className="space-y-6">
      {!isInvalidRange && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Analyzing {filteredTransactions.length} transactions
        </p>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Date range</h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label
              htmlFor="analytics-start-date"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Start date
            </label>

            <input
              id="analytics-start-date"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              aria-invalid={isInvalidRange}
              aria-describedby={isInvalidRange ? "analytics-date-error" : undefined}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:focus:border-indigo-400 dark:scheme:dark"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="analytics-end-date"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              End date
            </label>

            <input
              id="analytics-end-date"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              aria-invalid={isInvalidRange}
              aria-describedby={isInvalidRange ? "analytics-date-error" : undefined}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:focus:border-indigo-400 dark:scheme:dark"
            />
          </div>
        </div>

        {isInvalidRange && (
          <p
            id="analytics-date-error"
            role="alert"
            className="mt-3 text-sm text-red-600 dark:text-red-400"
          >
            Start date must not be later than end date.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setStartDate("");
            setEndDate("");
          }}
          className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Clear dates
        </button>
      </section>

      {!isInvalidRange && (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((summaryCard) => (
              <div
                key={summaryCard.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <h2 className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {summaryCard.title}
                </h2>

                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {summaryCard.value}
                </p>
              </div>
            ))}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Income vs. Expenses
            </h2>

            {chartData.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                No transaction data available for this chart.
              </p>
            ) : (
              <div className="mt-6 h-80 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    barGap={8}
                    barCategoryGap="30%"
                    margin={{
                      top: 20,
                      right: 20,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />

                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />

                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />

                    <Tooltip cursor={{ fill: "rgba(0, 0, 0, 0.05)" }} />

                    <Legend position="bottom" height={36} iconType="circle" />

                    <Bar
                      dataKey="income"
                      fill="#6366f1"
                      maxBarSize={40}
                      radius={[4, 4, 0, 0]}
                      name="Income"
                    />

                    <Bar
                      dataKey="expenses"
                      fill="#f59e0b"
                      maxBarSize={40}
                      radius={[4, 4, 0, 0]}
                      name="Expenses"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Spending by Category
            </h2>

            {categoryChartData.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                No expense data available.
              </p>
            ) : (
              <div className="mt-6 h-80 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                    />

                    <Tooltip />

                    <Legend position="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
