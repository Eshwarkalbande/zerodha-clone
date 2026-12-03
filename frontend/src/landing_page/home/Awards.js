import React from "react";
import { Link } from "react-router-dom";
import useRevealOnScroll from "../useRevealOnScroll";

const MARKET_EXAMPLES = [
  {
    title: "Stocks",
    description: "Sample equity prices",
    image: "/media/images/market-stocks.png",
  },
  {
    title: "Derivatives",
    description: "Index and options examples",
    image: "/media/images/market-derivatives.png",
  },
  {
    title: "Commodities",
    description: "Commodity market examples",
    image: "/media/images/market-commodities.png",
  },
  {
    title: "Currencies",
    description: "Currency market examples",
    image: "/media/images/market-currencies.png",
  },
  {
    title: "Funds",
    description: "Fund investment examples",
    image: "/media/images/market-funds.png",
  },
  {
    title: "Bonds",
    description: "Fixed-income examples",
    image: "/media/images/market-bonds.png",
  },
];

function Awards() {
  const revealRef = useRevealOnScroll();

  return (
    <section
      className="container market-examples-section reveal-on-scroll"
      ref={revealRef}
      aria-labelledby="market-examples-title"
    >
      <div className="market-examples-panel">
        <div className="market-examples-header">
          <div className="market-examples-copy">
            <span className="market-examples-eyebrow">Market categories</span>
            <h2 id="market-examples-title">Explore a sample market dashboard</h2>
            <p>
              This educational demo includes sample views for equities,
              derivatives, funds, bonds, and government securities.
            </p>
          </div>
          <Link to="/markets" className="market-examples-button">
            Browse sample markets
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <div className="market-examples-grid">
          {MARKET_EXAMPLES.map((example) => (
            <article className="market-example-card" key={example.title}>
              <span className="market-example-icon" aria-hidden="true">
                <img src={example.image} alt="" />
              </span>
              <span className="market-example-copy">
                <span className="market-example-title">{example.title}</span>
                <span className="market-example-description">
                  {example.description}
                </span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Awards;
