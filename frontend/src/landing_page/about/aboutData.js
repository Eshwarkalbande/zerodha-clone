export const GITHUB_PROFILE_URL = "https://github.com/Eshwarkalbande";
export const LINKEDIN_PLACEHOLDER_URL = "https://www.linkedin.com/in/eshwar-kalbande";

export const ABOUT_STATS = [
  {
    id: "pages",
    target: 6,
    suffix: "",
    label: "Core Dashboard Views",
    detail: "Summary, Watchlist/Orders, Holdings, Positions, Funds, and Apps",
  },
  {
    id: "components",
    target: 56,
    suffix: "+",
    label: "UI Components",
    detail: "Modular React views across the landing site and dashboard",
  },
  {
    id: "watchlist",
    target: 9,
    suffix: "",
    label: "Real-time style Watchlist",
    detail: "Live-ticking sample instruments with search and quick Buy/Sell",
  },
  {
    id: "responsive",
    target: 100,
    suffix: "%",
    label: "Responsive Layout",
    detail: "Adapts cleanly across desktop, tablet, and mobile screens",
  },
];

export const WHATS_INSIDE_FEATURES = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: "/media/images/about-dashboard.png",
    route: "/",
    summary: "At-a-glance portfolio metrics and account margin overview.",
    detail:
      "Displays equity margin, holdings P&L, current portfolio value, and total investment in clean metric cards with quick navigation links.",
  },
  {
    id: "watchlist",
    title: "Watchlist",
    icon: "/media/images/about-watchlist.png",
    route: "/",
    summary: "Searchable 9-stock list with simulated ticks and quick actions.",
    detail:
      "Filter sample instruments in real time, inspect price movement pills and a doughnut mix chart, or launch Buy/Sell order modals directly.",
  },
  {
    id: "orders",
    title: "Orders",
    icon: "/media/images/about-orders.png",
    route: "/orders",
    summary: "Review simulated buy and sell orders placed in the demo.",
    detail:
      "Lists sample orders persisted through the Express API with quantity, execution price, order type, and clean empty-state handling.",
  },
  {
    id: "holdings",
    title: "Holdings",
    icon: "/media/images/about-holdings.png",
    route: "/holdings",
    summary: "Track long-term sample equity positions and P&L breakdown.",
    detail:
      "Summarizes total investment, current value, and net profit/loss alongside a stock-level table and Chart.js vertical distribution graph.",
  },
  {
    id: "positions",
    title: "Positions",
    icon: "/media/images/about-positions.png",
    route: "/positions",
    summary: "Inspect active intraday-style sample trades and mark-to-market.",
    detail:
      "Shows product tags, buy/sell averages, last traded prices, and live-style P&L pills for simulated open positions.",
  },
  {
    id: "funds",
    title: "Funds",
    icon: "/media/images/about-funds.png",
    route: "/funds",
    summary: "View simulated available margin, used margin, and balances.",
    detail:
      "Breaks down opening balance, pay-in, collateral, and margin utilization using structured sample data without any real money movement.",
  },
];

export const TECH_STACK_TABS = [
  {
    id: "frontend",
    label: "Frontend",
    why: "Chosen for modular component architecture, smooth client-side navigation, responsive grids, and interactive portfolio charts.",
    items: [
      { name: "React 18", role: "Component UI & state" },
      { name: "React Router", role: "Client-side routing" },
      { name: "Bootstrap 5", role: "Responsive grid & layout" },
      { name: "Material UI", role: "Dashboard UI primitives" },
      { name: "Chart.js", role: "Holdings & mix charts" },
      { name: "Axios", role: "API HTTP client" },
      { name: "Font Awesome", role: "UI navigation icons" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    why: "Chosen for a lightweight, fast REST API with clean environment config, cross-origin support, and token-based demo auth.",
    items: [
      { name: "Node.js", role: "JavaScript API runtime" },
      { name: "Express", role: "REST endpoints & routing" },
      { name: "CORS", role: "Cross-app API access" },
      { name: "dotenv", role: "Environment config" },
      { name: "bcryptjs", role: "Password hashing" },
      { name: "jsonwebtoken", role: "Signed session tokens" },
    ],
  },
  {
    id: "database",
    label: "Database",
    why: "Chosen for flexible JSON-like document storage and schema-validated models for holdings, positions, orders, and demo users.",
    items: [
      { name: "MongoDB", role: "Document persistence" },
      { name: "Mongoose", role: "Schemas & ODM queries" },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Sign up or log in",
    description:
      "Create a demo profile or log in to start a session backed by Express and MongoDB.",
  },
  {
    step: "02",
    title: "Explore the Watchlist",
    description:
      "Browse 9 sample instruments, filter symbols, and inspect simulated price changes in the sidebar.",
  },
  {
    step: "03",
    title: "Place a sample order",
    description:
      "Open the Buy/Sell action window, enter quantity and price, and submit a simulated order.",
  },
  {
    step: "04",
    title: "Track Holdings & Positions",
    description:
      "Switch across Dashboard, Orders, Holdings, Positions, and Funds to review updated sample totals.",
  },
];

export const ABOUT_FAQS = [
  {
    id: "real-trading",
    question: "Is this real trading or connected to a stock exchange?",
    answer:
      "No. Everything in this application uses simulated sample data for educational purposes. No real trades are placed and no money is transferred.",
  },
  {
    id: "tech-used",
    question: "Which technologies are used to build this project?",
    answer:
      "The frontend and dashboard use React 18, React Router, Bootstrap, Material UI, Chart.js, and Axios, while the backend uses Node.js, Express, bcryptjs, JWT, and MongoDB with Mongoose.",
  },
  {
    id: "source-code",
    question: "Where can I view the source code?",
    answer:
      "The source code is maintained on GitHub by Eshwar Kalbande (github.com/Eshwarkalbande) across the frontend, dashboard, and backend workspaces.",
  },
  {
    id: "account-needed",
    question: "Do I need a real brokerage account to try the demo?",
    answer:
      "No brokerage account is needed. You can explore the landing site immediately or create a demo profile in seconds to test orders and portfolio screens.",
  },
  {
    id: "affiliation",
    question: "Is this project affiliated with Zerodha?",
    answer:
      "No. This is an independent educational clone built to study modern brokerage UX patterns and full-stack web architecture.",
  },
];
