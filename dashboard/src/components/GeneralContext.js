import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircleOutline } from "@mui/icons-material";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openOrderWindow: () => {},
  closeOrderWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toastInstrument, setToastInstrument] = useState("");

  const openOrderWindow = useCallback((uid, mode, price) => {
    setSelectedOrder({ uid, mode, price });
  }, []);

  const closeOrderWindow = useCallback(() => {
    setSelectedOrder(null);
  }, []);

  const handleOrderSuccess = useCallback((uid) => {
    setSelectedOrder(null);
    setToastInstrument(uid);
  }, []);

  useEffect(() => {
    if (!toastInstrument) return undefined;
    const timer = window.setTimeout(() => setToastInstrument(""), 6000);
    return () => window.clearTimeout(timer);
  }, [toastInstrument]);

  return (
    <GeneralContext.Provider value={{ openOrderWindow, closeOrderWindow }}>
      {children}
      {selectedOrder && (
        <BuyActionWindow
          order={selectedOrder}
          onClose={closeOrderWindow}
          onSuccess={handleOrderSuccess}
        />
      )}
      {toastInstrument && (
        <div className="order-toast" role="status">
          <span className="toast-check">
            <CheckCircleOutline aria-hidden="true" />
          </span>
          <span>Order placed for {toastInstrument}</span>
          <Link to="/orders">View orders</Link>
          <button
            type="button"
            aria-label="Dismiss order confirmation"
            onClick={() => setToastInstrument("")}
          >
            ×
          </button>
        </div>
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
