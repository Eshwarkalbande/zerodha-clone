import React from "react";
import { Link } from "react-router-dom";
import config from "../../config";
import ExternalLink from "../ExternalLink";
import useRevealOnScroll from "../useRevealOnScroll";
import useCountUp from "../../hooks/useCountUp";

function StatCount({ target, suffix = "" }) {
  const animated = useCountUp(target, 500);
  return (
    <>
      {Math.round(animated)}
      {suffix}
    </>
  );
}

function Stats() {
  const revealRef = useRevealOnScroll();

  return (
    <section
      className="container home-demo-section reveal-on-scroll"
      ref={revealRef}
      aria-labelledby="home-demo-title"
    >
      <div className="row align-items-center g-4 g-xl-5">
        <div className="col-12 col-lg-7">
          <div className="home-demo-intro">
            <span className="market-examples-eyebrow">A guided preview</span>
            <h2 className="home-demo-title" id="home-demo-title">
              Explore the demo
            </h2>
          </div>
          <div
            className="d-flex flex-wrap gap-2 mb-3"
            aria-label="Demo metrics summary"
          >
            <div className="badge-chip">
              <StatCount target={10} suffix="+" /> sample stocks
            </div>
            <div className="badge-chip">
              <StatCount target={4} /> calculators
            </div>
            <div className="badge-chip">
              <StatCount target={8} /> learn guides
            </div>
          </div>
          <div className="stat-feature-grid">
            <article className="stat-feature-card">
              <span className="feature-icon" aria-hidden="true">
                <img src="/media/images/feature-market-data.png" alt="" />
              </span>
              <h2 className="fs-4">Sample market data</h2>
              <p className="text-muted">
                Values shown in this educational project are examples, not live
                customer or investment data.
              </p>
            </article>
            <article className="stat-feature-card">
              <span className="feature-icon" aria-hidden="true">
                <img src="/media/images/feature-explore.png" alt="" />
              </span>
              <h2 className="fs-4">Explore at your pace</h2>
              <p className="text-muted">
                Navigate the simulated interface without placing real trades or
                moving money.
              </p>
            </article>
            <article className="stat-feature-card">
              <span className="feature-icon" aria-hidden="true">
                <img src="/media/images/feature-connected.png" alt="" />
              </span>
              <h2 className="fs-4">Connected demo screens</h2>
              <p className="text-muted">
                Explore linked sample views for products, pricing, support, and a
                simulated portfolio.
              </p>
            </article>
            <article className="stat-feature-card">
              <span className="feature-icon" aria-hidden="true">
                <img src="/media/images/feature-practice.png" alt="" />
              </span>
              <h2 className="fs-4">Practice with examples</h2>
              <p className="text-muted">
                Review sample balances and market movements in a non-trading demo.
              </p>
            </article>
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="demo-illustration-card">
            <img
              src="/media/images/ecosystem.png"
              width="1100"
              height="700"
              loading="lazy"
              className="demo-illustration"
              alt="Illustration of connected demo screens"
            />
          </div>
          <div className="demo-actions">
            <Link to="/product" className="demo-action-button demo-action-primary">
              Explore products
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <ExternalLink
              href={config.dashboardUrl}
              className="demo-action-button"
            >
              Open dashboard demo
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
