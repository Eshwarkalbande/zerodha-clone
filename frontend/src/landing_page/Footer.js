import React from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@stocknest/brand";
import config from "../config";
import ExternalLink from "./ExternalLink";

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="site-footer">
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <img
              src="/media/images/logo.png"
              className="footer-brand-logo"
              width="176"
              height="66"
              loading="lazy"
              alt={`${BRAND.name} logo`}
            />
            <p className="footer-brand-tagline">{BRAND.tagline}</p>
            <p>
              &copy; Educational demo project
            </p>
          </div>
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p>Company</p>
            <Link to="/about">About</Link>
            <br />
            <Link to="/product">Products</Link>
            <br />
            <Link to="/pricing">Pricing</Link>
            <br />
            <ExternalLink href="https://zerodha.com/">Referral programme</ExternalLink>
            <br />
            <ExternalLink href="https://zerodha.com/careers/">Careers</ExternalLink>
            <br />
            <ExternalLink href="https://zerodha.tech/">Zerodha.tech</ExternalLink>
            <br />
            <ExternalLink href="https://zerodha.com/media/">Press &amp; media</ExternalLink>
            <br />
            <ExternalLink href="https://rainmatter.com/">Rainmatter</ExternalLink>
            <br />
          </div>
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p>Support</p>
            <Link to="/support">Contact</Link>
            <br />
            <Link to="/support">Support portal</Link>
            <br />
            <ExternalLink href="https://zerodha.com/z-connect/">Z-Connect blog</ExternalLink>
            <br />
            <Link to="/pricing#list-of-charges">List of charges</Link>
            <br />
            <ExternalLink href="https://zerodha.com/download/">Downloads &amp; resources</ExternalLink>
            <br />
          </div>
          <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <p>Account</p>
            <Link to="/signup">Open an account</Link>
            <br />
            <ExternalLink href={`${config.dashboardUrl}/funds`}>Demo funds</ExternalLink>
            <br />
            <ExternalLink href="https://zerodha.com/60-day-challenge/">60 day challenge</ExternalLink>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>Educational project. Not affiliated with Zerodha. No real trading.</p>
        </div>
      </div>
      <button
        type="button"
        className="back-to-top"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <i className="fa-solid fa-arrow-up" aria-hidden="true" />
      </button>
    </footer>
  );
}

export default Footer;
