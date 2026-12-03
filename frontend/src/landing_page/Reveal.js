import React from "react";
import PropTypes from "prop-types";
import useRevealOnScroll from "./useRevealOnScroll";

/**
 * Reusable scroll-reveal wrapper using `useRevealOnScroll`.
 */
function Reveal({ children, className = "", as: Component = "div", ...rest }) {
  const revealRef = useRevealOnScroll();
  const combinedClassName = `reveal-on-scroll${className ? ` ${className}` : ""}`;

  return (
    <Component ref={revealRef} className={combinedClassName} {...rest}>
      {children}
    </Component>
  );
}

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  as: PropTypes.elementType,
};

export default Reveal;
