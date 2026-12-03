import React, { useId, useState } from "react";
import PropTypes from "prop-types";
import {
  calculateBrokerage,
  calculateLumpsum,
  calculateMargin,
  calculateSIP,
  clampNumber,
} from "./formulas";
import useCountUp from "../../hooks/useCountUp";
import Reveal from "../Reveal";

const TABS = [
  { id: "brokerage", label: "Brokerage" },
  { id: "sip", label: "SIP" },
  { id: "lumpsum", label: "Lumpsum" },
  { id: "margin", label: "Margin" },
];

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);

function SliderNumberInput({
  label,
  value,
  min,
  max,
  step = 1,
  prefix = "",
  suffix = "",
  onChange,
}) {
  const inputId = useId();
  const sliderId = useId();

  const handleChange = (raw) => {
    if (raw === "") {
      onChange(min);
      return;
    }
    onChange(clampNumber(raw, min, max, min));
  };

  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
        <label htmlFor={inputId} className="form-label fw-semibold mb-0">
          {label}
        </label>
        <div className="input-group" style={{ maxWidth: "11.5rem" }}>
          {prefix && <span className="input-group-text">{prefix}</span>}
          <input
            id={inputId}
            type="number"
            className="form-control form-control-sm text-end"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => handleChange(e.target.value)}
          />
          {suffix && <span className="input-group-text">{suffix}</span>}
        </div>
      </div>
      <label htmlFor={sliderId} className="visually-hidden">
        {label} slider
      </label>
      <input
        id={sliderId}
        type="range"
        className="calc-slider"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => handleChange(e.target.value)}
      />
      <div className="d-flex justify-content-between text-muted" style={{ fontSize: "0.75rem" }}>
        <span>
          {prefix}
          {min.toLocaleString("en-IN")}
          {suffix}
        </span>
        <span>
          {prefix}
          {max.toLocaleString("en-IN")}
          {suffix}
        </span>
      </div>
    </div>
  );
}

SliderNumberInput.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  min: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  step: PropTypes.number,
  prefix: PropTypes.string,
  suffix: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

function CountUpCurrency({ value, className = "" }) {
  const animated = useCountUp(value, 350);
  return <span className={className}>{formatINR(animated)}</span>;
}

CountUpCurrency.propTypes = {
  value: PropTypes.number.isRequired,
  className: PropTypes.string,
};

function SipDonut({ invested, returns }) {
  const total = invested + returns;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const investedFraction = total > 0 ? invested / total : 1;
  const returnsLength = circumference * (1 - investedFraction);

  return (
    <div className="d-flex flex-column align-items-center my-3">
      <svg
        width="148"
        height="148"
        viewBox="0 0 148 148"
        role="img"
        aria-label={`Invested ${formatINR(invested)} vs estimated returns ${formatINR(returns)}`}
      >
        <circle
          cx="74"
          cy="74"
          r={radius}
          fill="none"
          stroke="var(--primary-soft)"
          strokeWidth="18"
        />
        <circle
          cx="74"
          cy="74"
          r={radius}
          fill="none"
          stroke="var(--profit-text)"
          strokeWidth="18"
          strokeDasharray={`${returnsLength} ${circumference}`}
          strokeLinecap="round"
          transform="rotate(-90 74 74)"
        />
        <text
          x="74"
          y="70"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="12"
          fontWeight="600"
        >
          Returns share
        </text>
        <text
          x="74"
          y="88"
          textAnchor="middle"
          fill="var(--profit-text)"
          fontSize="14"
          fontWeight="700"
        >
          {total > 0 ? `${Math.round((returns / total) * 100)}%` : "0%"}
        </text>
      </svg>
      <div className="d-flex gap-3 flex-wrap justify-content-center" style={{ fontSize: "0.82rem" }}>
        <span>
          <span
            className="d-inline-block rounded-circle me-1"
            style={{ width: 10, height: 10, background: "var(--primary-soft)", border: "1px solid var(--primary)" }}
            aria-hidden="true"
          />
          Invested
        </span>
        <span>
          <span
            className="d-inline-block rounded-circle me-1"
            style={{ width: 10, height: 10, background: "var(--profit-text)" }}
            aria-hidden="true"
          />
          Est. returns
        </span>
      </div>
    </div>
  );
}

SipDonut.propTypes = {
  invested: PropTypes.number.isRequired,
  returns: PropTypes.number.isRequired,
};

