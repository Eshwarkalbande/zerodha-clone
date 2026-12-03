import React from "react";
import { Link } from "react-router-dom";
import { orders as sampleOrders } from "../data/data";
import {
  ApiFallbackNotice,
  ApiLoadingState,
  useApiData,
} from "../hooks/useApiData";

function formatOrderTime(createdAt) {
  if (!createdAt) return "—";
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

const Orders = () => {
  const ordersState = useApiData("/allOrders", sampleOrders);
  const orders = ordersState.data;

  return (
    <div className="orders">
      <ApiFallbackNotice
        visible={ordersState.usingFallback && ordersState.showFallbackNotice}
        onDismiss={ordersState.dismissFallbackNotice}
      />
      <ApiLoadingState loading={ordersState.loading} />
      {!ordersState.loading && orders.length === 0 && (
        <div className="no-orders orders-empty-state">
          <div className="empty-icon orders-empty-icon" aria-hidden="true">✦</div>
          <p>You haven't placed any orders today</p>
          <Link to="/" className="btn">Place your first order</Link>
        </div>
      )}
      {!ordersState.loading && orders.length > 0 && (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Mode</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td className="numeric-cell">{order.qty}</td>
                  <td className="numeric-cell">{Number(order.price).toFixed(2)}</td>
                  <td>
                    <span className={`mode-chip mode-${order.mode.toLowerCase()}`}>
                      {order.mode}
                    </span>
                  </td>
                  <td className="time-cell">{formatOrderTime(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
