import React from "react";
import ExternalLink from "../ExternalLink";
import useRevealOnScroll from "../useRevealOnScroll";

function Education() {
  const revealRef = useRevealOnScroll();

  return (
    <div className="container mt-5 reveal-on-scroll" ref={revealRef}>
      <div className="row">
        <div className="col-12 col-md-6">
          <img
            src="/media/images/education.svg"
            width="700"
            height="500"
            loading="lazy"
            style={{ width: "70%" }}
            alt="Illustration of market education"
          />
        </div>
        <div className="col-12 col-md-6">
          <h1 className="mb-3 fs-2">External market resources</h1>
          <p>
            This demo links to external market-education and trading-community
            resources. Their content and services are not part of this project.
          </p>
          <ExternalLink href="https://zerodha.com/varsity/" style={{ textDecoration: "none" }}>
            Varsity resource <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </ExternalLink>
          <p className="mt-5">
            Visit an external community resource for market-related discussion.
          </p>
          <ExternalLink href="https://tradingqna.com/" style={{ textDecoration: "none" }}>
            TradingQ&amp;A resource <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}

export default Education;
