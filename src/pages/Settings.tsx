import { ChevronDown, Database, Palette, Wallet } from "lucide-react";
type Theme = "light" | "dark";

interface SettingsProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export default function Settings({ theme, setTheme }: SettingsProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <Palette size={24} />
          <h2 className="text-lg font-semibold text-slate-900">Appearance</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500">Choose how the application looks.</p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <label
            htmlFor="settings-theme"
            className="flex h-10 items-center text-sm font-medium text-slate-700"
          >
            Theme
          </label>

          <div className="relative">
            <select
              id="settings-theme"
              value={theme}
              onChange={(event) => setTheme(event.target.value as Theme)}
              className="h-10 appearance-none rounded-lg border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>

            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <Wallet size={24} />
          <h2 className="text-lg font-semibold text-slate-900">Currency</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500">Choose your preferred currency.</p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-slate-700">Display currency</span>

          <span className="text-sm text-slate-500">CAD — Canadian Dollar</span>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <Database size={24} />
          <h2 className="text-lg font-semibold text-slate-900">Data Management</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Your financial data will be saved in this browser.
        </p>

        <button
          type="button"
          disabled
          className="mt-4 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear all data
        </button>
      </section>
    </div>
  );
}
