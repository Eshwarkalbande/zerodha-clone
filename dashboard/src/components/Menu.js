import React from "react";
import { NavLink } from "react-router-dom";
import {
  AccountBalanceWalletOutlined,
  AppsOutlined,
  DashboardOutlined,
  PaymentsOutlined,
  ReceiptLongOutlined,
  ShowChartOutlined,
} from "@mui/icons-material";

const Menu = () => {
  const menuItems = [
    { path: "/", label: "Dashboard", end: true, Icon: DashboardOutlined },
    { path: "/orders", label: "Orders", Icon: ReceiptLongOutlined },
    { path: "/holdings", label: "Holdings", Icon: AccountBalanceWalletOutlined },
    { path: "/positions", label: "Positions", Icon: ShowChartOutlined },
    { path: "/funds", label: "Funds", Icon: PaymentsOutlined },
    { path: "/apps", label: "Apps", Icon: AppsOutlined },
  ];

  return (
    <div className="menu-container">
      <div className="menus">
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <ul>
            {menuItems.map(({ path, label, end, Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={end}
                  className={({ isActive }) =>
                    isActive ? "menu selected" : "menu"
                  }
                >
                  <Icon className="menu-icon" aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Menu;
