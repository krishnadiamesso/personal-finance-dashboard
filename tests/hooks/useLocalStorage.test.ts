import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "../../src/hooks/useLocalStorage.ts";

beforeEach(() => {
  localStorage.clear();
});

describe("useLocalStorage", () => {
  it("returns the initial value when localStorage is empty", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "default"));

    expect(result.current[0]).toBe("default");
  });

  it("persists the value to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "default"));

    act(() => {
      result.current[1]("updated");
    });

    expect(result.current[0]).toBe("updated");
    expect(JSON.parse(localStorage.getItem("test-key")!)).toBe("updated");
  });

  it("reads an existing value from localStorage", () => {
    localStorage.setItem("test-key", JSON.stringify("saved"));

    const { result } = renderHook(() => useLocalStorage("test-key", "default"));

    expect(result.current[0]).toBe("saved");
  });

  it("falls back to initial value when localStorage has invalid JSON", () => {
    localStorage.setItem("test-key", "not-valid-json");

    const { result } = renderHook(() => useLocalStorage("test-key", "fallback"));

    expect(result.current[0]).toBe("fallback");
  });

  it("works with object values", () => {
    const initial = { name: "test", count: 0 };
    const { result } = renderHook(() => useLocalStorage("test-key", initial));

    expect(result.current[0]).toEqual(initial);

    act(() => {
      result.current[1]({ name: "updated", count: 1 });
    });

    expect(result.current[0]).toEqual({ name: "updated", count: 1 });
    expect(JSON.parse(localStorage.getItem("test-key")!)).toEqual({
      name: "updated",
      count: 1,
    });
  });

  it("works with array values", () => {
    const { result } = renderHook(() => useLocalStorage<string[]>("test-key", []));

    act(() => {
      result.current[1](["a", "b", "c"]);
    });

    expect(result.current[0]).toEqual(["a", "b", "c"]);
  });

  it("supports functional updates", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", 10));

    act(() => {
      result.current[1]((prev) => prev + 5);
    });

    expect(result.current[0]).toBe(15);
  });
});
