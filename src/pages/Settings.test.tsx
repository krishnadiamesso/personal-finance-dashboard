import { afterEach, describe, it, vi, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Settings from "./Settings.tsx";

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
});
