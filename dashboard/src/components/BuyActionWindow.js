import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import config from "../config";
import { formatINR } from "../utils/formatters";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ order, onClose, onSuccess }) => {
  const [stockQuantity, setStockQuantity] = useState("1");
  const [stockPrice, setStockPrice] = useState(String(order.price));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const quantityRef = useRef(null);
  const quantity = Number(stockQuantity);
  const price = Number(stockPrice);
  const validQuantity = Number.isInteger(quantity) && quantity > 0;
  const validPrice = Number.isFinite(price) && price > 0;
  const isValidOrder = validQuantity && validPrice;

  useEffect(() => {
    const previousFocus = document.activeElement;
    quantityRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = document.querySelectorAll(
        "#order-dialog button:not([disabled]), #order-dialog input:not([disabled]), #order-dialog a[href]"
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValidOrder) return;

    setIsSubmitting(true);
    setOrderError("");
    try {
      await axios.post(`${config.apiUrl}/newOrder`, {
        name: order.uid,
        qty: quantity,
        price,
        mode: order.mode,
      });
      onSuccess(order.uid);
    } catch (error) {
      console.error("Failed to place order:", error);
      setOrderError("Order could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="order-modal-backdrop" onMouseDown={closeOnBackdrop}>
      <section
        id="order-dialog"
        className={`order-dialog order-dialog-${order.mode.toLowerCase()}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        aria-busy={isSubmitting}
      >
        <header className="order-dialog-header">
          <div>
            <h2 id="order-dialog-title">{order.mode} {order.uid}</h2>
            <p>Simulated order · sample market data</p>
          </div>
          <button type="button" className="modal-close" aria-label="Close order window" onClick={onClose}>
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="order-inputs">
            <div className="order-field">
              <label htmlFor="qty">Quantity</label>
              <input
                ref={quantityRef}
                type="number"
                name="qty"
                id="qty"
                min="1"
                step="1"
                value={stockQuantity}
                aria-invalid={!validQuantity}
                aria-describedby="qty-error"
                onChange={(event) => setStockQuantity(event.target.value)}
              />
              {!validQuantity && (
                <p className="field-error" id="qty-error" role="alert">
                  Quantity must be a positive whole number.
                </p>
              )}
            </div>
            <div className="order-field">
              <label htmlFor="price">Price</label>
              <input
                type="number"
                name="price"
                id="price"
                min="0.01"
                step="0.01"
                value={stockPrice}
                aria-invalid={!validPrice}
                aria-describedby="price-error"
                onChange={(event) => setStockPrice(event.target.value)}
              />
              {!validPrice && (
                <p className="field-error" id="price-error" role="alert">
                  Price must be greater than zero.
                </p>
              )}
            </div>
          </div>

          <p className="order-estimate">
            Approx. order value <strong>{formatINR(isValidOrder ? quantity * price : 0)}</strong>
          </p>
          {orderError && <p className="field-error" role="alert">{orderError}</p>}

          <div className="order-dialog-actions">
            <button type="button" className="btn btn-grey" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button
              type="submit"
              className={`btn ${order.mode === "SELL" ? "btn-sell" : "btn-blue"}`}
              disabled={!isValidOrder || isSubmitting}
            >
              {isSubmitting ? "Submitting…" : `${order.mode} order`}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default BuyActionWindow;
