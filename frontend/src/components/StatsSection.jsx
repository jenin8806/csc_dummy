import React from 'react';

export default function StatsSection() {
  return (
    <section className="stats-section reveal-on-scroll" id="stats">
      <div className="section-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">Top #10</div>
            <div className="stat-label">National CTF Rankings</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">650+</div>
            <div className="stat-label">Active Student Researchers</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">45+</div>
            <div className="stat-label">Vulnerabilities Patched & Disclosed</div>
          </div>

          <div className="stat-card">
            <div className="stat-number">30+</div>
            <div className="stat-label">Annual Bootcamps & WarGames</div>
          </div>
        </div>
      </div>
    </section>
  );
}
