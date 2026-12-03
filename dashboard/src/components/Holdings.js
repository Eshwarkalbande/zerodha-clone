import React from "react";
import { Link } from "react-router-dom";
import { VerticalGraph } from "./VerticalGraph";
import { holdings as sampleHoldings } from "../data/data";
import {
  ApiFallbackNotice,
  ApiLoadingState,
  useApiData,
} from "../hooks/useApiData";
import { formatINR, summarizeHoldings } from "../utils/formatters";
import ChangePill from "./ChangePill";

const Holdings = () => {
  const holdingsState = useApiData("/allHoldings", sampleHoldings);
  const allHoldings = holdingsState.data;
  const summary = summarizeHoldings(allHoldings);

  const chartData = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({summary.count})</h3>
      <ApiFallbackNotice
        visible={holdingsState.usingFallback && holdingsState.showFallbackNotice}
        onDismiss={holdingsState.dismissFallbackNotice}
      />
      <ApiLoadingState loading={holdingsState.loading} />

      {!holdingsState.loading && allHoldings.length === 0 && (
        <section className="empty-state-card">
          <div className="empty-icon" aria-hidden="true">
            <img src="/media/images/empty-holdings.png" alt="" />
          </div>
          <h2>No holdings to display</h2>
          <p>There are no holdings in this sample portfolio yet.</p>
          <Link to="/" className="btn">Go to dashboard</Link>
        </section>
      )}

      {!holdingsState.loading && allHoldings.length > 0 && (
        <>
          <section className="holding-summary summary-cards" aria-label="Holdings summary">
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
              <p className="metric-label">Holdings count</p>
              <p className="metric-value">{summary.count}</p>
            </article>
          </section>
          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Avg. cost</th>
                  <th>LTP</th>
                  <th>Cur. val</th>
                  <th>P&amp;L</th>
                  <th>Net chg.</th>
                  <th>Day chg.</th>
                </tr>
              </thead>
              <tbody>
                {allHoldings.map((stock) => {
                  const currentValue = Number(stock.price) * Number(stock.qty);
                  const pnl = currentValue - Number(stock.avg) * Number(stock.qty);

                  return (
                    <tr key={stock.name}>
                      <td>{stock.name}</td>
                      <td className="numeric-cell">{stock.qty}</td>
                      <td className="numeric-cell">{Number(stock.avg).toFixed(2)}</td>
                      <td className="numeric-cell">{Number(stock.price).toFixed(2)}</td>
                      <td className="numeric-cell">{formatINR(currentValue)}</td>
                      <td><ChangePill value={pnl} currency /></td>
                      <td><ChangePill value={stock.net} /></td>
                      <td><ChangePill value={stock.day} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="holdings-graph">
            <VerticalGraph data={chartData} />
          </div>
        </>
      )}
    </>
  );
};

export default Holdings;
