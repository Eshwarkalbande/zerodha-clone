import React from "react";

const Apps = () => (
  <section className="empty-state-card apps-empty-state">
    <div className="empty-icon" aria-hidden="true">
      <img src="/media/images/empty-apps.png" alt="" />
    </div>
    <h1>Coming soon</h1>
    <p className="apps-demo-label">Demo apps</p>
    <p>Additional integrations are not available in this educational demo.</p>
    <span className="demo-badge">Demo only</span>
  </section>
);

export default Apps;
