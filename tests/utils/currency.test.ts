import { describe, it, expect } from "vitest";
import { formatCurrency } from "../../src/utils/currency.ts";

describe("formatCurrency", () => {
  it("formats zero cents as $0.00", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats a whole dollar amount", () => {
    expect(formatCurrency(500000)).toBe("$5,000.00");
  });

  it("formats an amount with cents", () => {
    expect(formatCurrency(12550)).toBe("$125.50");
  });

  it("formats a single cent", () => {
    expect(formatCurrency(1)).toBe("$0.01");
  });

  it("formats a negative amount", () => {
    expect(formatCurrency(-75000)).toBe("-$750.00");
  });

  it("formats a large amount with comma separators", () => {
    expect(formatCurrency(10000000)).toBe("$100,000.00");
  });
});
