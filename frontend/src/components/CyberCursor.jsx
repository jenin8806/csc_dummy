import React, { useEffect, useRef } from 'react';

export default function CyberCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const enabled = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 769px) and (prefers-reduced-motion: no-preference)'
    );
    let frame = null;
    let previousTime = 0;
    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;
    let overControl = false;

    function paint(now) {
      const delta = previousTime ? Math.min(64, now - previousTime) : 16;
      const ease = 1 - Math.exp(-delta / 65);
      ringX += (x - ringX) * ease;
      ringY += (y - ringY) * ease;
      dot.style.transform = 'translate3d(' + (x - 3) + 'px,' + (y - 3) + 'px,0)';
      ring.style.transform = 'translate3d(' + (ringX - 16) + 'px,' + (ringY - 16) + 'px,0)';
      frame = null;
      previousTime = 0;
      if (Math.abs(x - ringX) + Math.abs(y - ringY) > 0.25) {
        previousTime = now;
        frame = requestAnimationFrame(paint);
      }
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = null;
      previousTime = 0;
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    }

    function move(event) {
      if (event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        ringX = x;
        ringY = y;
      }
      const control = Boolean(event.target.closest('button, a, input, select, textarea, [role="button"]'));
      if (!visible || control !== overControl) {
        overControl = control;
        dot.style.opacity = control ? '0.4' : '1';
        ring.style.opacity = control ? '0' : '1';
        visible = true;
      }
      if (frame === null) frame = requestAnimationFrame(paint);
    }

    function sync() {
      hide();
      window.removeEventListener('pointermove', move);
      if (enabled.matches) window.addEventListener('pointermove', move, { passive: true });
    }
    sync();
    enabled.addEventListener('change', sync);
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      hide();
      enabled.removeEventListener('change', sync);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cyber-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cyber-cursor-dot" aria-hidden="true" />
    </>
  );
}
