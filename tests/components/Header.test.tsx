import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "../../src/components/Header.tsx";

describe("Header", () => {
  it("renders the title", () => {
    render(<Header title="Dashboard" />);

    expect(screen.getByRole("heading", { level: 1, name: "Dashboard" })).toBeDefined();
  });

  it("renders the subtitle when provided", () => {
    render(<Header title="Dashboard" subtitle="Overview of your finances" />);

    expect(screen.getByText("Overview of your finances")).toBeDefined();
  });

  it("does not render a subtitle when not provided", () => {
    render(<Header title="Dashboard" />);

    expect(screen.queryByText("Overview")).toBeNull();
  });
});
