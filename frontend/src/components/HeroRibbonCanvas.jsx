import React, { useEffect, useRef } from 'react';
import './HeroRibbonCanvas.css';

const STEPS = 288;
const THREADS = 31;

// Each filament follows the normal of a trefoil curve. The varying width
// gives the ribbon a twist while the six spans alternate over and under.
function filamentPoint(step, thread) {
  const t = step * 2 * Math.PI / STEPS;
  const dx = Math.cos(t) + 4 * Math.cos(2 * t);
  const dy = -Math.sin(t) + 4 * Math.sin(2 * t);
  const v = 2 * thread / (THREADS - 1) - 1;
  const twist = 2 * t - 0.65;
  const offset = (0.46 + 0.2 * Math.cos(twist)) * v + 0.29 * Math.sin(twist) * (1 - v * v);
  const distance = offset / Math.hypot(dx, dy);
  const depth = Math.sin(3 * t);
  return {
    x: Math.sin(t) + 2 * Math.sin(2 * t) - dy * distance + 0.1 * depth,
    y: Math.cos(t) - 2 * Math.cos(2 * t) + dx * distance + 0.14 * depth - 0.22
  };
}

function drawWeave(canvas, width, strands) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const pixels = Math.round(width * Math.min(window.devicePixelRatio || 1, 2));
  canvas.width = canvas.height = pixels;
  const scale = pixels / 7.8;
  ctx.setTransform(scale, 0, 0, scale, pixels / 2, pixels / 2);
  const copper = ctx.createLinearGradient(-3, -2, 2.7, 2.6);
  copper.addColorStop(0, '#ff622b');
  copper.addColorStop(0.26, '#ffb47c');
  copper.addColorStop(0.49, '#ff7136');
  copper.addColorStop(0.75, '#ffc493');
  copper.addColorStop(1, '#ff5828');
  ctx.strokeStyle = copper;
  ctx.lineWidth = 0.012;
  ctx.lineJoin = 'round';
  const span = STEPS / 6;

  for (const section of [1, 3, 5, 0, 2, 4]) {
    const start = section * span;
    const end = start + span;
    ctx.fillStyle = '#131420';
    ctx.beginPath();
    for (let i = start; i <= end; i++) ctx.lineTo(strands[0][i].x, strands[0][i].y);
    const edge = strands[THREADS - 1];
    for (let i = end; i >= start; i--) ctx.lineTo(edge[i].x, edge[i].y);
    ctx.fill();

    for (const strand of strands) {
      ctx.beginPath();
      ctx.moveTo(strand[start].x, strand[start].y);
      for (let i = start + 1; i <= end; i++) ctx.lineTo(strand[i].x, strand[i].y);
      ctx.stroke();
    }
  }
}

export default function HeroRibbonCanvas() {
  const container = useRef(null);

  useEffect(() => {
    const element = container.current;
    const canvas = element.querySelector('canvas');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const artwork = element.closest('.hero-artwork');
    let shown = getComputedStyle(artwork).visibility !== 'hidden';
    function show() { shown = true; sync(); }
    function hide() { shown = false; sync(); }
    artwork.addEventListener('ribbon-show', show);
    artwork.addEventListener('ribbon-hide', hide);
    let visible = false;
    const strands = Array.from({ length: THREADS }, (_, thread) =>
      Array.from({ length: STEPS + 1 }, (_, step) => filamentPoint(step, thread))
    );
    let animations = [];
    let width = 0;

    function sync() {
      const running = visible && shown && !motion.matches && !document.hidden;
      element.classList.toggle('running', running);
      for (const animation of animations) {
        if (running) animation.play();
        else animation.pause();
      }
      if (motion.matches) reset();
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      if (!width) return;
      drawWeave(canvas, width, strands);
      animations.forEach(animation => animation.cancel());
      const lights = element.querySelectorAll('.ribbon-light');
      animations = Array.from(lights, (light, index) => {
        const strand = strands[2 + index * 13];
        const path = strand.filter((_, i) => i % 3 === 0).map(({ x, y }, step) => ({
          transform: 'translate3d(' + x * width / 7.8 + 'px,' + y * width / 7.8 + 'px,0)',
          opacity: Math.max(0, Math.sin(6 * Math.PI * (step * 3) / STEPS))
        }));
        return light.animate(path, { duration: 11000, delay: -index * 2900, iterations: Infinity });
      });
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    function move(event) {
      if (motion.matches || !width || event.pointerType === 'touch') return;
      const pitch = (0.5 - event.offsetY / width) * 21;
      const yaw = (event.offsetX / width - 0.5) * 24;
      element.style.transform = 'perspective(1000px) rotateX(' + pitch + 'deg) rotateY(' + yaw + 'deg)';
    }

    function reset() {
      element.style.transform = '';
    }

    resize.observe(canvas);
    observer.observe(element);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', reset);
    canvas.addEventListener('pointercancel', reset);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      artwork.removeEventListener('ribbon-show', show);
      artwork.removeEventListener('ribbon-hide', hide);
      resize.disconnect();
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', reset);
      canvas.removeEventListener('pointercancel', reset);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className="hero-ribbon" aria-hidden="true">
      <div className="ribbon-tilt" ref={container}>
        <div className="ribbon-weave">
          <canvas className="hero-ribbon__canvas" />
          <span className="ribbon-light" />
          <span className="ribbon-light" />
          <span className="ribbon-light" />
        </div>
      </div>
    </div>
  );
}
