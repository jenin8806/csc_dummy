import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import SocialLinks from './SocialLinks';

export default function ScrollTracker() {
  const fill = useRef(null);
  const [atTop, setAtTop] = useState(() => window.scrollY <= 0);

  useEffect(() => {
    const nativeProgress = CSS.supports('animation-timeline: scroll(root block)');

    const bar = fill.current;
    let previousTop;
    let frame;
    function update() {
      frame = undefined;
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.max(0, Math.min(window.scrollY / range, 1)) : 0;
      bar.style.transform = 'scaleY(' + progress + ')';
    }
    function schedule() {
      const nextTop = window.scrollY <= 0;
      if (previousTop !== nextTop) {
        previousTop = nextTop;
        setAtTop(nextTop);
      }
      if (!nativeProgress && frame === undefined) frame = requestAnimationFrame(update);
    }

    const observer = nativeProgress ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function scrollPage() {
    const nextSection = document.querySelector('.home-page #hero + section');
    if (!atTop) window.scrollTo({ top: 0 });
    else if (nextSection) nextSection.scrollIntoView();
    else window.scrollBy({ top: window.innerHeight * 0.8 });
  }

  const Arrow = atTop ? ArrowDown : ArrowUp;
  return (
    <div className="scroll-rail">
      <button type="button" className="scroll-tracker-editorial" onClick={scrollPage}>
        <Arrow size={16} aria-hidden="true" />
        <span className="scroll-editorial-text">{atTop ? 'Scroll down' : 'Scroll to top'}</span>
        <span className="scroll-editorial-track" aria-hidden="true">
          <span className="scroll-editorial-fill" ref={fill} />
        </span>
      </button>
      <SocialLinks className="scroll-social" />
    </div>
  );
}
