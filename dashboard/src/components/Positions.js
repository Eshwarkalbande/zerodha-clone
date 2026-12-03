import React from "react";
import { Link } from "react-router-dom";
import { positions as samplePositions } from "../data/data";
import {
  ApiFallbackNotice,
  ApiLoadingState,
  useApiData,
} from "../hooks/useApiData";
import { formatINR, summarizeHoldings } from "../utils/formatters";
import ChangePill from "./ChangePill";

const Positions = () => {
  const positionsState = useApiData("/allPositions", samplePositions);
  const positions = positionsState.data;
  const summary = summarizeHoldings(positions);

  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>
      <ApiFallbackNotice
        visible={positionsState.usingFallback && positionsState.showFallbackNotice}
        onDismiss={positionsState.dismissFallbackNotice}
      />
      <ApiLoadingState loading={positionsState.loading} />

      {!positionsState.loading && positions.length === 0 && (
        <section className="empty-state-card">
          <div className="empty-icon" aria-hidden="true">
            <img src="/media/images/empty-positions.png" alt="" />
          </div>
          <h2>No positions to display</h2>
          <p>There are no positions in this sample portfolio yet.</p>
          <Link to="/" className="btn">Go to dashboard</Link>
        </section>
      )}

      {!positionsState.loading && positions.length > 0 && (
        <>
        <section className="holding-summary summary-cards" aria-label="Positions summary">
          <article className="metric-card summary-card">
            <p className="metric-label">Total P&amp;L</p>
            <ChangePill value={summary.pnl} currency />
          </article>
          <article className="metric-card summary-card">
            <p className="metric-label">Investment</p>
            <p className="metric-value">{formatINR(summary.investment)}</p>
          </article>
          <article className="metric-card summary-card">
            <p className="metric-label">Current value</p>
            <p className="metric-value">{formatINR(summary.currentValue)}</p>
          </article>
          <article className="metric-card summary-card">
            <p className="metric-label">Position count</p>
            <p className="metric-value">{summary.count}</p>
          </article>
        </section>
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>P&amp;L</th>
                <th>Chg.</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((stock) => {
                const currentValue = Number(stock.price) * Number(stock.qty);
                const pnl = currentValue - Number(stock.avg) * Number(stock.qty);

                return (
                  <tr key={`${stock.product}-${stock.name}`}>
                    <td><span className="product-chip">{stock.product}</span></td>
                    <td>{stock.name}</td>
                    <td className="numeric-cell">{stock.qty}</td>
                    <td className="numeric-cell">{Number(stock.avg).toFixed(2)}</td>
                    <td className="numeric-cell">{Number(stock.price).toFixed(2)}</td>
                    <td><ChangePill value={pnl} currency /></td>
                    <td><ChangePill value={stock.day} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        </>
      )}
    </>
  );
};

export default Positions;
