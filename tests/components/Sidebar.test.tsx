import { afterEach, describe, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sidebar from "../../src/components/Sidebar.tsx";

afterEach(() => {
  cleanup();
});

describe("Sidebar", () => {
  it("renders the FinTrack brand name", () => {
    render(
      <Sidebar currentPage="dashboard" onNavigate={vi.fn()} isOpen={false} onClose={vi.fn()} />,
    );

    expect(screen.getByText("FinTrack")).toBeDefined();
  });

  it("renders all navigation items", () => {
    render(
      <Sidebar currentPage="dashboard" onNavigate={vi.fn()} isOpen={false} onClose={vi.fn()} />,
    );

    expect(screen.getByRole("button", { name: "Dashboard" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Transactions" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Budgets" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Analytics" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Settings" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Goals" })).toBeDefined();
  });

  it("marks the current page with aria-current", () => {
    render(
      <Sidebar currentPage="transactions" onNavigate={vi.fn()} isOpen={false} onClose={vi.fn()} />,
    );

    expect(screen.getByRole("button", { name: "Transactions" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(
      screen.getByRole("button", { name: "Dashboard" }).getAttribute("aria-current"),
    ).toBeNull();
  });

  it("calls onNavigate with the page id when a nav item is clicked", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(
      <Sidebar currentPage="dashboard" onNavigate={onNavigate} isOpen={false} onClose={vi.fn()} />,
    );

    await user.click(screen.getByRole("button", { name: "Budgets" }));

    expect(onNavigate).toHaveBeenCalledExactlyOnceWith("budgets");
  });

  it("calls onClose when the close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Sidebar currentPage="dashboard" onNavigate={vi.fn()} isOpen={true} onClose={onClose} />,
    );

    await user.click(screen.getByRole("button", { name: "Close navigation" }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("has the main navigation landmark", () => {
    render(
      <Sidebar currentPage="dashboard" onNavigate={vi.fn()} isOpen={false} onClose={vi.fn()} />,
    );

    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeDefined();
  });
});
