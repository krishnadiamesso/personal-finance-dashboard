import { afterEach, describe, it, vi, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Settings from "../../src/pages/Settings.tsx";
import userEvent from "@testing-library/user-event";

afterEach(() => {
  cleanup();
});

describe("Settings", () => {
  it("renders the theme and currency selector", () => {
    render(
      <Settings
        theme="light"
        setTheme={vi.fn()}
        currency="CAD"
        setCurrency={vi.fn()}
        onClearData={vi.fn()}
      />,
    );

    expect(screen.getByLabelText("Theme")).toBeDefined();
    expect(screen.getByLabelText("Display currency")).toBeDefined();
  });

  it("calls setTheme when changing the theme", async () => {
    const setTheme = vi.fn();
    const user = userEvent.setup();

    render(
      <Settings
        theme="light"
        setTheme={setTheme}
        currency="CAD"
        setCurrency={vi.fn()}
        onClearData={vi.fn()}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Theme"), "dark");

    expect(setTheme).toHaveBeenCalledExactlyOnceWith("dark");
  });

  it("calls setCurrency when changing the currency", async () => {
    const user = userEvent.setup();
    const setCurrency = vi.fn();

    render(
      <Settings
        theme="light"
        setTheme={vi.fn()}
        currency="CAD"
        setCurrency={setCurrency}
        onClearData={vi.fn()}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Display currency"), "USD");

    expect(setCurrency).toHaveBeenCalledExactlyOnceWith("USD");
  });

  it("calls onClearData when the button is clicked ", async () => {
    const user = userEvent.setup();
    const onClearData = vi.fn();

    render(
      <Settings
        theme="light"
        setTheme={vi.fn()}
        currency="CAD"
        setCurrency={vi.fn()}
        onClearData={onClearData}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Clear all data" }));

    expect(onClearData).toHaveBeenCalledOnce();
  });
});
