import React, { useContext, useMemo, useState } from "react";
import { Tooltip } from "@mui/material";
import {
  BarChartOutlined,
  Close,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
  SearchOutlined,
} from "@mui/icons-material";

import GeneralContext from "./GeneralContext";
import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const chartData = {
  labels: watchlist.map((stock) => stock.name),
  datasets: [
    {
      label: "Sample price",
      data: watchlist.map((stock) => stock.price),
      backgroundColor: [
        "rgba(255, 99, 132, 0.5)",
        "rgba(54, 162, 235, 0.5)",
        "rgba(255, 206, 86, 0.5)",
        "rgba(75, 192, 192, 0.5)",
        "rgba(153, 102, 255, 0.5)",
        "rgba(255, 159, 64, 0.5)",
      ],
      borderWidth: 1,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "65%",
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        boxWidth: 8,
        boxHeight: 8,
        padding: 8,
        color: "#6b7280",
        font: { size: 10 },
      },
    },
  },
};

const WatchList = () => {
  const [search, setSearch] = useState("");
  const filteredWatchlist = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query
      ? watchlist.filter((stock) => stock.name.toLowerCase().includes(query))
      : watchlist;
  }, [search]);

  return (
    <aside className="watchlist-container" aria-label="Sample watchlist">
      <div className="search-container">
        <label className="visually-hidden" htmlFor="watchlist-search">
          Search watchlist
        </label>
        <SearchOutlined className="search-icon" aria-hidden="true" />
        <input
          type="search"
          name="search"
          id="watchlist-search"
          placeholder="Search instruments"
          className="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear watchlist search"
            onClick={() => setSearch("")}
          >
            <Close aria-hidden="true" />
          </button>
        )}
        <span className="counts" aria-live="polite">
          {filteredWatchlist.length} / {watchlist.length}
        </span>
      </div>

      <ul className="list">
        {filteredWatchlist.map((stock) => (
          <WatchListItem stock={stock} key={stock.name} />
        ))}
        {filteredWatchlist.length === 0 && (
          <li className="watchlist-empty">No instruments match this search.</li>
        )}
      </ul>

      <section className="watchlist-chart-card" aria-label="Sample price mix">
        <h2>Price mix (sample data)</h2>
        <div className="watchlist-chart">
          <DoughnutChart data={chartData} options={chartOptions} />
        </div>
      </section>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const percent = Number.parseFloat(stock.percent);
  const formattedPercent = `${percent > 0 ? "+" : ""}${percent.toFixed(2)}%`;
  const Arrow = stock.isDown ? KeyboardArrowDown : KeyboardArrowUp;
  const changeClass = stock.isDown ? "loss" : "profit";

  return (
    <li className="watchlist-item" tabIndex={0}>
      <div className="item">
        <div className="stock-details">
          <span className="stock-name">{stock.name}</span>
          <span className={`change-chip ${changeClass}`}>
            <Arrow aria-hidden="true" />
            {formattedPercent}
          </span>
        </div>
        <div className="item-info">
          <span className="price">{Number(stock.price).toFixed(2)}</span>
          <Arrow className={`price-arrow ${changeClass}`} aria-hidden="true" />
        </div>
      </div>
      <WatchListActions stock={stock} />
    </li>
  );
};

const WatchListActions = ({ stock }) => {
  const { openOrderWindow } = useContext(GeneralContext);

  return (
    <div className="actions">
      <Tooltip title="Buy" placement="top" arrow>
        <button
          type="button"
          className="buy"
          aria-label={`Buy ${stock.name}`}
          onClick={() => openOrderWindow(stock.name, "BUY", stock.price)}
        >
          Buy
        </button>
      </Tooltip>
      <Tooltip title="Sell" placement="top" arrow>
        <button
          type="button"
          className="sell"
          aria-label={`Sell ${stock.name}`}
          onClick={() => openOrderWindow(stock.name, "SELL", stock.price)}
        >
          Sell
        </button>
      </Tooltip>
      <Tooltip title="Demo only" placement="top" arrow>
        <span>
          <button type="button" className="action" disabled aria-label="Analytics (demo only)">
            <BarChartOutlined className="icon" />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Demo only" placement="top" arrow>
        <span>
          <button type="button" className="action" disabled aria-label="More actions (demo only)">
            <MoreHoriz className="icon" />
          </button>
        </span>
      </Tooltip>
    </div>
  );
};
