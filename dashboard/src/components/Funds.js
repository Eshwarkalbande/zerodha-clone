import React from "react";
import config from "../config";
import { funds } from "../data/data";
import { formatINR } from "../utils/formatters";

const fundRows = [
  ["Available margin", "availableMargin"],
  ["Used margin", "usedMargin"],
  ["Available cash", "availableMargin"],
  ["Opening balance", "openingBalance"],
  ["Payin", "payin"],
  ["SPAN", "span"],
  ["Delivery margin", "deliveryMargin"],
  ["Exposure", "exposure"],
  ["Options premium", "optionsPremium"],
  ["Collateral (liquid funds)", "liquidCollateral"],
  ["Collateral (equity)", "equityCollateral"],
];

const Funds = () => (
  <>
    <div className="funds">
      <p>Simulated fund summary</p>
      <button
        type="button"
        className="btn btn-green demo-only-button"
        disabled
        title="Demo only — not connected to a payment service"
      >
        Add funds <span className="demo-badge">Demo</span>
      </button>
      <button
        type="button"
        className="btn btn-blue demo-only-button"
        disabled
        title="Demo only — not connected to a payment service"
      >
        Withdraw <span className="demo-badge">Demo</span>
      </button>
    </div>

    <div className="funds-grid">
      <section className="funds-card">
        <h2>Sample funds</h2>
        <div className="funds-table">
          {fundRows.map(([label, key]) => (
            <div className="fund-row" key={key + label}>
              <span>{label}</span>
              <strong>{formatINR(funds[key])}</strong>
            </div>
          ))}
          <hr />
          <div className="fund-row">
            <span>Total collateral</span>
            <strong>{formatINR(funds.liquidCollateral + funds.equityCollateral)}</strong>
          </div>
        </div>
      </section>

      <section className="funds-card commodity">
        <h2>Demo account</h2>
        <p>Account actions are simulated and do not open a real brokerage account.</p>
        <a className="btn btn-blue" href={`${config.landingUrl}/signup`}>
          Open demo signup
        </a>
      </section>
    </div>
  </>
);

export default Funds;
