import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { applyRandomWalk, INITIAL_INDICES, INITIAL_STOCKS } from "../../data/marketData";
import useCountUp from "../../hooks/useCountUp";
import Reveal from "../Reveal";

function SummaryCount({ value, decimals = 0, suffix = "" }) {
  const animated = useCountUp(value, 400);
  return (
    <>
      {animated.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </>
  );
}

SummaryCount.propTypes = {
  value: PropTypes.number.isRequired,
  decimals: PropTypes.number,
  suffix: PropTypes.string,
};

function MarketsPage({ initialLoadDelayMs = 200 }) {
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [indices, setIndices] = useState(INITIAL_INDICES);
  const [isLoading, setIsLoading] = useState(initialLoadDelayMs > 0);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("changePct");
  const [sortDir, setSortDir] = useState("desc");

  useEffect(() => {
    if (initialLoadDelayMs <= 0) {
      setIsLoading(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsLoading(false), initialLoadDelayMs);
    return () => window.clearTimeout(timer);
  }, [initialLoadDelayMs]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStocks((prev) => applyRandomWalk(prev));
      setIndices((prev) => applyRandomWalk(prev));
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  const topGainers = useMemo(
    () => [...stocks].sort((a, b) => b.changePct - a.changePct).slice(0, 3),
    [stocks]
  );
  const topLosers = useMemo(
    () => [...stocks].sort((a, b) => a.changePct - b.changePct).slice(0, 3),
    [stocks]
  );
  const mostActive = useMemo(
    () => [...stocks].sort((a, b) => b.volume - a.volume).slice(0, 3),
    [stocks]
  );

  const filteredAndSortedStocks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const filtered = query
      ? stocks.filter(
          (stock) =>
            stock.symbol.toLowerCase().includes(query) ||
            stock.name.toLowerCase().includes(query) ||
            stock.sector.toLowerCase().includes(query)
        )
      : stocks;

    return [...filtered].sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (typeof valA === "string") {
        return sortDir === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [stocks, searchTerm, sortBy, sortDir]);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(column);
      setSortDir(column === "symbol" || column === "name" ? "asc" : "desc");
    }
  };

  const getAriaSort = (column) => {
    if (sortBy !== column) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  };

  const gainersCount = stocks.filter((s) => s.changePct >= 0).length;

  return (
    <main className="container py-5 page-fade-in">
      <Reveal className="mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge-chip mb-2">Simulated Watchlist</span>
            <h1 className="mb-1">Markets Overview</h1>
            <p className="text-muted mb-0">
              Track sample index movements, top gainers, losers, and active equities.
            </p>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="demo-data-note">
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
              Demo data, not real market prices
            </span>
            <Link to="/compare" className="btn-cta">
              Compare stocks
            </Link>
          </div>
        </div>
      </Reveal>

      {/* Summary index & breadth strip */}
      <div className="row g-3 mb-4">
        {indices.map((idx) => {
          const isUp = idx.changePct >= 0;
          return (
            <div className="col-12 col-md-4" key={idx.symbol}>
              <div className="feature-card p-3 h-100">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-semibold text-muted">{idx.symbol}</span>
                  <span className={isUp ? "pill-profit" : "pill-loss"}>
                    {isUp ? "+" : ""}
                    {idx.changePct.toFixed(2)}%
                  </span>
                </div>
                <div className="fs-4 fw-bold">
                  <SummaryCount value={idx.price} decimals={2} />
                </div>
                <small className="text-muted">
                  {isUp ? "+" : ""}
                  {idx.change.toFixed(2)} pts · {gainersCount}/{stocks.length} advancing
                </small>
              </div>
            </div>
          );
        })}
      </div>

      {/* Skeleton loader or Gainers / Losers / Most Active cards */}
      {isLoading ? (
        <div className="row g-3 mb-4" aria-label="Loading market cards">
          {[0, 1, 2].map((n) => (
            <div className="col-12 col-lg-4" key={n}>
              <div className="feature-card p-4">
                <div className="skeleton-shimmer mb-3" style={{ height: 22, width: "55%" }} />
                <div className="skeleton-shimmer mb-2" style={{ height: 18, width: "100%" }} />
                <div className="skeleton-shimmer mb-2" style={{ height: 18, width: "90%" }} />
                <div className="skeleton-shimmer" style={{ height: 18, width: "80%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-3 mb-5">
          <div className="col-12 col-lg-4">
            <section className="feature-card p-4 h-100" aria-label="Top Gainers">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fs-5 mb-0">Top Gainers</h2>
                <span className="pill-profit">
                  <i className="fa-solid fa-arrow-trend-up" aria-hidden="true" /> Bullish
                </span>
              </div>
              {topGainers.map((stock) => (
                <div className="calc-breakdown-row" key={stock.symbol}>
                  <div>
                    <strong>{stock.symbol}</strong>
                    <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                      {stock.sector}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="fw-semibold">₹{stock.price.toFixed(2)}</div>
                    <span className="pill-profit">+{stock.changePct.toFixed(2)}%</span>
                  </div>
                </div>
              ))}
            </section>
          </div>

          <div className="col-12 col-lg-4">
            <section className="feature-card p-4 h-100" aria-label="Top Losers">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fs-5 mb-0">Top Losers</h2>
                <span className="pill-loss">
                  <i className="fa-solid fa-arrow-trend-down" aria-hidden="true" /> Bearish
                </span>
              </div>
              {topLosers.map((stock) => (
                <div className="calc-breakdown-row" key={stock.symbol}>
                  <div>
                    <strong>{stock.symbol}</strong>
                    <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                      {stock.sector}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="fw-semibold">₹{stock.price.toFixed(2)}</div>
                    <span className="pill-loss">{stock.changePct.toFixed(2)}%</span>
                  </div>
                </div>
              ))}
            </section>
          </div>

          <div className="col-12 col-lg-4">
            <section className="feature-card p-4 h-100" aria-label="Most Active">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fs-5 mb-0">Most Active</h2>
                <span className="badge-chip">High volume</span>
              </div>
              {mostActive.map((stock) => (
                <div className="calc-breakdown-row" key={stock.symbol}>
                  <div>
                    <strong>{stock.symbol}</strong>
                    <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                      Vol {(stock.volume / 1000000).toFixed(2)}M
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="fw-semibold">₹{stock.price.toFixed(2)}</div>
                    <span className={stock.changePct >= 0 ? "pill-profit" : "pill-loss"}>
                      {stock.changePct >= 0 ? "+" : ""}
                      {stock.changePct.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </section>
          </div>
        </div>
      )}

      {/* Search & Sortable Table */}
      <section className="feature-card p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <h2 className="fs-5 mb-0">All Demo Instruments</h2>
          <div style={{ minWidth: "240px", maxWidth: "360px", width: "100%" }}>
            <label htmlFor="markets-search" className="visually-hidden">
              Search market instruments
            </label>
            <input
              id="markets-search"
              type="search"
              className="form-control"
              placeholder="Filter by symbol, company, or sector..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col" aria-sort={getAriaSort("symbol")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("symbol")}
                  >
                    Symbol
                  </button>
                </th>
                <th scope="col" aria-sort={getAriaSort("name")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("name")}
                  >
                    Company
                  </button>
                </th>
                <th scope="col">Sector</th>
                <th scope="col" className="text-end" aria-sort={getAriaSort("price")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("price")}
                  >
                    Price (₹)
                  </button>
                </th>
                <th scope="col" className="text-end" aria-sort={getAriaSort("changePct")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("changePct")}
                  >
                    Change %
                  </button>
                </th>
                <th scope="col" className="text-end" aria-sort={getAriaSort("volume")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("volume")}
                  >
                    Volume
                  </button>
                </th>
                <th scope="col" className="text-end" aria-sort={getAriaSort("pe")}>
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-semibold text-decoration-none markets-sort-btn"
                    onClick={() => handleSort("pe")}
                  >
                    P/E
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedStocks.length > 0 ? (
                filteredAndSortedStocks.map((stock) => {
                  const isUp = stock.changePct >= 0;
                  return (
                    <tr key={stock.symbol}>
                      <td className="fw-bold">{stock.symbol}</td>
                      <td>{stock.name}</td>
                      <td>
                        <span className="badge-chip">{stock.sector}</span>
                      </td>
                      <td className="text-end fw-semibold">
                        ₹{stock.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="text-end">
                        <span className={isUp ? "pill-profit" : "pill-loss"}>
                          {isUp ? "+" : ""}
                          {stock.changePct.toFixed(2)}%
                        </span>
                      </td>
                      <td className="text-end text-muted">
                        {(stock.volume / 1000000).toFixed(2)}M
                      </td>
                      <td className="text-end">{stock.pe.toFixed(1)}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-4">
                    No instruments match “{searchTerm}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

MarketsPage.propTypes = {
  initialLoadDelayMs: PropTypes.number,
};

export default MarketsPage;
