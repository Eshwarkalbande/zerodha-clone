import React from "react";
import { BRAND } from "@stocknest/brand";
import config from "../../config";
import ExternalLink from "../ExternalLink";
import { GITHUB_PROFILE_URL } from "./aboutData";

function Hero() {
  return (
    <section className="about-hero" aria-labelledby="about-hero-heading">
      <div className="container">
        <div className="about-hero-card">
          <span className="badge-chip mb-3">{BRAND.name} · Educational Clone</span>
          <h1 id="about-hero-heading" className="about-hero-title">
            About this project
          </h1>
          <p className="about-hero-subtitle">
            An educational full-stack brokerage &amp; market interface clone built
            with React, Express, and MongoDB — showcasing live-style watchlists,
            order flows, calculators, and portfolio views using sample data.
          </p>
          <div className="about-hero-actions">
            <ExternalLink
              href={GITHUB_PROFILE_URL}
              className="btn-cta about-btn-primary"
            >
              View on GitHub
            </ExternalLink>
            <ExternalLink
              href={config.dashboardUrl}
              className="about-btn-secondary"
            >
              Explore Dashboard
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
