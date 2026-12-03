import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container">
      <div className="row p-3 p-md-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Illustrative examples only — not a real broker's fee schedule
        </h3>
        <Link to="/" className="btn hero-home-link mt-3">
          Back to Home
        </Link>
      </div>
      <div className="row p-3 p-md-5 mt-5 text-center pricing-examples">
        <div className="col-12 col-md-4 p-4 feature-card">
          <img
            src="/media/images/pricingEquity.svg"
            width="500"
            height="350"
            loading="lazy"
            className="img-fluid"
            alt="Equity pricing illustration"
          />
          <h1 className="fs-3">Sample investment view</h1>
          <p className="text-muted">
            Example interface content only. No real investments or fee
            calculations are provided.
          </p>
        </div>
        <div className="col-12 col-md-4 p-4 feature-card">
          <span className="badge-chip mb-2">Recommended</span>
          <img
            src="/media/images/intradayTrades.svg"
            width="500"
            height="350"
            loading="lazy"
            className="img-fluid"
            alt="Intraday trades illustration"
          />
          <h1 className="fs-3">Sample order view</h1>
          <p className="text-muted">
            Review a simulated order interface. Orders are not sent to any
            market.
          </p>
        </div>
        <div className="col-12 col-md-4 p-4 feature-card">
          <img
            src="/media/images/pricingEquity.svg"
            width="500"
            height="350"
            loading="lazy"
            className="img-fluid"
            alt="Mutual fund pricing illustration"
          />
          <h1 className="fs-3">Sample portfolio view</h1>
          <p className="text-muted">
            Example portfolio content only. This demo does not open accounts or
            transact in funds.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
