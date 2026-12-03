# Educational Brokerage Interface

A recruiter-ready educational clone demonstrating a landing site, a simulated brokerage dashboard, and a small Express/MongoDB API. It is not affiliated with Zerodha, does not provide financial services, and does not place real trades or move money. All balances and market values are sample data.

## Applications

| App | Local URL | Purpose |
| --- | --- | --- |
| Landing site | http://localhost:3000 | Product, pricing, support, and demo-profile signup pages |
| Dashboard | http://localhost:3001 | Sample portfolio, holdings, positions, orders, and funds views |
| Backend | http://localhost:3002 | JSON API and demo signup/order persistence |

Each app has its own dependencies. Run these commands in separate terminals:

```text
cd backend
npm install
npm start

cd dashboard
npm install
npm start

cd frontend
npm install
npm start
```

Create local `.env` files from the checked-in `.env.example` files before starting. Start MongoDB first; backend setup details are in [backend/.env.example](./backend/.env.example). To load sample holdings and positions, run `npm run seed` from `backend` after configuring MongoDB. Signup and order records are stored in the database; no authentication is implemented, so this is not suitable for real accounts or production trading.

The backend exposes `GET /` and `GET /health` for service checks; holdings and positions are available at `/allHoldings` and `/allPositions`; orders use `GET /allOrders` and `POST /newOrder`; demo signup uses `POST /api/signup`. The health route reports process availability, not MongoDB readiness.

## Features

- **Financial Calculators (`/calculators`)**: Interactive Brokerage (Equity delivery, Intraday, F&O), SIP (with SVG breakdown), Lumpsum, and Margin calculators with synced sliders and unit-tested formulas.
- **Live Market Ticker & Markets (`/markets`)**: Simulated random-walk index/stock ticker below the navbar (pauses on hover/focus) plus a dedicated Markets page with Top Gainers, Top Losers, Most Active cards, search, and sortable table.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Keyboard-accessible quick search modal across Pages, Stocks, Support topics, and App actions with recent searches persisted in `localStorage`.
- **Learn Academy (`/learn`, `/learn/:slug`)**: 8 original educational guides with category filters, reading progress bar, per-user completion tracking in `localStorage`, and a completion progress ring.
- **Notifications Bell**: Logged-in navbar notifications dropdown with unread count badge, mark-as-read / mark-all-read, and empty state.
- **Side-by-Side Compare (`/compare`)**: Compare 2–3 demo stocks or illustrative brokerage plans with a sticky first column and green best-value cell highlights.
- **Product Mega-Menu & Micro-Interactions**: Hover/focus/tap Product dropdown, light/dark mode tokens, scroll-reveal animations, count-up metrics, and full `prefers-reduced-motion` support.

### Screenshots (Placeholders)

| View | Screenshot Placeholder |
| --- | --- |
| Home & Live Market Ticker | `![Home & Ticker](docs/screenshots/home-ticker.png)` |
| Financial Calculators | `![Calculators](docs/screenshots/calculators.png)` |
| Markets & Command Palette | `![Markets & Search](docs/screenshots/markets-search.png)` |
| Learn Academy & Compare | `![Learn & Compare](docs/screenshots/learn-compare.png)` |

## Development and verification

```text
# In each app directory:
npm test -- --watchAll=false
npm run build

# Backend:
npm test
```

The API integration checks exercise successful persistence only when a local MongoDB URL is configured and reachable. See [frontend/README.md](./frontend/README.md) for landing-site details and [DEPLOY.md](./DEPLOY.md) for deployment guidance.

## Design and external links

External resources open in a new tab with `noopener noreferrer` and a visible-to-assistive-technology external-link label. Destinations used by the landing pages:

| Link label | Destination |
| --- | --- |
| Referral programme / Homepage | [zerodha.com](https://zerodha.com/) |
| Careers | [zerodha.com/careers](https://zerodha.com/careers/) |
| Press & media | [zerodha.com/media](https://zerodha.com/media/) |
| Z-Connect blog | [zerodha.com/z-connect](https://zerodha.com/z-connect/) |
| Downloads & resources | [zerodha.com/download](https://zerodha.com/download/) |
| 60 day challenge | [zerodha.com/60-day-challenge](https://zerodha.com/60-day-challenge/) |
| Zerodha.tech | [zerodha.tech](https://zerodha.tech/) |
| Rainmatter | [rainmatter.com](https://rainmatter.com/) |
| Varsity resource | [zerodha.com/varsity](https://zerodha.com/varsity/) |
| TradingQ&A resource | [tradingqna.com](https://tradingqna.com/) |
| Twitter | [x.com/Nithin0dha](https://x.com/Nithin0dha) |
| Dashboard demo | The configured dashboard URL; defaults to `http://localhost:3001` in development |
| Demo funds | The configured dashboard URL with the `/funds` path |

The Team page intentionally retains its existing real-person card as requested. This is a portfolio demonstration and not an official company site.

## Image asset inventory

Image files are intentionally unchanged. The table maps the existing frontend image assets to their current usage; “Not rendered” entries remain in the repository but are no longer displayed.

| Asset | Current page/component |
| --- | --- |
| `appstoreBadge.svg`, `googlePlayBadge.svg` | Product page, `LeftSection` (visual badges only) |
| `coin.png`, `kite.png`, `varsity.png` | Product page, `LeftSection` |
| `console.png`, `kiteconnect.png` | Product page, `RightSection` |
| `ecosystem.png` | Home page, `Stats` |
| `education.svg` | Home page, `Education` |
| `homeHero.png` | Home page, `Hero` |
| `intradayTrades.svg`, `pricingEquity.svg` | Pricing page, `Hero` |
| `logo.svg` | Landing-page `Navbar` and `Footer` |
| `nithinKamath.jpg` | About page, `Team` |
| `smallcaseLogo.png` | Product page, `Universe` (shown once) |
| `largestBroker.svg`, `pressLogos.png` | Not rendered |
| `dashboard/public/logo.svg` | Dashboard navigation mark and favicon |
| `dashboard/public/logo.png` | Not referenced by current dashboard code |
| `frontend/public/favicon.svg` | Landing-page favicon |

## Screenshot checklist

See [docs/screenshots/README.md](./docs/screenshots/README.md) for suggested captures. Keep captures out of source unless they are specifically intended as project documentation.
