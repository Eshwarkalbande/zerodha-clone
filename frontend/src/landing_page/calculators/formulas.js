/**
 * Pure financial & brokerage calculation formulas for the educational demo.
 * All figures are illustrative demo calculations, not official broker quotes.
 */

export function clampNumber(value, min, max, fallback = min) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  if (num < min) return min;
  if (num > max) return max;
  return num;
}

export function round2(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

const BROKERAGE_RULES = {
  delivery: {
    label: "Equity delivery",
    brokerage: () => 0,
    stt: (buyVal, sellVal) => 0.001 * (buyVal + sellVal),
    exchangeRate: 0.0000297,
    stampRate: 0.00015,
  },
  intraday: {
    label: "Equity intraday",
    brokerage: (buyVal, sellVal) => {
      const buyBrok = buyVal > 0 ? Math.min(20, buyVal * 0.0003) : 0;
      const sellBrok = sellVal > 0 ? Math.min(20, sellVal * 0.0003) : 0;
      return buyBrok + sellBrok;
    },
    stt: (_buyVal, sellVal) => 0.00025 * sellVal,
    exchangeRate: 0.0000297,
    stampRate: 0.00003,
  },
  fo: {
    label: "F&O",
    brokerage: (buyVal, sellVal) => (buyVal > 0 ? 20 : 0) + (sellVal > 0 ? 20 : 0),
    stt: (_buyVal, sellVal) => 0.0002 * sellVal,
    exchangeRate: 0.0000173,
    stampRate: 0.00002,
  },
};

/**
 * Calculates illustrative brokerage, statutory charges, and net P&L.
 *
 * @param {object} params
 * @param {number} params.buyPrice
 * @param {number} params.sellPrice
 * @param {number} params.quantity
 * @param {"delivery"|"intraday"|"fo"} [params.segment="delivery"]
 */
export function calculateBrokerage({
  buyPrice,
  sellPrice,
  quantity,
  segment = "delivery",
}) {
  const safeBuy = clampNumber(buyPrice, 0, 10000000, 0);
  const safeSell = clampNumber(sellPrice, 0, 10000000, 0);
  const safeQty = Math.floor(clampNumber(quantity, 0, 10000000, 0));
  const rule = BROKERAGE_RULES[segment] || BROKERAGE_RULES.delivery;

  const buyValue = safeBuy * safeQty;
  const sellValue = safeSell * safeQty;
  const turnover = buyValue + sellValue;

  const brokerage = round2(rule.brokerage(buyValue, sellValue));
  const stt = round2(rule.stt(buyValue, sellValue));
  const exchangeCharges = round2(turnover * rule.exchangeRate);
  const sebiCharges = round2(turnover * 0.000001);
  const stampDuty = round2(buyValue * rule.stampRate);
  const gst = round2((brokerage + exchangeCharges + sebiCharges) * 0.18);

  const totalCharges = round2(
    brokerage + stt + exchangeCharges + sebiCharges + stampDuty + gst
  );
  const grossPnL = round2(sellValue - buyValue);
  const netPnL = round2(grossPnL - totalCharges);
  const breakevenPoints = safeQty > 0 ? round2(totalCharges / safeQty) : 0;

  return {
    segmentLabel: rule.label,
    turnover: round2(turnover),
    brokerage,
    stt,
    exchangeCharges,
    sebiCharges,
    stampDuty,
    gst,
    totalCharges,
    grossPnL,
    netPnL,
    breakevenPoints,
  };
}

/**
 * Calculates SIP future value using monthly compounding with beginning-of-period deposits.
 *
 * @param {object} params
 * @param {number} params.monthlyAmount
 * @param {number} params.annualReturnRate
 * @param {number} params.years
 */
export function calculateSIP({ monthlyAmount, annualReturnRate, years }) {
  const safeMonthly = clampNumber(monthlyAmount, 0, 10000000, 0);
  const safeRate = clampNumber(annualReturnRate, 0, 50, 0);
  const safeYears = clampNumber(years, 1, 50, 1);

  const months = Math.round(safeYears * 12);
  const monthlyRate = safeRate / 12 / 100;
  const investedAmount = round2(safeMonthly * months);

  let totalValue = investedAmount;
  if (monthlyRate > 0) {
    totalValue = round2(
      safeMonthly *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate)
    );
  }
  const estimatedReturns = round2(Math.max(0, totalValue - investedAmount));

  return {
    investedAmount,
    estimatedReturns,
    totalValue,
    months,
  };
}

/**
 * Calculates lumpsum compound growth: FV = P * (1 + r)^t.
 *
 * @param {object} params
 * @param {number} params.amount
 * @param {number} params.annualReturnRate
 * @param {number} params.years
 */
export function calculateLumpsum({ amount, annualReturnRate, years }) {
  const safeAmount = clampNumber(amount, 0, 1000000000, 0);
  const safeRate = clampNumber(annualReturnRate, 0, 50, 0);
  const safeYears = clampNumber(years, 1, 50, 1);

  const futureValue = round2(
    safeAmount * Math.pow(1 + safeRate / 100, safeYears)
  );
  const estimatedReturns = round2(Math.max(0, futureValue - safeAmount));

  return {
    investedAmount: round2(safeAmount),
    estimatedReturns,
    futureValue,
  };
}

/**
 * Calculates required margin for a given order value and margin percentage.
 *
 * @param {object} params
 * @param {number} params.price
 * @param {number} params.quantity
 * @param {number} params.marginPercent
 */
export function calculateMargin({ price, quantity, marginPercent }) {
  const safePrice = clampNumber(price, 0, 10000000, 0);
  const safeQty = Math.floor(clampNumber(quantity, 0, 10000000, 0));
  const safeMarginPct = clampNumber(marginPercent, 1, 100, 20);

  const totalOrderValue = round2(safePrice * safeQty);
  const requiredMargin = round2(totalOrderValue * (safeMarginPct / 100));
  const leverage = round2(100 / safeMarginPct);

  return {
    totalOrderValue,
    requiredMargin,
    marginPercent: safeMarginPct,
    leverage,
  };
}
