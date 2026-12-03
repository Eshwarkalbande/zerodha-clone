import React from "react";
import { Link } from "react-router-dom";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-12 col-md-8 p-4" id="brokerage-calculator">
          <h3 className="fs-5">Brokerage calculator (demo only)</h3>
          <ul
            style={{ textAlign: "left", lineHeight: "2.5", fontSize: "12px" }}
            className="text-muted"
          >
            <li>
              This demo does not calculate brokerage, taxes, or account
              charges.
            </li>
            <li>Consult a provider's current published schedule before making financial decisions.</li>
          </ul>
          <div className="feature-card p-3 mt-3 text-start d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <span className="badge-chip mb-1">Interactive demo</span>
              <h4 className="fs-6 mb-1">Try our Financial Calculators</h4>
              <p className="text-muted mb-0" style={{ fontSize: "0.86rem" }}>
                Explore illustrative Brokerage, SIP, Lumpsum, and Margin calculators.
              </p>
            </div>
            <Link to="/calculators" className="btn-cta">
              Open Calculators <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="col-12 col-md-4 p-4" id="list-of-charges">
          <h3 className="fs-5">List of charges</h3>
          <p className="text-muted">
            This educational project has no real fees or charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
