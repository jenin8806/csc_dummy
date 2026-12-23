import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { pageTitles } from '../pages';
import cscLogo from '../assets/optimized/logo.webp';

export default function Navbar({ home, pages, onOpenModal }) {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = !home || pastHero;

  useEffect(() => {
    if (!home) return;
    const hero = document.getElementById('hero');
    const stage = hero.querySelector('.hero-stage');
    let releasePoint = 0;
    let previous;
    function updateHeader() {
      const next = window.scrollY > releasePoint;
      if (previous === next) return;
      previous = next;
      setPastHero(next);
      if (!next) setMobileOpen(false);
    }

    function measureHero() {
      releasePoint = hero.offsetHeight - stage.offsetHeight;
      updateHeader();
    }

    measureHero();
    const sizes = new ResizeObserver(measureHero);
    sizes.observe(hero);
    sizes.observe(stage);
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => {
      sizes.disconnect();
      window.removeEventListener('scroll', updateHeader);
    };
  }, [home]);

  useEffect(() => {
    if (!mobileOpen) return;
    const background = document.querySelectorAll('main, footer, .scroll-rail, .quiz-launcher');
    background.forEach(node => { node.inert = true; });
    const motion = document.querySelector('main').getAnimations({ subtree: true })
      .filter(animation => animation.playState === 'running' && animation.effect.getTiming().iterations === Infinity);
    motion.forEach(animation => animation.pause());
    const desktop = matchMedia('(min-width: 1025px)');
    const close = () => setMobileOpen(false);
    function escape(event) {
      if (event.key === 'Escape') {
        close();
        document.querySelector('.mobile-menu-toggle')?.focus();
      }
    }
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    return () => {
      background.forEach(node => { node.inert = false; });
      motion.forEach(animation => {
        if (animation.playState === 'paused') animation.play();
      });
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
    };
  }, [mobileOpen]);

  function goHome() {
    setMobileOpen(false);
    if (home) window.scrollTo({ top: 0 });
  }

  const navigation = <>
    <NavLink to="/" end className="nav-link" onClick={goHome}>Home</NavLink>
    {pages.filter(([slug]) => slug !== 'contact').map(([slug]) => (
      <NavLink key={slug} to={'/' + slug} className="nav-link" onClick={() => setMobileOpen(false)}>
        {pageTitles['/' + slug]}
      </NavLink>
    ))}
  </>;

  return (
    <>
    {mobileOpen && <div className="mobile-scrim" aria-hidden="true" onClick={() => setMobileOpen(false)} />}
    <header
      className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}
      id="main-nav"
      inert={scrolled ? undefined : ''}
    >
      <div className="nav-container">
        {/* Brand */}
        <Link to="/" className="brand-logo" onClick={goHome}>
          <img
            src={cscLogo}
            alt="Cyber Security Club"
            className="brand-logo-img"
          />
          <div className="brand-meta-line">
            <span className="brand-title-main">Cyber Security Club</span>
            <span className="brand-title-sub">Nirma University</span>
          </div>
        </Link>

        {/* Links */}
        <nav className="nav-links">
          {navigation}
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
          {navigation}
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
    </>
  );
}
