import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import HeroRibbonCanvas from './HeroRibbonCanvas';

export default function HeroSection({ onOpenModal }) {
  return (
    <section className="hero-section reveal-on-scroll" id="hero">
      <div className="hero-container">
        {/* Left: Prominent Headline & Content */}
        <div className="hero-content">
          <h1 className="hero-big-title">
            <span className="title-line-solid">Cyber <span className="title-line-accent">Security</span></span>
            <span className="title-line-stroke">Club</span>
            <span className="title-line-sub">Nirma University</span>
          </h1>
          <p className="hero-description">
            We’re a student-run club that learns cybersecurity through hands-on labs, Capture the Flag competitions, and security research.
          </p>

          {/* Action Buttons: Learn More & Join Our Team */}
          <div className="hero-actions">
            <a
              href="#what-we-do"
              className="cyber-btn cyber-btn-primary"
            >
              What we do <ArrowDown size={17} aria-hidden="true" />
            </a>
            <button
              className="cyber-btn cyber-btn-secondary"
              onClick={onOpenModal}
            >
              Join the team <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <HeroRibbonCanvas />
      </div>
    </section>
  );
}
