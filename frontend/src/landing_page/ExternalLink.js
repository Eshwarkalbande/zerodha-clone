import React from "react";

function ExternalLink({ href, children, className, style }) {
  return (
    <a
      href={href}
      className={className}
      style={style}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <i
        className="fa-solid fa-arrow-up-right-from-square landing-external-link-icon"
        aria-hidden="true"
      />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export default ExternalLink;
