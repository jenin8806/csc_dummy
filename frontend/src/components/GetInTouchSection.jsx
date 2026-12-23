import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

export default function GetInTouchSection({ onOpenModal }) {
  return (
    <section className="get-in-touch-fullscreen-section" id="contact">
      <div className="get-in-touch-grid-layer" aria-hidden="true" />
      <div className="get-in-touch-glow-cyan" aria-hidden="true" />
      <div className="get-in-touch-glow-orange" aria-hidden="true" />
      <div className="get-in-touch-free-content">
        <span className="section-tag" style={{ marginBottom: '20px' }}>GET IN TOUCH</span>
        <h2 className="get-in-touch-fullscreen-title">
          Ready to Level Up Your <span className="highlight-cyan">Cybersecurity Journey?</span>
        </h2>
        <p className="get-in-touch-fullscreen-desc">
          Join our community of security researchers, ethical hackers, and competitive CTF champions at Nirma University. Executive member and core team applications are now open.
        </p>
        <div className="get-in-touch-button-group">
          <button type="button" className="equal-cta-btn primary-cta-btn" onClick={onOpenModal}>
            Join our club <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <a className="equal-cta-btn secondary-cta-btn" href="mailto:csc.nu@nirmauni.ac.in">
            Contact us <Mail size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="get-in-touch-submeta">
          <span>Official inquiries <a href="mailto:csc.nu@nirmauni.ac.in">csc.nu@nirmauni.ac.in</a></span>
        </div>
      </div>
    </section>
  );
}
