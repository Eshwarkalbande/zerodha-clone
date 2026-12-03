import React, { useEffect, useMemo, useRef, useState } from "react";
import { BRAND } from "@stocknest/brand";
import PropTypes from "prop-types";
import { INITIAL_INDICES, INITIAL_STOCKS } from "../data/marketData";
import { SUPPORT_SECTIONS } from "../data/supportTopics";

const RECENT_STORAGE_KEY = "zerodha_recent_searches";
const MAX_RECENT = 5;

export function fuzzyMatchScore(query, target) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const text = String(target || "").toLowerCase();
  if (!text) return 0;

  if (text === q) return 120;
  if (text.startsWith(q)) return 100;
  if (text.includes(q)) return 70;

  // Subsequence fuzzy match
  let qi = 0;
  let gaps = 0;
  for (let i = 0; i < text.length && qi < q.length; i += 1) {
    if (text[i] === q[qi]) {
      qi += 1;
    } else if (qi > 0) {
      gaps += 1;
    }
  }
  if (qi === q.length) {
    return Math.max(10, 45 - gaps);
  }
  return 0;
}

export function buildCommandItems({ isAuthenticated, theme }) {
  const pages = [
    { id: "page-about", group: "Pages", label: "About", hint: "/about", icon: "fa-circle-info", type: "route", to: "/about" },
    { id: "page-product", group: "Pages", label: "Product", hint: "/product", icon: "fa-layer-group", type: "route", to: "/product" },
    { id: "page-pricing", group: "Pages", label: "Pricing", hint: "/pricing", icon: "fa-tags", type: "route", to: "/pricing" },
    { id: "page-support", group: "Pages", label: "Support", hint: "/support", icon: "fa-life-ring", type: "route", to: "/support" },
    { id: "page-calculators", group: "Pages", label: "Calculators", hint: "/calculators", icon: "fa-calculator", type: "route", to: "/calculators" },
    { id: "page-markets", group: "Pages", label: "Markets", hint: "/markets", icon: "fa-chart-line", type: "route", to: "/markets" },
    { id: "page-learn", group: "Pages", label: "Learn", hint: "/learn", icon: "fa-graduation-cap", type: "route", to: "/learn" },
    { id: "page-compare", group: "Pages", label: "Compare", hint: "/compare", icon: "fa-scale-balanced", type: "route", to: "/compare" },
  ];

  const stocks = [...INITIAL_INDICES, ...INITIAL_STOCKS].map((item) => ({
    id: `stock-${item.symbol}`,
    group: "Stocks",
    label: `${item.symbol} — ${item.name}`,
    hint: `₹${item.price.toLocaleString("en-IN")} (${item.changePct >= 0 ? "+" : ""}${item.changePct.toFixed(2)}%)`,
    keywords: `${item.symbol} ${item.name} ${item.sector || "index"}`,
    icon: "fa-arrow-trend-up",
    type: "route",
    to: "/markets",
  }));

  const supportItems = SUPPORT_SECTIONS.flatMap((section) =>
    section.topics.map(([topic, answer]) => ({
      id: `support-${topic}`,
      group: "Support topics",
      label: topic,
      hint: section.title,
      keywords: `${topic} ${answer} ${section.title}`,
      icon: "fa-circle-question",
      type: "route",
      to: "/support",
    }))
  );

  const actions = [
    {
      id: "action-theme",
      group: "Actions",
      label: `Toggle theme (switch to ${theme === "dark" ? "light" : "dark"} mode)`,
      hint: "Appearance",
      icon: theme === "dark" ? "fa-sun" : "fa-moon",
      type: "action",
      action: "toggle-theme",
    },
    {
      id: "action-assistant",
      group: "Actions",
      label: "Open AI Assistant",
      hint: "Gemini helper",
      icon: "fa-comments",
      type: "action",
      action: "open-assistant",
    },
  ];

  if (!isAuthenticated) {
    actions.push(
      {
        id: "action-login",
        group: "Actions",
        label: "Login to demo profile",
        hint: "/login",
        icon: "fa-right-to-bracket",
        type: "route",
        to: "/login",
      },
      {
        id: "action-signup",
        group: "Actions",
        label: "Open account (demo signup)",
        hint: "/signup",
        icon: "fa-user-plus",
        type: "route",
        to: "/signup",
      }
    );
  }

  return [...pages, ...stocks, ...supportItems, ...actions];
}

