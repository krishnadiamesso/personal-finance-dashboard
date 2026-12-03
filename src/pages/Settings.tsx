import { ChevronDown, Database, Palette, Wallet } from "lucide-react";
import type { Currency } from "../types/currency.ts";
import type { Theme } from "../types/theme.ts";

interface SettingsProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  onClearData: () => void;
}

export default function Settings({
  theme,
  setTheme,
  currency,
  setCurrency,
  onClearData,
}: SettingsProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <Palette size={24} className="text-slate-900 dark:text-slate-100" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Appearance</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Choose how the application looks.
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <label
            htmlFor="settings-theme"
            className="flex h-10 items-center text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Theme
          </label>

          <div className="relative">
            <select
              id="settings-theme"
              value={theme}
              onChange={(event) => setTheme(event.target.value as Theme)}
              className="h-10 appearance-none rounded-lg border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:focus:border-indigo-400"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300"
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <Wallet size={24} className="text-slate-900 dark:text-slate-100" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Currency</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Choose your preferred currency.
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <label
            htmlFor="settings-currency"
            className="flex h-10 items-center text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Display currency
          </label>

          <div className="relative">
            <select
              id="settings-currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value as Currency)}
              className="h-10 appearance-none rounded-lg border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:focus:border-indigo-400"
            >
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300"
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <Database size={24} className="text-slate-900 dark:text-slate-100" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Data Management
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Your financial data will be saved in this browser.
        </p>

        <button
          type="button"
          className="mt-4 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400"
          onClick={onClearData}
        >
          Clear all data
        </button>
      </section>
    </div>
  );
}
