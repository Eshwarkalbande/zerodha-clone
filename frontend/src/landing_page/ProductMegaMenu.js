import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export const PRODUCT_MENU_ITEMS = [
  {
    id: "kite",
    title: "Kite",
    description: "Trading interface demo with sample market data.",
    image: "/media/images/kite.png",
    iconImage: "/media/images/product-kite.png",
    to: "/product",
  },
  {
    id: "coin",
    title: "Coin",
    description: "Investment interface demo for mutual funds.",
    image: "/media/images/coin.png",
    iconImage: "/media/images/product-coin.png",
    to: "/product",
  },
  {
    id: "console",
    title: "Console",
    description: "Portfolio dashboard demo for sample positions.",
    image: "/media/images/console.png",
    iconImage: "/media/images/product-console.png",
    to: "/product",
  },
  {
    id: "kite-connect",
    title: "Kite Connect",
    description: "API integration example and developer showcase.",
    image: "/media/images/kiteconnect.png",
    iconImage: "/media/images/product-kite-connect.png",
    to: "/product",
  },
  {
    id: "varsity",
    title: "Varsity",
    description: "Learning resource example & original guides.",
    image: "/media/images/varsity.png",
    iconImage: "/media/images/product-varsity.png",
    to: "/learn",
  },
];

function ProductMegaMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="product-mega-menu"
      role="region"
      aria-label="Product platforms menu"
    >
      <div className="product-mega-grid">
        {PRODUCT_MENU_ITEMS.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="product-mega-card"
            onClick={onClose}
          >
            <img
              src={item.image}
              alt=""
              width="44"
              height="34"
              className="product-mega-thumb"
            />
            <div className="product-mega-text">
              <div className="product-mega-title">
                <img
                  src={item.iconImage}
                  alt=""
                  className="product-mega-title-icon"
                  aria-hidden="true"
                />
                {item.title}
              </div>
              <div className="product-mega-desc">{item.description}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

ProductMegaMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ProductMegaMenu;
