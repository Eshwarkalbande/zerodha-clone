import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5 universe-section">
      <div className="row text-center">
        <h1>Additional resources</h1>
        <p>
          An external platform example. It is not affiliated with this project.
        </p>

        <div className="col-12 col-sm-6 col-lg-4 p-3 mt-4 mx-auto universe-card feature-card">
          <img
            src="/media/images/smallcaseLogo.png"
            width="400"
            height="300"
            loading="lazy"
            className="img-fluid"
            alt="Smallcase logo"
          />
          <p className="text-small text-muted">Smallcase — external resource</p>
        </div>
        <div className="col-12 d-flex justify-content-center mt-4">
          <Link
            to="/signup"
            className="p-2 btn btn-primary fs-5 mb-5 w-auto px-4 universe-signup-cta"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;
