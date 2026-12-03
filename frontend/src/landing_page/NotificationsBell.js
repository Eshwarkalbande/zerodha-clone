import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export const DEMO_NOTIFICATIONS = [
  {
    id: "notif-price-alert",
    type: "Price alert",
    iconImage: "/media/images/notif-alert.png",
    title: "RELIANCE crossed ₹2,940.00 (demo)",
    time: "2m ago",
    to: "/markets",
  },
  {
    id: "notif-order-executed",
    type: "Order executed",
    iconImage: "/media/images/notif-executed.png",
    title: "Simulated buy: 10 TCS @ ₹4,126.75",
    time: "18m ago",
    to: "/markets",
  },
  {
    id: "notif-new-article",
    type: "New article",
    iconImage: "/media/images/notif-article.png",
    title: "New guide: Position Sizing & Stop-Loss Limits",
    time: "1h ago",
    to: "/learn/position-sizing-and-risk-limits",
  },
  {
    id: "notif-account-tip",
    type: "Account tip",
    iconImage: "/media/images/notif-tip.png",
    title: "Tip: Estimate fees in Brokerage & SIP Calculators",
    time: "1d ago",
    to: "/calculators",
  },
];

function getStorageKey(user) {
  const key = user?.id || user?.email || "default";
  return `zerodha_notif_state_${String(key).toLowerCase()}`;
}

function readNotificationState(user) {
  try {
    const raw = window.localStorage.getItem(getStorageKey(user));
    const parsed = JSON.parse(raw || "{}");
    return {
      readIds: Array.isArray(parsed.readIds) ? parsed.readIds : [],
      cleared: Boolean(parsed.cleared),
    };
  } catch {
    return { readIds: [], cleared: false };
  }
}

function saveNotificationState(user, state) {
  try {
    window.localStorage.setItem(getStorageKey(user), JSON.stringify(state));
  } catch {
    // Ignore storage failures.
  }
}

function NotificationsBell({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifState, setNotifState] = useState(() => readNotificationState(user));
  const containerRef = useRef(null);

  useEffect(() => {
    setNotifState(readNotificationState(user));
  }, [user]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const items = notifState.cleared ? [] : DEMO_NOTIFICATIONS;
  const unreadCount = items.filter((item) => !notifState.readIds.includes(item.id)).length;

  const updateState = (next) => {
    setNotifState(next);
    saveNotificationState(user, next);
  };

  const markAsRead = (id) => {
    if (notifState.readIds.includes(id)) return;
    updateState({
      ...notifState,
      readIds: [...notifState.readIds, id],
    });
  };

  const markAllRead = () => {
    updateState({
      ...notifState,
      readIds: DEMO_NOTIFICATIONS.map((item) => item.id),
    });
  };

  const clearAll = () => {
    updateState({
      readIds: DEMO_NOTIFICATIONS.map((item) => item.id),
      cleared: true,
    });
  };

  const resetDemoNotifications = () => {
    updateState({ readIds: [], cleared: false });
  };

  return (
    <li className="nav-item notif-menu" ref={containerRef}>
      <button
        type="button"
        className="nav-link nav-link-bell"
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <i className="fa-solid fa-bell" aria-hidden="true" />
        <span className="d-lg-none">Notifications</span>
        {unreadCount > 0 && (
          <span className="notif-badge" data-testid="notif-unread-badge">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="notif-dropdown"
          role="dialog"
          aria-label="Demo notifications"
        >
          <div className="notif-dropdown-header">
            <span className="fw-bold">Notifications</span>
            <div className="d-flex gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 text-decoration-none"
                  onClick={markAllRead}
                >
                  Mark all read
                </button>
              )}
              {items.length > 0 && (
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 text-muted text-decoration-none"
                  onClick={clearAll}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {items.length === 0 ? (
            <div className="p-3 text-center">
              <p className="text-muted mb-2" style={{ fontSize: "0.86rem" }}>
                You’re all caught up. No notifications.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill"
                onClick={resetDemoNotifications}
              >
                Restore demo alerts
              </button>
            </div>
          ) : (
            <ul className="notif-list">
              {items.map((item) => {
                const isRead = notifState.readIds.includes(item.id);
                return (
                  <li
                    key={item.id}
                    className={`notif-item${isRead ? " is-read" : " is-unread"}`}
                  >
                    <Link
                      to={item.to}
                      className="notif-item-link"
                      onClick={() => {
                        markAsRead(item.id);
                        setIsOpen(false);
                      }}
                    >
                      <span className="notif-item-icon" aria-hidden="true">
                        <img src={item.iconImage} alt="" />
                      </span>
                      <span className="notif-item-body">
                        <span className="notif-item-meta">
                          {item.type} · {item.time}
                        </span>
                        <span className="notif-item-title">{item.title}</span>
                      </span>
                    </Link>
                    {!isRead && (
                      <button
                        type="button"
                        className="notif-mark-btn"
                        aria-label={`Mark "${item.title}" as read`}
                        onClick={() => markAsRead(item.id)}
                      >
                        •
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </li>
  );
}

NotificationsBell.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
};

export default NotificationsBell;
