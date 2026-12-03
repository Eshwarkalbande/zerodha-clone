import React, { useMemo, useState } from "react";
import { INITIAL_STOCKS } from "../../data/marketData";
import Reveal from "../Reveal";

const PLAN_ITEMS = [
  {
    id: "delivery",
    name: "Equity Delivery",
    brokerage: "₹0 (Free)",
    brokerageBest: true,
    stt: "0.1% on buy & sell",
    txnCharge: "NSE 0.00297%",
    gst: "18% on (brokerage + txn)",
    sebi: "₹10 / crore",
    stampDuty: "0.015% on buy side",
    stampBest: false,
    bestFor: "Long-term investors",
  },
  {
    id: "intraday",
    name: "Equity Intraday",
    brokerage: "0.03% or ₹20 / order",
    brokerageBest: false,
    stt: "0.025% on sell side",
    txnCharge: "NSE 0.00297%",
    gst: "18% on (brokerage + txn)",
    sebi: "₹10 / crore",
    stampDuty: "0.003% on buy side",
    stampBest: false,
    bestFor: "Day traders",
  },
  {
    id: "fo",
    name: "F&O (Futures & Options)",
    brokerage: "Flat ₹20 / executed order",
    brokerageBest: false,
    stt: "0.02% on sell side",
    txnCharge: "NSE 0.00173%",
    txnBest: true,
    gst: "18% on (brokerage + txn)",
    sebi: "₹10 / crore",
    stampDuty: "0.002% on buy side",
    stampBest: true,
    bestFor: "Hedging & derivatives",
  },
];

