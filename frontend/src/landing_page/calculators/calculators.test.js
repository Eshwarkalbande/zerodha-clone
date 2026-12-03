import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import {
  calculateBrokerage,
  calculateLumpsum,
  calculateMargin,
  calculateSIP,
} from "./formulas";
import CalculatorsPage from "./CalculatorsPage";

describe("calculator formulas", () => {
  test("calculates equity delivery brokerage with zero brokerage and statutory charges", () => {
    const result = calculateBrokerage({
      buyPrice: 1000,
      sellPrice: 1100,
      quantity: 10,
      segment: "delivery",
    });

    expect(result.turnover).toBe(21000);
    expect(result.brokerage).toBe(0);
    expect(result.stt).toBe(21);
    expect(result.stampDuty).toBe(1.5);
    expect(result.grossPnL).toBe(1000);
    expect(result.netPnL).toBeLessThan(1000);
    expect(result.netPnL).toBeCloseTo(1000 - result.totalCharges, 2);
  });

  test("caps intraday brokerage at ₹20 per side", () => {
    const result = calculateBrokerage({
      buyPrice: 1000,
      sellPrice: 1020,
      quantity: 100,
      segment: "intraday",
    });

    expect(result.brokerage).toBe(40);
    expect(result.stt).toBeCloseTo(25.5, 2);
  });

  test("calculates F&O flat ₹20 per side brokerage", () => {
    const result = calculateBrokerage({
      buyPrice: 100,
      sellPrice: 120,
      quantity: 50,
      segment: "fo",
    });

    expect(result.brokerage).toBe(40);
    expect(result.netPnL).toBeCloseTo(1000 - result.totalCharges, 2);
  });

  test("calculates SIP and Lumpsum compounding without NaN", () => {
    const sip = calculateSIP({ monthlyAmount: 10000, annualReturnRate: 12, years: 10 });
    expect(sip.investedAmount).toBe(1200000);
    expect(sip.totalValue).toBeGreaterThan(2200000);
    expect(sip.estimatedReturns).toBeCloseTo(sip.totalValue - sip.investedAmount, 2);

    const zeroRateSip = calculateSIP({ monthlyAmount: 5000, annualReturnRate: 0, years: 2 });
    expect(zeroRateSip.totalValue).toBe(120000);

    const lumpsum = calculateLumpsum({ amount: 100000, annualReturnRate: 12, years: 10 });
    expect(lumpsum.futureValue).toBeCloseTo(310584.82, 1);

    const margin = calculateMargin({ price: 500, quantity: 100, marginPercent: 20 });
    expect(margin.totalOrderValue).toBe(50000);
    expect(margin.requiredMargin).toBe(10000);
    expect(margin.leverage).toBe(5);
  });

  test("guards invalid or negative inputs safely", () => {
    const bad = calculateBrokerage({
      buyPrice: -100,
      sellPrice: Number.NaN,
      quantity: -5,
      segment: "delivery",
    });
    expect(bad.turnover).toBe(0);
    expect(bad.netPnL).toBe(0);
  });
});

describe("CalculatorsPage UI", () => {
  test("switches between Brokerage, SIP, Lumpsum, and Margin tabs", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <CalculatorsPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Financial Calculators" })).toBeVisible();
    expect(screen.getByTestId("brokerage-net-pnl")).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "SIP" }));
    expect(screen.getByTestId("sip-total-value")).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "Lumpsum" }));
    expect(screen.getByTestId("lumpsum-future-value")).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "Margin" }));
    expect(screen.getByTestId("margin-required")).toBeVisible();
  });
});
