import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LEARN_ARTICLES } from "../../data/learnArticles";
import { useAuth } from "../../AuthContext";
import { readCompletedSlugs, toggleSlugCompleted } from "./learnProgress";

function LearnArticlePage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [readProgress, setReadProgress] = useState(0);
  const [completedSlugs, setCompletedSlugs] = useState(() => readCompletedSlugs(user));

  const articleIndex = LEARN_ARTICLES.findIndex((item) => item.slug === slug);
  const article = articleIndex >= 0 ? LEARN_ARTICLES[articleIndex] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex + 1 < LEARN_ARTICLES.length
      ? LEARN_ARTICLES[articleIndex + 1]
      : null;

  useEffect(() => {
    setCompletedSlugs(readCompletedSlugs(user));
  }, [user]);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(Math.round(pct));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [slug]);

  if (!article) {
    return (
      <main className="container py-5 page-fade-in">
        <div className="feature-card p-4 text-center">
          <h1>Article not found</h1>
          <p className="text-muted">The requested learning guide does not exist.</p>
          <Link to="/learn" className="btn-cta">
            Back to Learn
          </Link>
        </div>
      </main>
    );
  }

  const isCompleted = completedSlugs.includes(article.slug);

  const handleToggleComplete = () => {
    setCompletedSlugs(toggleSlugCompleted(user, article.slug));
  };

  return (
    <div className="page-fade-in">
      <div
        className="learn-reading-progress"
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuenow={readProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="learn-reading-progress-bar"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="container py-5" style={{ maxWidth: "820px" }}>
        <div className="mb-3">
          <Link to="/learn" className="text-decoration-none fw-semibold">
            <i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />
            All learning guides
          </Link>
        </div>

        <article className="feature-card p-4 p-md-5">
          <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <span className="badge-chip">{article.level}</span>
            <span className="badge-chip">{article.category}</span>
            <span className="text-muted" style={{ fontSize: "0.85rem" }}>
              {article.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="mb-3">{article.title}</h1>
          <p className="lead text-muted mb-4">{article.summary}</p>

          {article.sections.map((section) => (
            <section key={section.heading} className="mb-4">
              <h2 className="fs-4 mb-2">{section.heading}</h2>
              <p className="mb-0">{section.body}</p>
            </section>
          ))}

          <hr className="my-4" />

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <button
              type="button"
              className={isCompleted ? "btn btn-success rounded-pill px-4" : "btn-cta"}
              aria-pressed={isCompleted}
              onClick={handleToggleComplete}
            >
              <i
                className={`fa-solid ${isCompleted ? "fa-circle-check" : "fa-check"} me-2`}
                aria-hidden="true"
              />
              {isCompleted ? "Completed" : "Mark as complete"}
            </button>

            {nextArticle && (
              <Link
                to={`/learn/${nextArticle.slug}`}
                className="btn btn-outline-secondary rounded-pill"
              >
                Next: {nextArticle.title}{" "}
                <i className="fa-solid fa-arrow-right ms-1" aria-hidden="true" />
              </Link>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}

export default LearnArticlePage;
