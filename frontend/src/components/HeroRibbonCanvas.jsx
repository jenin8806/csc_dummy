import React, { useEffect, useRef } from 'react';
import './HeroRibbonCanvas.css';

const LENGTH_STEPS = 72;
const STRANDS = 25;

export default function HeroRibbonCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const x = new Float32Array((LENGTH_STEPS + 1) * STRANDS);
    const y = new Float32Array(x.length);
    let width = 0;
    let height = 0;
    let ink;
    let time = 0;
    let previousTime = 0;
    let frameId = null;
    let inView = false;
    let targetX = 0.5;
    let targetY = 0.5;
    let targetInfluence = 0;
    let pointerX = targetX;
    let pointerY = targetY;
    let influence = 0;

    function draw() {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      const scale = Math.min(width, height);

      for (let step = 0; step <= LENGTH_STEPS; step += 1) {
        const u = step / LENGTH_STEPS;
        const falloff = Math.exp(-28 * (u - pointerX) ** 2) * influence;
        const lift = (pointerY - 0.5) * falloff;
        const twist = 0.7 + u * 5.3 + 0.36 * Math.sin(u * 7 - time * 0.8) + 2.2 * lift;
        const envelope = 0.32 + 0.68 * Math.sin(Math.PI * u);
        const wave = Math.sin(u * 7.4 - 0.6 - time * 0.7);
        const centerY = height * (0.67 - u * 0.34) + scale * (0.125 * wave + 0.24 * lift);
        const acrossX = 0.12 * Math.sin(twist) - 0.08 * Math.cos(twist);
        const acrossY = 0.28 * Math.cos(twist);

        for (let strand = 0; strand < STRANDS; strand += 1) {
          const v = (2 * strand / (STRANDS - 1) - 1) * envelope;
          const index = step * STRANDS + strand;
          x[index] = width * (0.08 + 0.84 * u) + scale * v * acrossX;
          y[index] = centerY + scale * (v * acrossY + 0.08 * v * v * Math.sin(twist));
        }
      }

      context.strokeStyle = ink;
      context.lineWidth = 0.7;
      for (let strand = 0; strand < STRANDS; strand += 1) {
        context.globalAlpha = strand % 6 === 0 ? 0.9 : 0.5;
        context.beginPath();
        context.moveTo(x[strand], y[strand]);
        for (let step = 1; step <= LENGTH_STEPS; step += 1) {
          const index = step * STRANDS + strand;
          context.lineTo(x[index], y[index]);
        }
        context.stroke();
      }

      context.globalAlpha = 0.23;
      context.lineWidth = 0.6;
      context.beginPath();
      for (let step = 0; step <= LENGTH_STEPS; step += 3) {
        const start = step * STRANDS;
        context.moveTo(x[start], y[start]);
        for (let strand = 1; strand < STRANDS; strand += 1) {
          context.lineTo(x[start + strand], y[start + strand]);
        }
      }
      context.stroke();
      context.globalAlpha = 1;
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

      ink = context.createLinearGradient(0, height * 0.65, width, height * 0.35);
      ink.addColorStop(0, 'rgba(223, 126, 86, 0.1)');
      ink.addColorStop(0.23, '#c88570');
      ink.addColorStop(0.49, '#ffe5cb');
      ink.addColorStop(0.72, '#f7a67a');
      ink.addColorStop(1, 'rgba(211, 107, 80, 0.12)');
      draw();
    }

    function animate(now) {
      const delta = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
      previousTime = now;
      time += delta;

      const ease = 1 - Math.exp(-7 * delta);
      pointerX += (targetX - pointerX) * ease;
      pointerY += (targetY - pointerY) * ease;
      influence += (targetInfluence - influence) * ease;

      draw();
      frameId = requestAnimationFrame(animate);
    }

    function syncAnimation() {
      if (inView && !motion.matches && !document.hidden) {
        if (frameId === null) frameId = requestAnimationFrame(animate);
        return;
      }

      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      previousTime = 0;
      if (motion.matches) {
        time = 0;
        influence = 0;
        targetInfluence = 0;
        draw();
      }
    }

    function movePointer(event) {
      if (motion.matches || event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width;
      targetY = (event.clientY - bounds.top) / bounds.height;
      targetInfluence = 1;
    }

    function resetPointer() {
      targetInfluence = 0;
    }

    resize();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    });
    visibilityObserver.observe(canvas);

    canvas.addEventListener('pointermove', movePointer);
    canvas.addEventListener('pointerleave', resetPointer);
    canvas.addEventListener('pointercancel', resetPointer);
    motion.addEventListener('change', syncAnimation);
    document.addEventListener('visibilitychange', syncAnimation);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', movePointer);
      canvas.removeEventListener('pointerleave', resetPointer);
      canvas.removeEventListener('pointercancel', resetPointer);
      motion.removeEventListener('change', syncAnimation);
      document.removeEventListener('visibilitychange', syncAnimation);
    };
  }, []);

  return (
    <div className="hero-ribbon" aria-hidden="true">
      <canvas className="hero-ribbon__canvas" ref={canvasRef} />
    </div>
  );
}
