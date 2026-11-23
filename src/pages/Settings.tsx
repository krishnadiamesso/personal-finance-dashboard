import { Database, Palette, Wallet } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <Palette size={24} />
          <h2 className="text-lg font-semibold text-slate-900">Appearance</h2>
        </div>

        <p className="mt-2 text-sm text-slate-500">Choose how the application looks.</p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-slate-700">Theme</span>

          <span className="text-sm text-slate-500">Light</span>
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