function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState("brokerage");

  // Brokerage state
  const [segment, setSegment] = useState("delivery");
  const [buyPrice, setBuyPrice] = useState(1250);
  const [sellPrice, setSellPrice] = useState(1340);
  const [quantity, setQuantity] = useState(50);

  // SIP state
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(10);

  // Lumpsum state
  const [lumpsumAmount, setLumpsumAmount] = useState(100000);
  const [lumpsumRate, setLumpsumRate] = useState(12);
  const [lumpsumYears, setLumpsumYears] = useState(10);

  // Margin state
  const [marginPrice, setMarginPrice] = useState(1450);
  const [marginQty, setMarginQty] = useState(100);
  const [marginPct, setMarginPct] = useState(20);

  const brokerageResult = calculateBrokerage({
    buyPrice,
    sellPrice,
    quantity,
    segment,
  });
  const sipResult = calculateSIP({
    monthlyAmount: sipMonthly,
    annualReturnRate: sipRate,
    years: sipYears,
  });
  const lumpsumResult = calculateLumpsum({
    amount: lumpsumAmount,
    annualReturnRate: lumpsumRate,
    years: lumpsumYears,
  });
  const marginResult = calculateMargin({
    price: marginPrice,
    quantity: marginQty,
    marginPercent: marginPct,
  });

  return (
    <main className="container py-5 page-fade-in">
      <Reveal className="mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge-chip mb-2">Interactive tools</span>
            <h1 className="mb-1">Financial Calculators</h1>
            <p className="text-muted mb-0">
              Estimate illustrative brokerage charges, SIP compounding, lumpsum growth, and order margin.
            </p>
          </div>
          <span className="demo-data-note">
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            Demo data, not real market prices or official broker quotes
          </span>
        </div>
      </Reveal>

      <div className="mb-4" role="tablist" aria-label="Calculator modes">
        <div className="calc-tabs">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`calc-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`calc-panel-${tab.id}`}
                className={`calc-tab-btn${isActive ? " is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "brokerage" && (
        <section
          id="calc-panel-brokerage"
          role="tabpanel"
          aria-labelledby="calc-tab-brokerage"
          className="row g-4 align-items-start"
        >
          <div className="col-12 col-lg-6">
            <div className="feature-card p-4">
              <h2 className="fs-5 mb-3">Trade inputs</h2>
              <div className="mb-3">
                <label htmlFor="calc-segment" className="form-label fw-semibold">
                  Segment
                </label>
                <select
                  id="calc-segment"
                  className="form-select"
                  value={segment}
                  onChange={(e) => setSegment(e.target.value)}
                >
                  <option value="delivery">Equity delivery</option>
                  <option value="intraday">Intraday</option>
                  <option value="fo">F&amp;O</option>
                </select>
              </div>
              <SliderNumberInput
                label="Buy price"
                value={buyPrice}
                min={1}
                max={25000}
                step={1}
                prefix="₹"
                onChange={setBuyPrice}
              />
              <SliderNumberInput
                label="Sell price"
                value={sellPrice}
                min={1}
                max={25000}
                step={1}
                prefix="₹"
                onChange={setSellPrice}
              />
              <SliderNumberInput
                label="Quantity"
                value={quantity}
                min={1}
                max={10000}
                step={1}
                onChange={setQuantity}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="feature-card calc-result-hero p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-muted fw-semibold">Net P&amp;L ({brokerageResult.segmentLabel})</span>
                <span className={brokerageResult.netPnL >= 0 ? "pill-profit" : "pill-loss"}>
                  {brokerageResult.netPnL >= 0 ? "Profit" : "Loss"}
                </span>
              </div>
              <div className="calc-hero-number mb-1" data-testid="brokerage-net-pnl">
                <CountUpCurrency value={brokerageResult.netPnL} />
              </div>
              <p className="text-muted mb-3" style={{ fontSize: "0.85rem" }}>
                Turnover: {formatINR(brokerageResult.turnover)} · Breakeven move: ₹{brokerageResult.breakevenPoints} / share
              </p>

              <div className="calc-breakdown-row">
                <span>Brokerage</span>
                <strong>{formatINR(brokerageResult.brokerage)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>STT</span>
                <strong>{formatINR(brokerageResult.stt)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>Exchange transaction charges</span>
                <strong>{formatINR(brokerageResult.exchangeCharges)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>GST (18%)</span>
                <strong>{formatINR(brokerageResult.gst)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>SEBI charges</span>
                <strong>{formatINR(brokerageResult.sebiCharges)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>Stamp duty</span>
                <strong>{formatINR(brokerageResult.stampDuty)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span className="fw-semibold">Total taxes &amp; charges</span>
                <strong data-testid="brokerage-total-charges">
                  {formatINR(brokerageResult.totalCharges)}
                </strong>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === "sip" && (
        <section
          id="calc-panel-sip"
          role="tabpanel"
          aria-labelledby="calc-tab-sip"
          className="row g-4 align-items-start"
        >
          <div className="col-12 col-lg-6">
            <div className="feature-card p-4">
              <h2 className="fs-5 mb-3">SIP parameters</h2>
              <SliderNumberInput
                label="Monthly investment"
                value={sipMonthly}
                min={500}
                max={200000}
                step={500}
                prefix="₹"
                onChange={setSipMonthly}
              />
              <SliderNumberInput
                label="Expected annual return"
                value={sipRate}
                min={1}
                max={30}
                step={0.5}
                suffix="%"
                onChange={setSipRate}
              />
              <SliderNumberInput
                label="Time period"
                value={sipYears}
                min={1}
                max={40}
                step={1}
                suffix=" yrs"
                onChange={setSipYears}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="feature-card calc-result-hero p-4">
              <span className="text-muted fw-semibold d-block mb-1">Total projected value</span>
              <div className="calc-hero-number mb-2" data-testid="sip-total-value">
                <CountUpCurrency value={sipResult.totalValue} />
              </div>
              <div className="calc-breakdown-row">
                <span>Invested amount ({sipResult.months} months)</span>
                <strong>{formatINR(sipResult.investedAmount)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>Estimated returns</span>
                <strong className="calc-hero-gain">{formatINR(sipResult.estimatedReturns)}</strong>
              </div>
              <SipDonut
                invested={sipResult.investedAmount}
                returns={sipResult.estimatedReturns}
              />
            </div>
          </div>
        </section>
      )}

      {activeTab === "lumpsum" && (
        <section
          id="calc-panel-lumpsum"
          role="tabpanel"
          aria-labelledby="calc-tab-lumpsum"
          className="row g-4 align-items-start"
        >
          <div className="col-12 col-lg-6">
            <div className="feature-card p-4">
              <h2 className="fs-5 mb-3">Lumpsum parameters</h2>
              <SliderNumberInput
                label="Total investment"
                value={lumpsumAmount}
                min={1000}
                max={10000000}
                step={1000}
                prefix="₹"
                onChange={setLumpsumAmount}
              />
              <SliderNumberInput
                label="Expected annual return"
                value={lumpsumRate}
                min={1}
                max={30}
                step={0.5}
                suffix="%"
                onChange={setLumpsumRate}
              />
              <SliderNumberInput
                label="Time period"
                value={lumpsumYears}
                min={1}
                max={40}
                step={1}
                suffix=" yrs"
                onChange={setLumpsumYears}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="feature-card calc-result-hero p-4">
              <span className="text-muted fw-semibold d-block mb-1">Future value</span>
              <div className="calc-hero-number mb-3" data-testid="lumpsum-future-value">
                <CountUpCurrency value={lumpsumResult.futureValue} />
              </div>
              <div className="calc-breakdown-row">
                <span>Invested amount</span>
                <strong>{formatINR(lumpsumResult.investedAmount)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>Estimated wealth gain</span>
                <strong className="calc-hero-gain">{formatINR(lumpsumResult.estimatedReturns)}</strong>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === "margin" && (
        <section
          id="calc-panel-margin"
          role="tabpanel"
          aria-labelledby="calc-tab-margin"
          className="row g-4 align-items-start"
        >
          <div className="col-12 col-lg-6">
            <div className="feature-card p-4">
              <h2 className="fs-5 mb-3">Position parameters</h2>
              <SliderNumberInput
                label="Instrument price"
                value={marginPrice}
                min={1}
                max={25000}
                step={1}
                prefix="₹"
                onChange={setMarginPrice}
              />
              <SliderNumberInput
                label="Quantity"
                value={marginQty}
                min={1}
                max={10000}
                step={1}
                onChange={setMarginQty}
              />
              <SliderNumberInput
                label="Margin requirement"
                value={marginPct}
                min={5}
                max={100}
                step={5}
                suffix="%"
                onChange={setMarginPct}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="feature-card calc-result-hero p-4">
              <span className="text-muted fw-semibold d-block mb-1">Required margin</span>
              <div className="calc-hero-number mb-3" data-testid="margin-required">
                <CountUpCurrency value={marginResult.requiredMargin} />
              </div>
              <div className="calc-breakdown-row">
                <span>Total order value</span>
                <strong>{formatINR(marginResult.totalOrderValue)}</strong>
              </div>
              <div className="calc-breakdown-row">
                <span>Effective leverage</span>
                <strong className="calc-hero-gain">{marginResult.leverage}x</strong>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default CalculatorsPage;
