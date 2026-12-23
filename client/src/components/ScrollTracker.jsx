import React, { useState, useEffect } from 'react';
import { cyberAudio } from '../utils/CyberAudio';

export default function ScrollTracker() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPct(Math.min(Math.max(pct, 0), 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    cyberAudio.playTone(1050, 'sine', 0.08);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const formattedPct = String(Math.round(scrollPct)).padStart(2, '0');

  return (
    <div className="y-axis-scroll-tracker" title="Scroll Progress & Jump To Apex">
      <button
        className="scroll-top-trigger"
        onClick={scrollToTop}
        title="Scroll to Top"
        aria-label="Scroll to top"
      >
        <i className="fa-solid fa-chevron-up" />
      </button>
      <div className="scroll-track-line">
        <div
          className="scroll-progress-fill"
          style={{ height: `${scrollPct}%` }}
        />
      </div>
      <div className="scroll-percentage-text">{formattedPct}%</div>
    </div>
  );
}
