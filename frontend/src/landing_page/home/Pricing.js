import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-4">
          <h1 className="mb-3 fs-2">Illustrative examples</h1>
          <p>
            These interface examples are not a real broker's fee schedule. This
            demo does not calculate or collect fees.
          </p>
          <Link to="/pricing#brokerage-calculator" style={{ textDecoration: "none" }}>
            See Pricing{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
        <div className="col-2 d-none d-lg-block"></div>
        <div className="col-12 col-lg-6 mb-5">
          <div className="pricing-teaser-grid text-center">
            <div className="col p-3 border feature-card">
              <h1 className="mb-3">Example A</h1>
              <p>Sample investment view</p>
            </div>
            <div className="col p-3 border feature-card">
              <span className="badge-chip mb-2">Recommended</span>
              <h1 className="mb-3">Example B</h1>
              <p>Sample order view</p>
            </div>
            <div className="col p-3 border feature-card">
              <h1 className="mb-3">Example C</h1>
              <p>Sample portfolio view</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
