export function formatINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
}

export function changeClass(value) {
  const amount = typeof value === "number" ? value : Number.parseFloat(value);
  if (Number.isNaN(amount) || amount === 0) return "neutral";
  return amount < 0 ? "loss" : "profit";
}

export function summarizeHoldings(holdings = []) {
  const investment = holdings.reduce(
    (total, holding) => total + Number(holding.avg) * Number(holding.qty),
    0
  );
  const currentValue = holdings.reduce(
    (total, holding) => total + Number(holding.price) * Number(holding.qty),
    0
  );
  const pnl = currentValue - investment;

  return {
    count: holdings.length,
    investment,
    currentValue,
    pnl,
    pnlPercent: investment ? (pnl / investment) * 100 : 0,
  };
}
