import React, { useEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';
import cscLogo from '../assets/optimized/crest.webp';

export default function CyberPreloader() {
  const loader = useRef(null);
  const [visible, setVisible] = useState(() =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!visible) return;

    const finish = () => setVisible(false);
    const dismiss = (event) => {
      if (event.key === 'Escape' || event.key === 'Tab') finish();
    };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = loader.current;
    const controller = new AbortController();
    const logo = root.querySelector('.preloader-shield-logo');
    let cancelled = false;
    let timer;
    const intro = new Promise(resolve => { timer = window.setTimeout(resolve, 870); });
    const page = new Promise(resolve => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true, signal: controller.signal });
    });
    // Keep a stalled external resource from trapping visitors behind the intro.
    const timeout = window.setTimeout(finish, 12000);
    Promise.all([intro, page, document.fonts.ready, logo.decode().catch(() => {})]).then(() => {
      if (cancelled) return;
      clearTimeout(timeout);
      const rect = logo.getBoundingClientRect();
      root.style.setProperty('--logo-center', (window.innerHeight - rect.height) / 2 - rect.top + 'px');
      root.style.setProperty('--logo-zoom', 1.45 * Math.max(window.innerWidth, window.innerHeight) / logo.offsetWidth);
      root.classList.add('intro-ready');
    });
    motion.addEventListener('change', finish);
    window.addEventListener('keydown', dismiss);
    window.addEventListener('wheel', finish, { passive: true });
    window.addEventListener('touchmove', finish, { passive: true });

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
      clearTimeout(timeout);
      motion.removeEventListener('change', finish);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('wheel', finish);
      window.removeEventListener('touchmove', finish);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={loader}
      className="cyber-preloader-root"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="preloader-bg-grid" />
      <button className="preloader-skip-btn" onClick={() => setVisible(false)}>
        Skip intro <SkipForward size={15} aria-hidden="true" />
      </button>
      <div className="preloader-center-stage" aria-hidden="true">
        <div className="preloader-radar-wrap">
          <div className="radar-ring-outer" />
          <div className="radar-ring-middle" />
          <div className="radar-ring-inner" />
          <div className="preloader-logo-frame">
            <div className="preloader-laser-sweep" />
          </div>
          <img className="preloader-shield-logo" src={cscLogo} alt="" />
        </div>
        <div className="preloader-text-block">
          <div className="preloader-main-title">CYBER SECURITY <span className="text-accent-glow">CLUB</span></div>
          <div className="preloader-sub-tag">Nirma University</div>
        </div>
        <div className="preloader-progress-track">
          <div className="preloader-progress-fill" />
        </div>
      </div>
    </div>
  );
}
