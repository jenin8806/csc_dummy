import React, { useState } from 'react';
import { ArrowRight, Award, Bug, Code, KeyRound, Landmark, Search, Shield, X } from 'lucide-react';
import adaniAchievementImg from '../assets/adani-achievement.jpg';

export default function AchievementsSection() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="achievements-section reveal-on-scroll" id="achievements">
      <div className="section-container">
        <header className="section-header">
          <h2 className="section-title"><span className="copper-text">Achievements</span></h2>
        </header>

        {/* Clean Standard Card (Concise default view) */}
        <div className="achievement-spotlight-card">
          <div className="achievement-spotlight-grid">
            {/* Left: Grayscale Photo Container */}
            <div className="achievement-photo-frame">
              <div className="achievement-photo-wrapper">
                <img
                  src={adaniAchievementImg}
                  alt="CSC Team representing Nirma University at Adani CTF"
                  className="achievement-img grayscale-hover"
                  loading="lazy"
                />
                <div className="achievement-photo-overlay" />
              </div>
            </div>

            {/* Right: Clean Brief Intelligence */}
            <div className="achievement-info-content">
              <h3 className="achievement-headline">
                Adani CTF Championship
              </h3>

              <div className="achievement-meta-row">
                <div className="achievement-meta-item">
                  <Landmark aria-hidden="true" />
                  <span>Represented <strong>Nirma University</strong></span>
                </div>
                <div className="achievement-meta-item">
                  <Shield aria-hidden="true" />
                  <span>Hosted by <strong>Adani Group</strong></span>
                </div>
              </div>

              <p className="achievement-desc">
                The team placed <strong>first runner-up</strong> and won <strong>₹3,00,000</strong>.
              </p>

              {/* View Details Text Link */}
              <div className="achievement-action-row">
                <button type="button" className="view-details-text-link" onClick={() => setShowModal(true)}>
                  View details <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enlarged Details Modal */}
      {showModal && (
        <div className="achievement-modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="achievement-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-dialog-title"
          >
            {/* Modal Header */}
            <div className="achievement-modal-header">
              <div className="modal-header-left">
                <h3 className="modal-header-title" id="achievement-dialog-title">Adani CTF Championship</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
              >
                <X aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="achievement-modal-body">
              <div className="modal-photo-frame">
                <img
                  src={adaniAchievementImg}
                  alt="CSC Team Award Ceremony at Adani CTF"
                  className="modal-photo-img grayscale-hover"
                />
                <div className="modal-photo-caption">
                  <span>Cyber Security Club Team at the Adani CTF Award Ceremony</span>
                </div>
              </div>

              <div className="modal-details-text">
                <h3 className="modal-title">
                  Adani National Inter University CTF Championship
                </h3>
                
                <div className="achievement-meta-row" style={{ marginBottom: '14px' }}>
                  <div className="achievement-meta-item">
                    <Landmark aria-hidden="true" />
                    <span>Institute <strong>Nirma University</strong></span>
                  </div>
                  <div className="achievement-meta-item">
                    <Award aria-hidden="true" />
                    <span>Hosted by <strong>Adani Group</strong></span>
                  </div>
                </div>

                <p className="modal-paragraph">
                  Students from Nirma University competed against university teams from across India in challenges covering web security, binary analysis, network forensics, and cryptography.
                </p>

                {/* Key Metrics */}
                <div className="achievement-metrics-grid">
                  <div className="achievement-metric-box">
                    <span className="metric-box-val">₹3,00,000</span>
                    <span className="metric-box-lbl">Cash Prize Won</span>
                  </div>
                  <div className="achievement-metric-box">
                    <span className="metric-box-val">first runner-up</span>
                    <span className="metric-box-lbl">National Podium</span>
                  </div>
                  <div className="achievement-metric-box">
                    <span className="metric-box-val">Nirma University</span>
                    <span className="metric-box-lbl">Delegation</span>
                  </div>
                </div>

                {/* Categories */}
                <div className="achievement-tags" style={{ marginTop: '16px' }}>
                  <span className="achieve-tag"><Code aria-hidden="true" /> Web Exploitation</span>
                  <span className="achieve-tag"><Bug aria-hidden="true" /> Binary PWN</span>
                  <span className="achieve-tag"><KeyRound aria-hidden="true" /> Cryptography</span>
                  <span className="achieve-tag"><Search aria-hidden="true" /> Digital Forensics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
