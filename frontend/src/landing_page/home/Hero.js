import React from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@stocknest/brand";

function Hero() {
  return (
    <div className="container p-4 p-md-5 mb-5 home-hero">
      <div className="row text-center">
        <div className="hero-copy">
          <span className="hero-tagline">{BRAND.tagline}</span>
          <h1>Explore an investing interface</h1>
          <p>
            Browse sample screens for market instruments, portfolio data, and
            simulated orders. No real trading takes place.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary hero-primary-cta">
              Sign up
            </Link>
            <Link to="/product" className="btn hero-secondary-cta">
              Explore products
            </Link>
          </div>
        </div>
        <div className="hero-image-frame">
          <img
            src="/media/images/homeHero.png"
            width="1100"
            height="700"
            alt="Illustration of a simulated investing interface"
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
