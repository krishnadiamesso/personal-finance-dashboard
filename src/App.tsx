import { useCallback, useEffect, useRef, useState } from "react";
import type { Page } from "./types/navigation.ts";
import Sidebar from "./components/Sidebar.tsx";
import Header from "./components/Header.tsx";
import { Menu } from "lucide-react";
import Dashboard from "./pages/Dashboard.tsx";
import Transactions from "./pages/Transactions.tsx";
import { mockBudgets, mockTransactions } from "./data/mockData.ts";
import type { Transaction } from "./types/transaction.ts";
import Budgets from "./pages/Budgets.tsx";
import type { Budget } from "./types/budget.ts";
import Analytics from "./pages/Analytics.tsx";
import Settings from "./pages/Settings.tsx";
import type { Currency } from "./types/currency.ts";
import type { Theme } from "./types/theme.ts";

const pageTitles: Record<Page, string> = {
  dashboard: "Dashboard",
  transactions: "Transactions",
  budgets: "Budgets",
  analytics: "Analytics",
  settings: "Settings",
  goals: "Goals",
};

const pageSubTitles: Record<Page, string> = {
  dashboard: "Overview of your finances",
  transactions: "Manage your income and expenses",
  budgets: "Track your monthly spending limits",
  analytics: "Understand your spending patterns",
  settings: "Customize your preferences",
  goals: "Track your financial goals",
};

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedTransactions = localStorage.getItem("fintrack-transactions");

    if (savedTransactions) {
      try {
        const parsed: unknown = JSON.parse(savedTransactions);
        if (Array.isArray(parsed)) {
          return parsed as Transaction[];
        }
      } catch {
        return mockTransactions;
      }
    }

    return mockTransactions;
  });
  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const savedBudgets = localStorage.getItem("fintrack-budgets");

    if (savedBudgets) {
      try {
        const parsed: unknown = JSON.parse(savedBudgets);

        if (Array.isArray(parsed)) {
          return parsed as Budget[];
        }
      } catch {
        return mockBudgets;
      }
    }

    return mockBudgets;
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("fintrack-theme");

    return savedTheme === "dark" ? "dark" : "light";
  });
  const [currency, setCurrency] = useState<Currency>(() => {
    const savedCurrency = localStorage.getItem("fintrack-currency");

    if (savedCurrency === "CAD" || savedCurrency === "USD" || savedCurrency === "EUR") {
      return savedCurrency;
    }

    return "CAD";
  });

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Apply the selected theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Persist the selected theme
  useEffect(() => {
    localStorage.setItem("fintrack-theme", theme);
  }, [theme]);

  // Persist the selected currency
  useEffect(() => {
    localStorage.setItem("fintrack-currency", currency);
  }, [currency]);

  // Handle closing the mobile sidebar with Escape
  useEffect(() => {
    if (!isSidebarOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeSidebar();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSidebarOpen, closeSidebar]);

  // Persist the transactions
  useEffect(() => {
    localStorage.setItem("fintrack-transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Persist the budgets
  useEffect(() => {
    localStorage.setItem("fintrack-budgets", JSON.stringify(budgets));
  }, [budgets]);

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <Sidebar
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          closeSidebar();
        }}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open navigation"
          aria-expanded={isSidebarOpen}
          aria-controls="mobile-sidebar"
          className="mb-4 rounded-lg p-2 text-slate-900 hover:bg-slate-200 dark:text-slate-100 dark:hover:bg-slate-800 md:hidden"
        >
          <Menu size={24} />
        </button>
        <Header title={pageTitles[currentPage]} subtitle={pageSubTitles[currentPage]} />
        {currentPage === "dashboard" && <Dashboard transactions={transactions} />}
        {currentPage === "transactions" && (
          <Transactions transactions={transactions} setTransactions={setTransactions} />
        )}
        {currentPage === "budgets" && (
          <Budgets transactions={transactions} budgets={budgets} setBudgets={setBudgets} />
        )}
        {currentPage === "analytics" && <Analytics transactions={transactions} />}

        {currentPage === "settings" && (
          <Settings
            theme={theme}
            setTheme={setTheme}
            currency={currency}
            setCurrency={setCurrency}
          />
        )}
      </main>
    </div>
  );
}

export default App;
