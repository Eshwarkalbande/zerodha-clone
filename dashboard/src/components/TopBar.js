import React from "react";
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
import Tooltip from "@mui/material/Tooltip";
import { BRAND } from "@stocknest/brand";
import config from "../config";
import Menu from "./Menu";

const TopBar = ({ user }) => {
  const sampleDataTooltip = (
    <span>
      <span>Sample data</span>
      <span className="topbar-tooltip-tagline">{BRAND.tagline}</span>
    </span>
  );

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <header className="topbar-container">
      <a href={config.landingUrl} className="dashboard-brand" aria-label="Frontend home">
        <img src="/logo.png" alt={`${BRAND.name} logo`} />
      </a>
      <Menu />
      <div className="indices-container">
        <Tooltip title={sampleDataTooltip} placement="bottom" arrow>
          <div className="index-chip index-up">
            <span className="index">NIFTY 50</span>
            <span className="index-points">22,453.90</span>
            <span className="percent">
              <ArrowUpward aria-hidden="true" />
              +0.46%
            </span>
          </div>
        </Tooltip>
        <Tooltip title={sampleDataTooltip} placement="bottom" arrow>
          <div className="index-chip index-down">
            <span className="index">SENSEX</span>
            <span className="index-points">74,110.20</span>
            <span className="percent">
              <ArrowDownward aria-hidden="true" />
              -0.12%
            </span>
          </div>
        </Tooltip>
      </div>
      <div className="profile" aria-label={`Signed in as ${user?.name || "user"}`}>
        <div className="avatar" aria-hidden="true">{initials || "U"}</div>
        <span className="username">{user?.name || "User"}</span>
      </div>
    </header>
  );
};

export default TopBar;
