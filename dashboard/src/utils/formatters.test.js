import { changeClass, formatINR, summarizeHoldings } from "./formatters";

test("formats Indian currency and derives change classes from signs", () => {
  expect(formatINR(123456.78)).toBe("₹1,23,456.78");
  expect(changeClass("+1.25%")).toBe("profit");
  expect(changeClass("-0.4%")).toBe("loss");
  expect(changeClass(0)).toBe("neutral");
});

test("summarizes holdings from their quantities and prices", () => {
  expect(
    summarizeHoldings([
      { qty: 2, avg: 10, price: 12 },
      { qty: 1, avg: 8, price: 7 },
    ])
  ).toEqual({
    count: 2,
    investment: 28,
    currentValue: 31,
    pnl: 3,
    pnlPercent: (3 / 28) * 100,
  });
});
