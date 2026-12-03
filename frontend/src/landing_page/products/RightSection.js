import React from "react";
import { Link } from "react-router-dom";
import ExternalLink from "../ExternalLink";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5 product-demo-row product-demo-right">
      <div className="row">
        <div className="col-12 col-lg-6 p-3 p-lg-5 mt-lg-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            {learnMore?.startsWith("/") ? (
              <Link to={learnMore}>Learn More</Link>
            ) : (
              <ExternalLink href={learnMore}>Learn More</ExternalLink>
            )}
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <img
            src={imageURL}
            width="800"
            height="600"
            loading="lazy"
            className="img-fluid product-demo-image feature-card"
            alt={`${productName} platform`}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
