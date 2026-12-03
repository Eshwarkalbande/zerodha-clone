import React, { useEffect, useRef, useState } from "react";
import config from "../../config";
import ExternalLink from "../ExternalLink";
import useRevealOnScroll from "../useRevealOnScroll";
import Hero from "./Hero";
import {
  ABOUT_FAQS,
  ABOUT_STATS,
  GITHUB_PROFILE_URL,
  HOW_IT_WORKS_STEPS,
  LINKEDIN_PLACEHOLDER_URL,
  TECH_STACK_TABS,
  WHATS_INSIDE_FEATURES,
} from "./aboutData";
import "./about.css";

function AnimatedStatCard({ stat, isActive }) {
  const [displayValue, setDisplayValue] = useState(() =>
    typeof window !== "undefined" && !("IntersectionObserver" in window)
      ? stat.target
      : 0
  );

  useEffect(() => {
    if (!isActive) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof window === "undefined" ||
      typeof window.requestAnimationFrame !== "function"
    ) {
      setDisplayValue(stat.target);
      return undefined;
    }

    let frameId = 0;
    let startTime = null;
    const duration = 700;

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(stat.target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.target);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [isActive, stat.target]);

  return (
    <article className="about-stat-card">
      <div className="about-stat-value">
        {displayValue}
        {stat.suffix}
      </div>
      <h3 className="about-stat-label">{stat.label}</h3>
      <p className="about-stat-detail">{stat.detail}</p>
    </article>
  );
}

function TimelineStep({ item }) {
  const stepRef = useRevealOnScroll();

  return (
    <li ref={stepRef} className="about-timeline-item reveal-on-scroll">
      <span className="about-timeline-marker" aria-hidden="true">
        {item.step}
      </span>
      <div className="about-timeline-card">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </li>
  );
}

function AboutPage() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window)
  );
  const [activeTabId, setActiveTabId] = useState(TECH_STACK_TABS[0].id);
  const [openFaqId, setOpenFaqId] = useState(ABOUT_FAQS[0].id);

  useEffect(() => {
    const node = statsRef.current;
    if (!node || statsVisible) return undefined;

    if (!("IntersectionObserver" in window)) {
      setStatsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [statsVisible]);

  const activeTab =
    TECH_STACK_TABS.find((tab) => tab.id === activeTabId) || TECH_STACK_TABS[0];

  const handleFaqToggle = (id) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <main className="about-page">
      <Hero />

      <section
        ref={statsRef}
        className="container about-section"
        aria-labelledby="about-stats-heading"
      >
        <div className="about-section-head">
          <span className="market-examples-eyebrow">Project snapshot</span>
          <h2 id="about-stats-heading">Built as a complete learning workspace</h2>
        </div>
        <div className="about-stats-grid">
          {ABOUT_STATS.map((stat) => (
            <AnimatedStatCard key={stat.id} stat={stat} isActive={statsVisible} />
          ))}
        </div>
      </section>

      <section
        className="container about-section"
        aria-labelledby="about-inside-heading"
      >
        <div className="about-section-head">
          <span className="market-examples-eyebrow">What&apos;s inside</span>
          <h2 id="about-inside-heading">Explore every dashboard view</h2>
          <p className="about-section-sub">
            Hover or focus any card to preview details, and click to open that
            dashboard view.
          </p>
        </div>
        <div className="about-inside-grid">
          {WHATS_INSIDE_FEATURES.map((feature) => {
            const targetUrl = `${config.dashboardUrl}${feature.route}`;
            return (
              <a
                key={feature.id}
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about-inside-card"
                aria-label={`${feature.title}: ${feature.summary} (opens in a new tab)`}
              >
                <div className="about-inside-front">
                  <span className="about-inside-icon" aria-hidden="true">
                    <img src={feature.icon} alt="" />
                  </span>
                  <div className="about-inside-heading-row">
                    <h3>{feature.title}</h3>
                    <span className="about-inside-route">{feature.route}</span>
                  </div>
                  <p className="about-inside-summary">{feature.summary}</p>
                </div>
                <div className="about-inside-expand">
                  <div className="about-inside-expand-inner">
                    <p className="about-inside-detail">{feature.detail}</p>
                    <span className="about-inside-cta">
                      Open {feature.title}
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section
        className="container about-section"
        aria-labelledby="about-tech-heading"
      >
        <div className="about-section-head">
          <span className="market-examples-eyebrow">Tech stack</span>
          <h2 id="about-tech-heading">Packages powering the app</h2>
        </div>
        <div className="about-tech-panel">
          <div
            className="calc-tabs about-tech-tabs"
            role="tablist"
            aria-label="Tech stack categories"
          >
            {TECH_STACK_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tech-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`tech-panel-${tab.id}`}
                  className={`calc-tab-btn${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`tech-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`tech-tab-${activeTab.id}`}
            className="about-tech-body"
          >
            <p className="about-tech-why">{activeTab.why}</p>
            <div className="about-tech-badges">
              {activeTab.items.map((item) => (
                <span key={item.name} className="about-tech-badge">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="container about-section"
        aria-labelledby="about-flow-heading"
      >
        <div className="about-section-head">
          <span className="market-examples-eyebrow">How it works</span>
          <h2 id="about-flow-heading">End-to-end demo flow</h2>
        </div>
        <ol className="about-timeline">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <TimelineStep key={item.step} item={item} />
          ))}
        </ol>
      </section>

      <section
        className="container about-section"
        aria-labelledby="about-faq-heading"
      >
        <div className="about-section-head">
          <span className="market-examples-eyebrow">FAQ</span>
          <h2 id="about-faq-heading">Frequently asked questions</h2>
        </div>
        <div className="about-faq-list">
          {ABOUT_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-btn-${faq.id}`;
            return (
              <div
                key={faq.id}
                className={`about-faq-item${isOpen ? " is-open" : ""}`}
              >
                <h3 className="about-faq-heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="about-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleFaqToggle(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="about-faq-chevron" aria-hidden="true">
                      <i
                        className={`fa-solid ${isOpen ? "fa-chevron-up" : "fa-chevron-down"}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="about-faq-panel"
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="container about-section"
        aria-labelledby="about-builder-heading"
      >
        <div className="about-builder-card">
          <div className="about-builder-avatar" aria-hidden="true">
            EK
          </div>
          <div className="about-builder-info">
            <span className="market-examples-eyebrow">Built by</span>
            <h2 id="about-builder-heading">Eshwar Kalbande</h2>
            <p className="about-builder-role">
              B.Tech Computer Engineering student · Nagpur
            </p>
            <p className="about-builder-bio">
              Passionate about building full-stack web applications and clean,
              accessible financial interfaces.
            </p>
          </div>
          <div className="about-builder-links">
            <ExternalLink
              href={GITHUB_PROFILE_URL}
              className="btn-cta about-btn-primary"
            >
              GitHub
            </ExternalLink>
            <ExternalLink
              href={LINKEDIN_PLACEHOLDER_URL}
              className="about-btn-secondary"
            >
              LinkedIn
            </ExternalLink>
          </div>
        </div>
      </section>

      <section className="container about-disclaimer-wrap" aria-label="Disclaimer">
        <p className="about-disclaimer">
          Educational project. Not affiliated with Zerodha or any brokerage. All
          data is sample data.
        </p>
      </section>
    </main>
  );
}

export default AboutPage;
