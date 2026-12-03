import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { LEARN_ARTICLES, LEARN_CATEGORIES } from "../../data/learnArticles";
import { useAuth } from "../../AuthContext";
import { readCompletedSlugs } from "./learnProgress";
import Reveal from "../Reveal";

function ProgressRing({ completed, total }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? completed / total : 0;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="learn-progress-ring-card feature-card p-3 d-flex align-items-center gap-3">
      <svg
        width="68"
        height="68"
        viewBox="0 0 68 68"
        role="img"
        aria-label={`${completed} of ${total} articles completed`}
      >
        <circle
          cx="34"
          cy="34"
          r={radius}
          fill="none"
          stroke="var(--primary-soft)"
          strokeWidth="7"
        />
        <circle
          cx="34"
          cy="34"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="7"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 34 34)"
        />
        <text
          x="34"
          y="38"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="13"
          fontWeight="700"
        >
          {Math.round(ratio * 100)}%
        </text>
      </svg>
      <div>
        <div className="fw-bold" data-testid="learn-progress-summary">
          {completed} of {total} completed
        </div>
        <small className="text-muted">
          Progress saved locally on this device
        </small>
      </div>
    </div>
  );
}

ProgressRing.propTypes = {
  completed: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

function LearnPage({ initialLoadDelayMs = 180 }) {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [completedSlugs, setCompletedSlugs] = useState(() => readCompletedSlugs(user));
  const [isLoading, setIsLoading] = useState(initialLoadDelayMs > 0);

  useEffect(() => {
    setCompletedSlugs(readCompletedSlugs(user));
  }, [user]);

  useEffect(() => {
    if (initialLoadDelayMs <= 0) {
      setIsLoading(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsLoading(false), initialLoadDelayMs);
    return () => window.clearTimeout(timer);
  }, [initialLoadDelayMs]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return LEARN_ARTICLES;
    return LEARN_ARTICLES.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const completedCount = LEARN_ARTICLES.filter((article) =>
    completedSlugs.includes(article.slug)
  ).length;

  return (
    <main className="container py-5 page-fade-in">
      <Reveal className="mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge-chip mb-2">Interactive Academy</span>
            <h1 className="mb-1">Learn Market Fundamentals</h1>
            <p className="text-muted mb-0">
              Bite-sized original guides covering orders, risk, valuation, and mutual funds.
            </p>
          </div>
          <ProgressRing completed={completedCount} total={LEARN_ARTICLES.length} />
        </div>
      </Reveal>

      <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter articles by category">
        {LEARN_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`learn-filter-chip${isActive ? " is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="row g-4" aria-label="Loading articles">
          {[0, 1, 2, 3].map((n) => (
            <div className="col-12 col-md-6 col-lg-4" key={n}>
              <div className="feature-card p-3">
                <div className="skeleton-shimmer mb-3" style={{ height: 120 }} />
                <div className="skeleton-shimmer mb-2" style={{ height: 22, width: "80%" }} />
                <div className="skeleton-shimmer" style={{ height: 16, width: "60%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-4">
          {filteredArticles.map((article) => {
            const isDone = completedSlugs.includes(article.slug);
            return (
              <div className="col-12 col-md-6 col-lg-4" key={article.slug}>
                <article className="feature-card learn-article-card h-100 d-flex flex-column overflow-hidden">
                  <div
                    className="learn-card-thumb"
                    style={{ background: article.gradient }}
                    aria-hidden="true"
                  >
                    <img src={article.iconImage} alt="" />
                    {isDone && (
                      <span className="learn-done-pill">
                        <i className="fa-solid fa-check me-1" /> Done
                      </span>
                    )}
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
                      <span className="badge-chip">{article.level}</span>
                      <span className="text-muted" style={{ fontSize: "0.78rem" }}>
                        {article.category} · {article.readTimeMinutes} min read
                      </span>
                    </div>
                    <h2 className="fs-5 mb-2">{article.title}</h2>
                    <p className="text-muted flex-grow-1 mb-3" style={{ fontSize: "0.9rem" }}>
                      {article.summary}
                    </p>
                    <Link
                      to={`/learn/${article.slug}`}
                      className="btn-cta align-self-start"
                    >
                      {isDone ? "Review guide" : "Read guide"}{" "}
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

LearnPage.propTypes = {
  initialLoadDelayMs: PropTypes.number,
};

export default LearnPage;
