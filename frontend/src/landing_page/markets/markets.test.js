import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import MarketTicker from "../MarketTicker";
import MarketsPage from "./MarketsPage";
import { applyRandomWalk, INITIAL_INDICES } from "../../data/marketData";

describe("MarketTicker and MarketsPage", () => {
  test("MarketTicker renders indices and stocks and pauses on hover/focus", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MarketTicker />
      </MemoryRouter>
    );

    const ticker = screen.getByLabelText("Simulated market ticker");
    expect(ticker).toBeInTheDocument();
    expect(screen.getAllByText("NIFTY 50").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("SENSEX").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("BANK NIFTY").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("RELIANCE").length).toBeGreaterThanOrEqual(1);

    fireEvent.mouseEnter(ticker);
    expect(ticker).toHaveClass("is-paused");
    fireEvent.mouseLeave(ticker);
    expect(ticker).not.toHaveClass("is-paused");

    fireEvent.focus(ticker);
    expect(ticker).toHaveClass("is-paused");
    fireEvent.blur(ticker);
    expect(ticker).not.toHaveClass("is-paused");
  });

  test("applyRandomWalk updates prices within bounded range", () => {
    const next = applyRandomWalk(INITIAL_INDICES, () => 0.99);
    expect(next).toHaveLength(INITIAL_INDICES.length);
    expect(next[0].price).toBeGreaterThan(INITIAL_INDICES[0].price);
  });

  test("MarketsPage renders gainers/losers/active cards, filters and sorts table", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <MarketsPage initialLoadDelayMs={0} />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Markets Overview" })).toBeVisible();
    expect(screen.getByLabelText("Top Gainers")).toBeVisible();
    expect(screen.getByLabelText("Top Losers")).toBeVisible();
    expect(screen.getByLabelText("Most Active")).toBeVisible();

    const search = screen.getByRole("searchbox", { name: "Search market instruments" });
    fireEvent.change(search, { target: { value: "TCS" } });
    expect(screen.getByText("Tata Consultancy Services")).toBeVisible();
    expect(screen.queryByText("Reliance Industries Ltd")).toBeNull();

    fireEvent.change(search, { target: { value: "" } });
    const symbolHeaderBtn = screen.getByRole("button", { name: "Symbol" });
    fireEvent.click(symbolHeaderBtn);
    expect(symbolHeaderBtn.closest("th")).toHaveAttribute("aria-sort", "ascending");
  });
});
