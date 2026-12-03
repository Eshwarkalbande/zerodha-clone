/**
 * Original educational articles for the Learn section.
 * Written specifically for this demo; not copied from external sources.
 */

export const LEARN_CATEGORIES = [
  "All",
  "Basics",
  "Technical",
  "Risk & Orders",
  "Mutual Funds",
];

export const LEARN_ARTICLES = [
  {
    slug: "how-stock-exchanges-match-orders",
    title: "How Stock Exchanges Match Buy and Sell Orders",
    summary:
      "Understand order books, bid-ask spreads, and price-time priority in modern electronic exchanges.",
    readTimeMinutes: 4,
    level: "Beginner",
    category: "Basics",
    iconImage: "/media/images/learn-order-book.png",
    gradient: "linear-gradient(135deg, #ff5722 0%, #ff8a65 100%)",
    sections: [
      {
        heading: "Inside the central order book",
        body: "An exchange acts as a neutral marketplace where buy orders (bids) and sell orders (asks) are queued by price and arrival time. The highest bid and lowest ask form the top of the book.",
      },
      {
        heading: "Market vs. limit execution",
        body: "A market order accepts the best available price right away, trading price certainty for speed. A limit order specifies the maximum buy price or minimum sell price you will accept, waiting in the queue until matched.",
      },
      {
        heading: "Why liquidity matters",
        body: "Stocks with many active buyers and sellers tend to have tight bid-ask spreads, reducing hidden slippage when entering or exiting a simulated position.",
      },
    ],
  },
  {
    slug: "reading-candlestick-charts",
    title: "Reading Candlestick Charts Without the Noise",
    summary:
      "Decode open, high, low, and close values across timeframes to spot trend structure clearly.",
    readTimeMinutes: 5,
    level: "Beginner",
    category: "Technical",
    iconImage: "/media/images/learn-candlesticks.png",
    gradient: "linear-gradient(135deg, #1c1c1e 0%, #3a3a42 100%)",
    sections: [
      {
        heading: "Anatomy of a single candle",
        body: "Each candlestick compresses four prices from one interval: open, high, low, and close. A filled body shows where price opened and closed, while upper and lower wicks trace the session extremes.",
      },
      {
        heading: "Context over isolated patterns",
        body: "A single long wick means little on its own. Traders examine whether candles form near prior support zones, breakouts, or rising volume before drawing conclusions.",
      },
      {
        heading: "Choosing a timeframe",
        body: "Higher timeframes like daily or weekly candles filter out intraday randomness, making structural support and resistance levels easier to inspect.",
      },
    ],
  },
  {
    slug: "position-sizing-and-risk-limits",
    title: "Position Sizing and Setting Stop-Loss Limits",
    summary:
      "Learn why capping loss per trade protects portfolio longevity far better than chasing high win rates.",
    readTimeMinutes: 5,
    level: "Intermediate",
    category: "Risk & Orders",
    iconImage: "/media/images/learn-risk-limits.png",
    gradient: "linear-gradient(135deg, #e64a19 0%, #c62828 100%)",
    sections: [
      {
        heading: "The 1%–2% risk rule",
        body: "Instead of picking share quantities arbitrarily, define the maximum capital you are willing to lose if a thesis fails—often 1% to 2% of total equity—and divide that by the distance to your stop level.",
      },
      {
        heading: "Stop-loss order mechanics",
        body: "A stop-loss triggers an exit order once price crosses a predefined threshold. Keep buffers realistic so routine price fluctuations do not exit a trade prematurely.",
      },
      {
        heading: "Asymmetry of drawdowns",
        body: "A 10% loss requires an 11.1% gain to recover, whereas a 50% drawdown requires a 100% gain. Protecting downside preserves compounding power.",
      },
    ],
  },
  {
    slug: "sip-vs-lumpsum-compounding",
    title: "SIP vs. Lumpsum: How Compounding Behaves",
    summary:
      "Compare steady monthly investing with one-time allocation across volatile and trending markets.",
    readTimeMinutes: 4,
    level: "Beginner",
    category: "Mutual Funds",
    iconImage: "/media/images/learn-compounding.png",
    gradient: "linear-gradient(135deg, #0e9f6e 0%, #057a55 100%)",
    sections: [
      {
        heading: "Rupee-cost averaging in SIPs",
        body: "A Systematic Investment Plan invests a fixed sum at regular intervals. You buy more units when net asset values dip and fewer when prices rise, smoothing your average entry cost.",
      },
      {
        heading: "When lumpsum shines",
        body: "Deploying capital upfront puts 100% of the principal to work immediately. Over rising multi-year horizons, earlier time in the market often outpaces staggered entry.",
      },
      {
        heading: "Matching method to cash flow",
        body: "Salaried savers naturally align with monthly SIPs, while windfalls can be split across tranches if short-term volatility is a concern.",
      },
    ],
  },
  {
    slug: "understanding-pe-and-valuation",
    title: "Understanding P/E Ratio and Market Capitalization",
    summary:
      "Put stock prices in perspective using earnings multiples, sector peers, and company size.",
    readTimeMinutes: 4,
    level: "Beginner",
    category: "Basics",
    iconImage: "/media/images/learn-valuation.png",
    gradient: "linear-gradient(135deg, #2d3748 0%, #ff5722 100%)",
    sections: [
      {
        heading: "Price alone tells you nothing",
        body: "A ₹500 stock can be more expensive than a ₹4,000 stock if it generates far less profit per share. Market capitalization (share price times total shares) measures total company value.",
      },
      {
        heading: "Interpreting Price-to-Earnings",
        body: "The P/E ratio divides share price by earnings per share. High-growth sectors frequently trade at higher P/E multiples than mature, capital-intensive businesses.",
      },
      {
        heading: "Compare peers, not unrelated industries",
        body: "Always benchmark valuation ratios against companies in the same sector and check whether earnings growth supports the multiple.",
      },
    ],
  },
  {
    slug: "margin-and-leverage-explained",
    title: "Margin, Leverage, and Why Exposure Cuts Both Ways",
    summary:
      "See how collateral requirements amplify returns—and losses—when trading leveraged instruments.",
    readTimeMinutes: 5,
    level: "Intermediate",
    category: "Risk & Orders",
    iconImage: "/media/images/learn-leverage.png",
    gradient: "linear-gradient(135deg, #b91c1c 0%, #ff5722 100%)",
    sections: [
      {
        heading: "What margin actually means",
        body: "Margin is the upfront collateral required to control a larger total position value. With a 20% margin requirement, ₹20,000 controls ₹1,00,000 of exposure (5x leverage).",
      },
      {
        heading: "Magnified swings",
        body: "At 5x leverage, a 4% favorable move adds 20% to your margin, while a 4% adverse move erases 20%. Larger moves can trigger margin calls.",
      },
      {
        heading: "Always size by total exposure",
        body: "Use our Margin Calculator to inspect full notional exposure before treating leverage as extra buying power.",
      },
    ],
  },
  {
    slug: "moving-averages-and-momentum",
    title: "Moving Averages and Trend Momentum Basics",
    summary:
      "Learn how 20-day and 50-day averages smooth daily price swings and highlight trend direction.",
    readTimeMinutes: 4,
    level: "Intermediate",
    category: "Technical",
    iconImage: "/media/images/learn-momentum.png",
    gradient: "linear-gradient(135deg, #374151 0%, #111827 100%)",
    sections: [
      {
        heading: "Simple vs. exponential averages",
        body: "A Simple Moving Average (SMA) weights every closing price equally across the lookback window, while an Exponential Moving Average (EMA) gives slightly more weight to recent sessions.",
      },
      {
        heading: "Lagging by design",
        body: "Moving averages confirm trends after price starts moving rather than predicting tops or bottoms. In sideways markets, crossovers can produce false whipsaws.",
      },
      {
        heading: "Dynamic support zones",
        body: "During steady uptrends, pullbacks often pause near widely watched averages before buyers step back in.",
      },
    ],
  },
  {
    slug: "expense-ratios-and-index-funds",
    title: "Expense Ratios, Direct Plans, and Index Tracking",
    summary:
      "Why small annual fee differences compound meaningfully over 10- to 20-year investing horizons.",
    readTimeMinutes: 3,
    level: "Beginner",
    category: "Mutual Funds",
    iconImage: "/media/images/learn-expense-ratios.png",
    gradient: "linear-gradient(135deg, #047857 0%, #10b981 100%)",
    sections: [
      {
        heading: "What an expense ratio covers",
        body: "Mutual funds deduct a small annual percentage from fund assets to cover management and administration costs. Even a 0.8% difference compounds substantially over two decades.",
      },
      {
        heading: "Tracking broad benchmarks",
        body: "Index funds aim to replicate benchmarks such as NIFTY 50 at minimal cost rather than attempting to outpick the market.",
      },
      {
        heading: "Check tracking error",
        body: "Lower tracking error indicates the fund closely mirrors its underlying index return after expenses.",
      },
    ],
  },
];
