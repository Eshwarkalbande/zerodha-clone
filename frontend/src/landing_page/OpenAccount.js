import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Explore the demo account</h1>
        <p>
          Create a demo profile to explore the interface. No real account or
          trades are created.
        </p>
        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mb-5 w-auto px-4"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;
