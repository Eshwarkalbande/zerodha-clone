import React from "react";
import PropTypes from "prop-types";
import { BRAND } from "@stocknest/brand";

function BrandLogo({ compact }) {
  return (
    <svg
      className={`navbar-logo${compact ? " navbar-logo-compact" : " navbar-logo-full"}`}
      viewBox={compact ? "0 0 54 56" : "0 0 168 56"}
      role="img"
      aria-label={`${BRAND.name} logo`}
    >
      <title>{BRAND.name}</title>
      <path d="M1 37h10v17H1z" className="navbar-logo-bar-blue" />
      <path d="M14 30h10v24H14z" className="navbar-logo-bar-green" />
      <path d="M27 20h10v34H27z" className="navbar-logo-bar-blue" />
      <path d="M40 8h10v46H40z" className="navbar-logo-bar-green" />
      <path d="M1 48 50 9" className="navbar-logo-cut" />
      {!compact && (
        <>
          <text x="61" y="25" className="navbar-logo-word navbar-logo-stock">
            STOCK
          </text>
          <text x="61" y="51" className="navbar-logo-word navbar-logo-next">
            NEXT
          </text>
        </>
      )}
    </svg>
  );
}

BrandLogo.propTypes = {
  compact: PropTypes.bool,
};

BrandLogo.defaultProps = {
  compact: false,
};

export default BrandLogo;
