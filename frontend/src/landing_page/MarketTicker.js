import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { applyRandomWalk, INITIAL_TICKER_ITEMS } from "../data/marketData";

/**
 * Simulated live market ticker strip rendered below the primary navbar.
 * Pauses animation and updates on hover or keyboard focus.
 */
function MarketTicker() {
  const [items, setItems] = useState(INITIAL_TICKER_ITEMS);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const intervalId = window.setInterval(() => {
      setItems((prev) => applyRandomWalk(prev));
    }, 3500);
    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const renderTickerItem = (item, keyPrefix) => {
    const isUp = item.changePct >= 0;
    return (
      <Link
        key={`${keyPrefix}-${item.symbol}`}
        to="/markets"
        className="ticker-item"
        aria-label={`${item.symbol} ${item.price.toFixed(2)} ${isUp ? "up" : "down"} ${Math.abs(item.changePct).toFixed(2)} percent`}
      >
        <span className="ticker-symbol">{item.symbol}</span>
        <span className="ticker-price">
          {item.price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
        <span className={isUp ? "ticker-up" : "ticker-down"}>
          <i
            className={`fa-solid ${isUp ? "fa-caret-up" : "fa-caret-down"} me-1`}
            aria-hidden="true"
          />
          {isUp ? "+" : ""}
          {item.changePct.toFixed(2)}%
        </span>
      </Link>
    );
  };

  return (
    <aside
      className={`market-ticker${isPaused ? " is-paused" : ""}`}
      aria-label="Simulated market ticker"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="ticker-badge" title="Demo data, not real market prices">
        DEMO DATA
      </div>
      <div className="ticker-viewport">
        <div className="ticker-track">
          <div className="ticker-group">
            {items.map((item) => renderTickerItem(item, "a"))}
          </div>
          <div className="ticker-group ticker-group-clone" aria-hidden="true">
            {items.map((item) => (
              <span key={`b-${item.symbol}`} className="ticker-item">
                <span className="ticker-symbol">{item.symbol}</span>
                <span className="ticker-price">
                  {item.price.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <span className={item.changePct >= 0 ? "ticker-up" : "ticker-down"}>
                  <i
                    className={`fa-solid ${item.changePct >= 0 ? "fa-caret-up" : "fa-caret-down"} me-1`}
                    aria-hidden="true"
                  />
                  {item.changePct >= 0 ? "+" : ""}
                  {item.changePct.toFixed(2)}%
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default MarketTicker;
