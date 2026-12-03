import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CommandPalette, {
  buildCommandItems,
  filterCommandItems,
  fuzzyMatchScore,
} from "./CommandPalette";

describe("CommandPalette filtering and interaction", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("fuzzyMatchScore and filterCommandItems rank exact and fuzzy matches", () => {
    expect(fuzzyMatchScore("calc", "Calculators")).toBeGreaterThan(0);
    expect(fuzzyMatchScore("rel", "RELIANCE — Reliance Industries Ltd")).toBeGreaterThan(0);
    expect(fuzzyMatchScore("zzzzzz", "Pricing")).toBe(0);

    const items = buildCommandItems({ isAuthenticated: false, theme: "light" });
    const results = filterCommandItems(items, "calculators");
    expect(results[0].label).toBe("Calculators");

    const stockResults = filterCommandItems(items, "tcs");
    expect(stockResults.some((item) => item.label.includes("TCS"))).toBe(true);
  });

  test("CommandPalette renders dialog, navigates on Enter, and closes on Esc", () => {
    const onClose = jest.fn();
    const onNavigate = jest.fn();
    const onToggleTheme = jest.fn();
    const onOpenAssistant = jest.fn();

    render(
      <CommandPalette
        isOpen
        onClose={onClose}
        onNavigate={onNavigate}
        onToggleTheme={onToggleTheme}
        onOpenAssistant={onOpenAssistant}
        isAuthenticated={false}
        theme="light"
      />
    );

    const dialog = screen.getByRole("dialog", { name: "Command palette search" });
    expect(dialog).toBeVisible();

    const input = screen.getByPlaceholderText(/Search pages, stocks/i);
    fireEvent.change(input, { target: { value: "Markets" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(onNavigate).toHaveBeenCalledWith("/markets");
    expect(onClose).toHaveBeenCalled();

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
