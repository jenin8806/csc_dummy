import React, { useState, useEffect } from 'react';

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
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      className="scroll-tracker-editorial"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <span className="scroll-editorial-text">Scroll to top</span>
      <div className="scroll-editorial-track">
        <div
          className="scroll-editorial-fill"
          style={{ height: `${scrollPct}%` }}
        />
      </div>
    </button>
  );
}


