import React from "react";
import { SUPPORT_SECTIONS as supportSections } from "../../data/supportTopics";

function CreateTicket({ searchTerm, onClearSearch }) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleSections = supportSections
    .map((section) => ({
      ...section,
      topics: section.topics.filter(([topic]) =>
        topic.toLowerCase().includes(normalizedSearch)
      ),
    }))
    .filter((section) => section.topics.length > 0);
  const resultCount = visibleSections.reduce(
    (count, section) => count + section.topics.length,
    0
  );

  return (
    <section className="container py-5 support-topics">
      <h2 className="fs-2 mb-2">Demo help topics</h2>
      <p className="text-muted" role="status">
        {resultCount} {resultCount === 1 ? "topic" : "topics"} found
      </p>
      {visibleSections.length > 0 ? (
        <div className="row">
          {visibleSections.map((section) => (
            <div className="col-12 col-md-6 col-lg-4 p-3" key={section.title}>
              <h3 className="fs-5">
                <i className="fa-solid fa-circle-info me-2" aria-hidden="true" />
                {section.title}
              </h3>
              {section.topics.map(([topic, answer]) => (
                <details className="support-topic" key={topic}>
                  <summary>{topic}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div role="status">
          <p>No help topics match “{searchTerm}”.</p>
          <button type="button" className="btn btn-link p-0" onClick={onClearSearch}>
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default CreateTicket;
