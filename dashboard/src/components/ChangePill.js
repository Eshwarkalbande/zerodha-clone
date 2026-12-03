import React from "react";
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
import { formatINR } from "../utils/formatters";

function ChangePill({ value, currency = false }) {
  const numericValue =
    typeof value === "number" ? value : Number.parseFloat(value);
  const isPositive = numericValue > 0;
  const isNegative = numericValue < 0;
  const Arrow = isNegative ? ArrowDownward : ArrowUpward;
  const className = isNegative ? "loss" : isPositive ? "profit" : "neutral";
  const formattedValue = currency
    ? formatINR(Math.abs(numericValue))
    : `${Math.abs(numericValue).toFixed(2)}%`;

  return (
    <span className={`change-pill ${className}`}>
      {numericValue !== 0 && <Arrow aria-hidden="true" />}
      <span>
        {isPositive ? "+" : isNegative ? "−" : ""}
        {formattedValue}
      </span>
    </span>
  );
}

export default ChangePill;
