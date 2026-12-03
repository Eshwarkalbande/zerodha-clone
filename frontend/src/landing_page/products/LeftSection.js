import React from "react";
import { Link } from "react-router-dom";
import ExternalLink from "../ExternalLink";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
}) {
  return (
    <div className="container mt-5 product-demo-row product-demo-left" id={productName === "Kite" ? "product-kite" : undefined}>
      <div className="row">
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
        <div className="col-12 col-lg-6 p-3 p-lg-5 mt-lg-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            {tryDemo?.startsWith("/") ? (
              <Link to={tryDemo}>Try Demo</Link>
            ) : (
              <ExternalLink href={tryDemo}>Try Demo</ExternalLink>
            )}
            {learnMore?.startsWith("/") ? (
              <Link to={learnMore}>Learn More</Link>
            ) : (
              <ExternalLink href={learnMore}>Learn More</ExternalLink>
            )}
          </div>
          <div className="mt-3 d-flex flex-wrap gap-3">
            <img
              src="/media/images/googlePlayBadge.svg"
              className="img-fluid"
              alt="Google Play store badge"
              width="135"
              height="39"
              loading="lazy"
            />
            <img
              src="/media/images/appstoreBadge.svg"
              className="img-fluid"
              alt="App Store badge"
              width="135"
              height="39"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
