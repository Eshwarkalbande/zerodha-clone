import React from "react";
import { Link } from "react-router-dom";
import { holdings as sampleHoldings, funds } from "../data/data";
import {
  ApiFallbackNotice,
  ApiLoadingState,
  useApiData,
} from "../hooks/useApiData";
import { changeClass, formatINR, summarizeHoldings } from "../utils/formatters";

const Summary = () => {
  const holdingsState = useApiData("/allHoldings", sampleHoldings);
  const summary = summarizeHoldings(holdingsState.data);

  return (
    <>
      <header className="summary-header">
        <div>
          <h1>Hi, Demo User</h1>
          <p>Your sample account overview</p>
        </div>
        <span className="demo-badge">Demo account</span>
      </header>
      <ApiFallbackNotice
        visible={holdingsState.usingFallback && holdingsState.showFallbackNotice}
        onDismiss={holdingsState.dismissFallbackNotice}
      />
      <ApiLoadingState loading={holdingsState.loading} />

      {!holdingsState.loading && (
        <>
          <section className="section">
            <div className="summary-metrics">
              <article className="metric-card">
                <div className="metric-card-top">
                  <p className="metric-label">Equity margin</p>
                  <span className="metric-icon" aria-hidden="true">
                    <img src="/media/images/metric-margin.png" alt="" />
                  </span>
                </div>
                <p className="metric-value">{formatINR(funds.availableMargin)}</p>
              </article>
              <article className="metric-card">
                <div className="metric-card-top">
                  <p className="metric-label">Holdings P&amp;L</p>
                  <span className="metric-icon" aria-hidden="true">
                    <img src="/media/images/metric-pnl.png" alt="" />
                  </span>
                </div>
                <p className={`metric-value ${changeClass(summary.pnl)}`}>
                  {formatINR(summary.pnl)}
                </p>
                <span className={`metric-pill ${changeClass(summary.pnl)}`}>
                  {summary.pnl > 0 ? "+" : ""}
                  {summary.pnlPercent.toFixed(2)}%
                </span>
              </article>
              <article className="metric-card">
                <div className="metric-card-top">
                  <p className="metric-label">Current value</p>
                  <span className="metric-icon" aria-hidden="true">
                    <img src="/media/images/metric-value.png" alt="" />
                  </span>
                </div>
                <p className="metric-value">{formatINR(summary.currentValue)}</p>
              </article>
              <article className="metric-card">
                <div className="metric-card-top">
                  <p className="metric-label">Investment</p>
                  <span className="metric-icon" aria-hidden="true">
                    <img src="/media/images/metric-investment.png" alt="" />
                  </span>
                </div>
                <p className="metric-value">{formatINR(summary.investment)}</p>
              </article>
            </div>
          </section>
          <section className="quick-actions" aria-label="Quick actions">
            <h2>Quick actions</h2>
            <Link className="quick-action-link" to="/holdings">Holdings</Link>
            <Link className="quick-action-link" to="/positions">Positions</Link>
            <Link className="quick-action-link" to="/orders">Orders</Link>
            <Link className="quick-action-link" to="/funds">Funds</Link>
          </section>
        </>
      )}
    </>
  );
};

export default Summary;
