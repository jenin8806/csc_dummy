import React, { useState, useEffect } from 'react';

export default function HeroSection({ onOpenModal }) {
  const specializations = [
    'Security Engineering',
    'Offensive Red Teaming',
    'Cryptography & ZK',
    'Binary Exploitation (PWN)',
    'Cloud Security & DFIR',
    'Competitive CTF Squad'
  ];

  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const current = specializations[index];

    if (isDeleting) {
      timeout = setTimeout(() => {
        setText(current.substring(0, text.length - 1));
      }, 35);
    } else {
      timeout = setTimeout(() => {
        setText(current.substring(0, text.length + 1));
      }, 70);
    }

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setIndex((index + 1) % specializations.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

  return (
    <section className="hero-section reveal-on-scroll" id="hero">
      <div className="hero-container">
        {/* Left: Prominent Headline and Meta */}
        <div className="hero-content">
          {/* Top Institutional Badge */}
          <div className="hero-meta-badge">
            <span className="meta-status-pill">
              <span className="meta-dot" />
              RECRUITMENT ACTIVE 2026-27
            </span>
            <span className="meta-location">23.02° N, 72.57° E — AHMEDABAD</span>
          </div>

          {/* Massive Architectural Typography (Filled + Stroke Outline) */}
          <div className="hero-big-title">
            <div className="title-line-solid">
              CYBER <span className="title-line-accent">SECURITY</span>
            </div>
            <div className="title-line-stroke">
              CLUB
            </div>
            <div className="title-line-sub">
              ITNU // NIRMA UNIVERSITY
            </div>
          </div>

          {/* Typewriter Specialization Line */}
          <div className="hero-typewriter-row">
            <span className="typewriter-intro">Specializing in</span>
            <span className="typewriter-dynamic">{text}</span>
            <span className="typewriter-cursor">|</span>
          </div>

          {/* Mission & Club Value Description */}
          <p className="hero-description">
            The premier student-led cybersecurity society at <strong>Institute of Technology, Nirma University</strong>. We bridge the gap between academic theory and real-world security engineering through hands-on defense labs, national CTF tournaments, and vulnerability research.
          </p>

          {/* Clean Editorial CTAs */}
          <div className="hero-actions">
            <button
              className="cyber-btn cyber-btn-primary"
              onClick={onOpenModal}
            >
              <span>EXPLORE MEMBERSHIP &#x2197;</span>
            </button>
            <a
              href="#domains"
              className="cyber-btn cyber-btn-secondary"
            >
              <span>VIEW RESEARCH TRACKS</span>
            </a>
          </div>
        </div>

        {/* Right: 3D Minimal Gyroscope / Shield Visual Card */}
        <div className="hero-visual-card">
          <div className="visual-card-top">
            <span>01 // THE SECURITY MATRIX</span>
            <span><strong>ITNU</strong> &bull; 2026</span>
          </div>

          <div className="interactive-mesh-viewport">
            <div className="gyro-wrapper" title="Interactive Security Gyroscope">
              <div className="gyro-ring ring-outer" />
              <div className="gyro-ring ring-mid" />
              <div className="gyro-ring ring-inner" />
              <div className="gyro-core">
                <i className="fa-solid fa-shield-halved" />
              </div>
            </div>
          </div>

          <div className="visual-card-bottom">
            <span>ZERO-TRUST LAB INFRASTRUCTURE</span>
            <span>STATUS: ARMED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
