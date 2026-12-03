import React from "react";
import { Link } from "react-router-dom";

function Hero({ searchTerm, onSearchChange, onClearSearch }) {
  return (
    <section className="container-fluid support-hero" id="supportHero">
      <div className="p-4 p-md-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <p className="mb-0">Educational demo support</p>
        <Link to="/" className="btn hero-home-link">
          Back to Home
        </Link>
      </div>
      <div className="row p-3 p-md-5 m-0">
        <div className="col-12 col-lg-6 p-3">
          <h1 className="fs-3">Search demo help topics</h1>
          <label className="visually-hidden" htmlFor="support-search">
            Search help topics
          </label>
          <input
            id="support-search"
            type="search"
            className="form-control mb-3"
            placeholder="Search demo topics"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <div className="d-flex flex-wrap gap-3 support-shortcuts">
            <span>Demo account</span>
            <span>Sample data</span>
            <span>Demo orders</span>
            <span>Educational use</span>
          </div>
          {searchTerm && (
            <button
              type="button"
              className="btn btn-link p-0"
              aria-label="Clear search field"
              onClick={onClearSearch}
            >
              Clear search
            </button>
          )}
        </div>
        <div className="col-12 col-lg-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ul className="list-unstyled">
            <li>Sample balances do not represent real accounts.</li>
            <li>Orders in this project are for demonstration only.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
