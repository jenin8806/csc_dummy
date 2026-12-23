import React, { useEffect, useRef } from 'react';

export default function CyberCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Only run on devices that support hover (not mobile touch screens)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;

    // Dot coordinates (follows with slight delay)
    let dotX = -100;
    let dotY = -100;

    // Ring coordinates (follows with organic inertia delay or locks to button)
    let ringX = -100;
    let ringY = -100;

    let currentW = 32;
    let currentH = 32;
    let targetRadius = '50%';

    let isVisible = false;
    let activeButton = null;
    let isClicking = false;
    let animFrameId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
      }
    };

    const onMouseDown = () => {
      isClicking = true;
    };

    const onMouseUp = () => {
      isClicking = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isVisible = true;
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    // Detect when hovering a button (morphs ring to button border without margin)
    // For links (a tags), no cursor ring widening is applied - standard pointer applies
    const onMouseOver = (e) => {
      const target = e.target;

      // Do not snap a square cursor-lock border onto the circular assistant widget
      if (target.closest('.circular-assistant-widget')) {
        activeButton = null;
        return;
      }

      // Identify buttons or interactive buttons
      const btn = target.closest(
        'button, .cyber-btn, .equal-cta-btn, .preloader-skip-btn, .empty-state-action-btn, [role="button"]'
      );

      if (btn) {
        activeButton = btn;
      } else {
        activeButton = null;
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // High performance RAF Lerp loop
    const render = () => {
      if (isVisible) {
        // Dot interpolation (always smoothly follows cursor with slight delay)
        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;

        let targetRingX = mouseX;
        let targetRingY = mouseY;
        let targetW = 32;
        let targetH = 32;

        if (activeButton) {
          const rect = activeButton.getBoundingClientRect();
          // Lock ring to button center and button dimensions (no margin)
          targetRingX = rect.left + rect.width / 2;
          targetRingY = rect.top + rect.height / 2;
          targetW = rect.width;
          targetH = rect.height;
          
          const computed = window.getComputedStyle(activeButton);
          targetRadius = computed.borderRadius || '8px';

          // Snap/morph ring to button bounds smoothly
          ringX += (targetRingX - ringX) * 0.28;
          ringY += (targetRingY - ringY) * 0.28;
          currentW += (targetW - currentW) * 0.28;
          currentH += (targetH - currentH) * 0.28;
        } else {
          // Normal trailing ring around cursor with slight organic delay
          ringX += (targetRingX - ringX) * 0.16;
          ringY += (targetRingY - ringY) * 0.16;
          currentW += (32 - currentW) * 0.22;
          currentH += (32 - currentH) * 0.22;
          targetRadius = '50%';
        }

        // Apply transformations to Dot
        if (dotRef.current) {
          const dotScale = isClicking ? 0.75 : activeButton ? 0.7 : 1;
          const dotOpacity = activeButton ? 0.45 : 1;
          dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
          dotRef.current.style.opacity = dotOpacity.toString();
        }

        // Apply transformations to Ring
        if (ringRef.current) {
          ringRef.current.style.width = `${Math.round(currentW)}px`;
          ringRef.current.style.height = `${Math.round(currentH)}px`;
          ringRef.current.style.borderRadius = activeButton ? targetRadius : '50%';
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

          if (activeButton) {
            ringRef.current.classList.add('cursor-button-locked');
          } else {
            ringRef.current.classList.remove('cursor-button-locked');
          }
        }
      }

      animFrameId = requestAnimationFrame(render);
    };

    animFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (animFrameId) cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <>
      {/* Outer surrounding ring that converts to button border on hover */}
      <div ref={ringRef} className="cyber-cursor-ring" aria-hidden="true" />
      {/* Inner leading following dot */}
      <div ref={dotRef} className="cyber-cursor-dot" aria-hidden="true" />
    </>
  );
}
