import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import cscLogo from '../assets/CyberSecurity.png';

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`} id="main-nav">
      <div className="nav-container">
        {/* Brand */}
        <a href="#hero" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <img
            src={cscLogo}
            alt="Cyber Security Club"
            className="brand-logo-img"
          />
          <div className="brand-meta-line">
            <span className="brand-title-main">Cyber Security Club</span>
            <span className="brand-title-sub">Nirma University</span>
          </div>
        </a>

        {/* Links */}
        <nav className="nav-links">
          <a href="#what-we-do" className="nav-link">What We Do</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#events" className="nav-link">Events</a>
          <a href="#team" className="nav-link">Our Team</a>
          <a href="#achievements" className="nav-link">Achievements</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <button
            className="cyber-btn cyber-btn-primary"
            onClick={onOpenModal}
          >
            Join the team <ArrowUpRight size={16} aria-hidden="true" />
          </button>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
          >
            {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav className="mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
          <a href="#what-we-do" className="nav-link" onClick={() => setMobileOpen(false)}>What We Do</a>
          <a href="#about" className="nav-link" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#events" className="nav-link" onClick={() => setMobileOpen(false)}>Events</a>
          <a href="#team" className="nav-link" onClick={() => setMobileOpen(false)}>Our Team</a>
          <a href="#achievements" className="nav-link" onClick={() => setMobileOpen(false)}>Achievements</a>
          <a href="#faq" className="nav-link" onClick={() => setMobileOpen(false)}>FAQ</a>
          <button
            className="cyber-btn cyber-btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenModal();
            }}
          >
            Join the team <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
}
