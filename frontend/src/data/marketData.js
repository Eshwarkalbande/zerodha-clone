/**
 * Simulated market indices and stock data for educational demo purposes only.
 * Not real-time or real market prices.
 */

export const INITIAL_INDICES = [
  {
    symbol: "NIFTY 50",
    name: "Nifty 50 Index",
    price: 24318.45,
    change: 142.3,
    changePct: 0.59,
    isIndex: true,
  },
  {
    symbol: "SENSEX",
    name: "BSE Sensex",
    price: 79842.1,
    change: 418.65,
    changePct: 0.53,
    isIndex: true,
  },
  {
    symbol: "BANK NIFTY",
    name: "Nifty Bank Index",
    price: 51924.8,
    change: -118.4,
    changePct: -0.23,
    isIndex: true,
  },
];

export const INITIAL_STOCKS = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    sector: "Energy",
    price: 2948.5,
    change: 34.2,
    changePct: 1.17,
    volume: 6842100,
    high52w: 3217.9,
    low52w: 2220.3,
    marketCapCr: 1994820,
    pe: 28.4,
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    sector: "IT Services",
    price: 4126.75,
    change: 58.9,
    changePct: 1.45,
    volume: 2418900,
    high52w: 4592.25,
    low52w: 3591.5,
    marketCapCr: 1493210,
    pe: 31.2,
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    sector: "Banking",
    price: 1684.3,
    change: -19.6,
    changePct: -1.15,
    volume: 11420500,
    high52w: 1794.0,
    low52w: 1363.55,
    marketCapCr: 1281450,
    pe: 19.6,
  },
  {
    symbol: "INFY",
    name: "Infosys Ltd",
    sector: "IT Services",
    price: 1872.4,
    change: 29.85,
    changePct: 1.62,
    volume: 5910200,
    high52w: 1991.45,
    low52w: 1358.35,
    marketCapCr: 777640,
    pe: 27.8,
  },
  {
    symbol: "ICICIBANK",
    name: "ICICI Bank Ltd",
    sector: "Banking",
    price: 1278.9,
    change: 14.1,
    changePct: 1.11,
    volume: 9280400,
    high52w: 1362.35,
    low52w: 985.5,
    marketCapCr: 901230,
    pe: 18.9,
  },
  {
    symbol: "TATAMOTORS",
    name: "Tata Motors Ltd",
    sector: "Auto",
    price: 912.6,
    change: -22.45,
    changePct: -2.4,
    volume: 14350600,
    high52w: 1179.0,
    low52w: 678.2,
    marketCapCr: 335910,
    pe: 11.4,
  },
  {
    symbol: "BHARTIARTL",
    name: "Bharti Airtel Ltd",
    sector: "Telecom",
    price: 1618.2,
    change: 41.3,
    changePct: 2.62,
    volume: 4982100,
    high52w: 1779.0,
    low52w: 982.4,
    marketCapCr: 921480,
    pe: 54.1,
  },
  {
    symbol: "ITC",
    name: "ITC Ltd",
    sector: "FMCG",
    price: 486.15,
    change: -4.15,
    changePct: -0.85,
    volume: 12740800,
    high52w: 528.5,
    low52w: 399.35,
    marketCapCr: 608410,
    pe: 29.3,
  },
  {
    symbol: "SBIN",
    name: "State Bank of India",
    sector: "Banking",
    price: 824.7,
    change: 15.8,
    changePct: 1.95,
    volume: 15610300,
    high52w: 912.0,
    low52w: 555.15,
    marketCapCr: 736120,
    pe: 10.8,
  },
  {
    symbol: "ASIANPAINT",
    name: "Asian Paints Ltd",
    sector: "Consumer",
    price: 2684.0,
    change: -48.5,
    changePct: -1.78,
    volume: 1842300,
    high52w: 3422.95,
    low52w: 2425.0,
    marketCapCr: 257480,
    pe: 48.2,
  },
];

export const INITIAL_TICKER_ITEMS = [...INITIAL_INDICES, ...INITIAL_STOCKS.slice(0, 8)];

/**
 * Applies a small simulated random walk to a list of market instruments.
 * Pure helper so it is deterministic when supplied a custom rng.
 *
 * @param {Array} items
 * @param {function(): number} [rng=Math.random]
 * @returns {Array}
 */
export function applyRandomWalk(items, rng = Math.random) {
  return items.map((item) => {
    const deltaPct = (rng() - 0.49) * 0.4; // approx -0.2% to +0.2%
    const nextPrice = Math.max(1, Number((item.price * (1 + deltaPct / 100)).toFixed(2)));
    const priceDiff = Number((nextPrice - item.price).toFixed(2));
    const nextChange = Number((item.change + priceDiff).toFixed(2));
    const prevClose = nextPrice - nextChange;
    const nextChangePct =
      prevClose > 0 ? Number(((nextChange / prevClose) * 100).toFixed(2)) : item.changePct;

    return {
      ...item,
      price: nextPrice,
      change: nextChange,
      changePct: nextChangePct,
    };
  });
}
