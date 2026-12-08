import { describe, expect, it } from "vitest";
import StatCard from "../../src/components/StatCard.tsx";
import { DollarSign } from "lucide-react";
import { render, screen } from "@testing-library/react";

describe("StatCard", () => {
  it("renders the card title", () => {
    render(<StatCard title="Total Balance" value="$5,000.00" icon={DollarSign} />);
    expect(screen.getByText("Total Balance")).toBeDefined();
  });

  it("renders the formatted value ", () => {
    render(<StatCard title="Total Income" value="$7,500.00" icon={DollarSign} />);

    expect(screen.getByText("$7,500.00")).toBeDefined();
  });
});