export function filterCommandItems(items, query) {
  const q = query.trim();
  if (!q) return items;
  return items
    .map((item) => {
      const score = Math.max(
        fuzzyMatchScore(q, item.label),
        fuzzyMatchScore(q, item.keywords || ""),
        fuzzyMatchScore(q, item.hint || "")
      );
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

function readRecentSearches() {
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(label) {
  try {
    const existing = readRecentSearches().filter((item) => item !== label);
    const updated = [label, ...existing].slice(0, MAX_RECENT);
    window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onToggleTheme,
  onOpenAssistant,
  isAuthenticated,
  theme,
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState(readRecentSearches);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const allItems = useMemo(
    () => buildCommandItems({ isAuthenticated, theme }),
    [isAuthenticated, theme]
  );
  const filteredItems = useMemo(
    () => filterCommandItems(allItems, query),
    [allItems, query]
  );

  const groupedSections = useMemo(() => {
    const order = ["Pages", "Stocks", "Support topics", "Actions"];
    const map = new Map();
    order.forEach((group) => map.set(group, []));
    filteredItems.forEach((item) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    });
    return order
      .map((group) => ({ group, items: map.get(group) || [] }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems]);

  const flatVisibleItems = useMemo(
    () => groupedSections.flatMap((section) => section.items),
    [groupedSections]
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      setRecentSearches(readRecentSearches());
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    const termToSave = query.trim() || item.label;
    setRecentSearches(saveRecentSearch(termToSave));
    onClose();
    if (item.type === "route") {
      onNavigate(item.to);
    } else if (item.action === "toggle-theme") {
      onToggleTheme();
    } else if (item.action === "open-assistant") {
      onOpenAssistant();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatVisibleItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % flatVisibleItems.length);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatVisibleItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + flatVisibleItems.length) % flatVisibleItems.length);
      }
      return;
    }
    if (event.key === "Enter" && flatVisibleItems.length > 0) {
      if (event.target === inputRef.current) {
        event.preventDefault();
        executeItem(flatVisibleItems[activeIndex] || flatVisibleItems[0]);
      }
      return;
    }
    if (event.key === "Tab" && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  if (!isOpen) return null;

  let runningIndex = -1;

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette search"
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-header">
          <i className="fa-solid fa-magnifying-glass text-muted" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="visually-hidden">
            Search pages, stocks, support topics, or actions
          </label>
          <input
            id="command-palette-input"
            ref={inputRef}
            type="search"
            className="cmd-input"
            placeholder="Search pages, stocks, support, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-activedescendant={
              flatVisibleItems[activeIndex]
                ? `cmd-item-${flatVisibleItems[activeIndex].id}`
                : undefined
            }
          />
          <button
            type="button"
            className="cmd-close-btn"
            aria-label="Close command palette"
            onClick={onClose}
          >
            Esc
          </button>
        </div>

        {!query.trim() && recentSearches.length > 0 && (
          <div className="cmd-recent" aria-label="Recent searches">
            <span className="text-muted me-2" style={{ fontSize: "0.75rem" }}>
              Recent:
            </span>
            {recentSearches.map((recent) => (
              <button
                key={recent}
                type="button"
                className="badge-chip border-0"
                onClick={() => setQuery(recent)}
              >
                {recent}
              </button>
            ))}
          </div>
        )}

        <div className="cmd-results" role="listbox" aria-label="Search results">
          {groupedSections.length === 0 ? (
            <p className="text-muted text-center py-4 mb-0">
              No matching results for “{query}”.
            </p>
          ) : (
            groupedSections.map((section) => (
              <div key={section.group} className="cmd-group">
                <div className="cmd-group-title">{section.group}</div>
                {section.items.map((item) => {
                  runningIndex += 1;
                  const itemIdx = runningIndex;
                  const isSelected = itemIdx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`cmd-item-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`cmd-result-item${isSelected ? " is-selected" : ""}`}
                      onMouseEnter={() => setActiveIndex(itemIdx)}
                      onClick={() => executeItem(item)}
                    >
                      <span className="cmd-result-main">
                        <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <span className="cmd-result-hint">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
        <p className="cmd-brand-hint">{BRAND.tagline}</p>
      </div>
    </div>
  );
}

CommandPalette.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
  onOpenAssistant: PropTypes.func.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  theme: PropTypes.string.isRequired,
};

export default CommandPalette;
