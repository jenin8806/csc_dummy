import React, { useState, useEffect } from 'react';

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
          <div className="brand-badge-box">CSC.</div>
          <div className="brand-meta-line">
            <span className="brand-title-main">CYBER SECURITY CLUB</span>
            <span className="brand-title-sub">NIRMA UNIVERSITY // ITNU</span>
          </div>
        </a>

        {/* Links */}
        <nav className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#domains" className="nav-link">Tracks</a>
          <a href="#terminal-section" className="nav-link">Terminal</a>
          <a href="#challenge" className="nav-link">CTF Lab</a>
          <a href="#events" className="nav-link">Events</a>
          <a href="#team" className="nav-link">Council</a>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <button
            className="cyber-btn cyber-btn-primary"
            onClick={onOpenModal}
          >
            <span>JOIN CLUB &#x2197;</span>
          </button>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer">
          <a href="#about" className="nav-link" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#domains" className="nav-link" onClick={() => setMobileOpen(false)}>Tracks</a>
          <a href="#terminal-section" className="nav-link" onClick={() => setMobileOpen(false)}>Terminal</a>
          <a href="#challenge" className="nav-link" onClick={() => setMobileOpen(false)}>CTF Lab</a>
          <a href="#events" className="nav-link" onClick={() => setMobileOpen(false)}>Events</a>
          <a href="#team" className="nav-link" onClick={() => setMobileOpen(false)}>Council</a>
          <button
            className="cyber-btn cyber-btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenModal();
            }}
          >
            <span>JOIN CLUB &#x2197;</span>
          </button>
        </div>
      )}
    </header>
  );
}
