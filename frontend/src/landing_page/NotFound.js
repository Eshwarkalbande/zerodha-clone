import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">We couldn’t find that page</h1>
        <p>Check the address or return to the demo home page.</p>
        <Link to="/" className="btn btn-primary w-auto px-4">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
