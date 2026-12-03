import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="text-center mt-5 p-3">
        <h1>Technology</h1>
        <h3 className="text-muted mt-3 fs-4">
          Interactive investing-interface examples
        </h3>
        <p className="mt-3 mb-5">
          Explore{" "}
          <a href="#product-kite" style={{ textDecoration: "none" }}>
            sample screens{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
        <Link to="/" className="btn hero-home-link mb-4">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Hero;