function ComparePage() {
  const [activeTab, setActiveTab] = useState("stocks");
  const [selectedSymbols, setSelectedSymbols] = useState([
    "RELIANCE",
    "TCS",
    "HDFCBANK",
  ]);
  const [selectedPlans, setSelectedPlans] = useState(["delivery", "intraday", "fo"]);

  const comparedStocks = useMemo(
    () =>
      selectedSymbols
        .filter(Boolean)
        .map((sym) => INITIAL_STOCKS.find((stock) => stock.symbol === sym))
        .filter(Boolean),
    [selectedSymbols]
  );

  const comparedPlans = useMemo(
    () =>
      selectedPlans
        .filter(Boolean)
        .map((id) => PLAN_ITEMS.find((plan) => plan.id === id))
        .filter(Boolean),
    [selectedPlans]
  );

  const updateStockSlot = (slotIdx, value) => {
    setSelectedSymbols((prev) => {
      const next = [...prev];
      next[slotIdx] = value;
      return next;
    });
  };

  const updatePlanSlot = (slotIdx, value) => {
    setSelectedPlans((prev) => {
      const next = [...prev];
      next[slotIdx] = value;
      return next;
    });
  };

  // Compute best values for stock comparison
  const bestChange = Math.max(...comparedStocks.map((s) => s.changePct));
  const bestMcap = Math.max(...comparedStocks.map((s) => s.marketCapCr));
  const bestPe = Math.min(...comparedStocks.map((s) => s.pe));
  const bestHigh = Math.max(...comparedStocks.map((s) => s.high52w));

  return (
    <main className="container py-5 page-fade-in">
      <Reveal className="mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge-chip mb-2">Side-by-side analysis</span>
            <h1 className="mb-1">Compare Stocks &amp; Plans</h1>
            <p className="text-muted mb-0">
              Evaluate 2–3 demo stocks or illustrative brokerage plans side by side. Best values are highlighted in green.
            </p>
          </div>
          <span className="demo-data-note">
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            Demo data, not real market prices
          </span>
        </div>
      </Reveal>

      <div className="mb-4" role="tablist" aria-label="Comparison categories">
        <div className="calc-tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "stocks"}
            className={`calc-tab-btn${activeTab === "stocks" ? " is-active" : ""}`}
            onClick={() => setActiveTab("stocks")}
          >
            Stocks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "plans"}
            className={`calc-tab-btn${activeTab === "plans" ? " is-active" : ""}`}
            onClick={() => setActiveTab("plans")}
          >
            Plans
          </button>
        </div>
      </div>

      {activeTab === "stocks" ? (
        <section className="feature-card p-4">
          <div className="row g-3 mb-4">
            {[0, 1, 2].map((slot) => (
              <div className="col-12 col-md-4" key={slot}>
                <label htmlFor={`compare-stock-${slot}`} className="form-label fw-semibold">
                  Stock {slot + 1}
                </label>
                <select
                  id={`compare-stock-${slot}`}
                  className="form-select"
                  value={selectedSymbols[slot]}
                  onChange={(e) => updateStockSlot(slot, e.target.value)}
                >
                  {slot === 2 && <option value="">None (compare 2)</option>}
                  {INITIAL_STOCKS.map((stock) => (
                    <option key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} — {stock.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="table-responsive compare-table-wrap">
            <table className="table align-middle mb-0 compare-table">
              <thead>
                <tr>
                  <th scope="col" className="compare-sticky-col">Metric</th>
                  {comparedStocks.map((stock, index) => (
                    <th scope="col" key={`${stock.symbol}-${index}`}>
                      <div className="fw-bold">{stock.symbol}</div>
                      <small className="text-muted fw-normal">{stock.name}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="compare-sticky-col">Price (₹)</th>
                  {comparedStocks.map((stock, idx) => (
                    <td key={`${stock.symbol}-price-${idx}`} className="fw-semibold">
                      ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Day Change</th>
                  {comparedStocks.map((stock, idx) => (
                    <td
                      key={`${stock.symbol}-chg-${idx}`}
                      className={stock.changePct === bestChange ? "compare-best-cell" : ""}
                    >
                      <span className={stock.changePct >= 0 ? "pill-profit" : "pill-loss"}>
                        {stock.changePct >= 0 ? "+" : ""}
                        {stock.changePct.toFixed(2)}%
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">52W High</th>
                  {comparedStocks.map((stock, idx) => (
                    <td
                      key={`${stock.symbol}-high-${idx}`}
                      className={stock.high52w === bestHigh ? "compare-best-cell" : ""}
                    >
                      ₹{stock.high52w.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">52W Low</th>
                  {comparedStocks.map((stock, idx) => (
                    <td key={`${stock.symbol}-low-${idx}`}>
                      ₹{stock.low52w.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Market Cap</th>
                  {comparedStocks.map((stock, idx) => (
                    <td
                      key={`${stock.symbol}-mcap-${idx}`}
                      className={stock.marketCapCr === bestMcap ? "compare-best-cell" : ""}
                    >
                      ₹{(stock.marketCapCr / 1000).toFixed(1)}k Cr
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">P/E Ratio (Lower = Value)</th>
                  {comparedStocks.map((stock, idx) => (
                    <td
                      key={`${stock.symbol}-pe-${idx}`}
                      className={stock.pe === bestPe ? "compare-best-cell" : ""}
                    >
                      {stock.pe.toFixed(1)}x
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Sector</th>
                  {comparedStocks.map((stock, idx) => (
                    <td key={`${stock.symbol}-sec-${idx}`}>
                      <span className="badge-chip">{stock.sector}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="feature-card p-4">
          <div className="row g-3 mb-4">
            {[0, 1, 2].map((slot) => (
              <div className="col-12 col-md-4" key={slot}>
                <label htmlFor={`compare-plan-${slot}`} className="form-label fw-semibold">
                  Plan {slot + 1}
                </label>
                <select
                  id={`compare-plan-${slot}`}
                  className="form-select"
                  value={selectedPlans[slot]}
                  onChange={(e) => updatePlanSlot(slot, e.target.value)}
                >
                  {slot === 2 && <option value="">None (compare 2)</option>}
                  {PLAN_ITEMS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="table-responsive compare-table-wrap">
            <table className="table align-middle mb-0 compare-table">
              <thead>
                <tr>
                  <th scope="col" className="compare-sticky-col">Charge Component</th>
                  {comparedPlans.map((plan, idx) => (
                    <th scope="col" key={`${plan.id}-${idx}`}>
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="compare-sticky-col">Brokerage</th>
                  {comparedPlans.map((plan, idx) => (
                    <td
                      key={`${plan.id}-brok-${idx}`}
                      className={plan.brokerageBest ? "compare-best-cell" : ""}
                    >
                      {plan.brokerage}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">STT / CTT</th>
                  {comparedPlans.map((plan, idx) => (
                    <td key={`${plan.id}-stt-${idx}`}>{plan.stt}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Exchange Txn Charges</th>
                  {comparedPlans.map((plan, idx) => (
                    <td
                      key={`${plan.id}-txn-${idx}`}
                      className={plan.txnBest ? "compare-best-cell" : ""}
                    >
                      {plan.txnCharge}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">GST</th>
                  {comparedPlans.map((plan, idx) => (
                    <td key={`${plan.id}-gst-${idx}`}>{plan.gst}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">SEBI Charges</th>
                  {comparedPlans.map((plan, idx) => (
                    <td key={`${plan.id}-sebi-${idx}`}>{plan.sebi}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Stamp Duty</th>
                  {comparedPlans.map((plan, idx) => (
                    <td
                      key={`${plan.id}-stamp-${idx}`}
                      className={plan.stampBest ? "compare-best-cell" : ""}
                    >
                      {plan.stampDuty}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="compare-sticky-col">Best Suited For</th>
                  {comparedPlans.map((plan, idx) => (
                    <td key={`${plan.id}-fit-${idx}`}>
                      <span className="badge-chip">{plan.bestFor}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}

export default ComparePage;
