import React, { useEffect, useRef } from 'react';

export default function CyberCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Paint the star field once per size. CSS moves the finished layer.
    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.6 + Math.random() * 1.6,
      alpha: 0.25 + Math.random() * 0.5
    }));

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);
      context.fillStyle = '#b4d7ff';
      const count = Math.min(stars.length, Math.floor(width / 22));
      for (let index = 0; index < count; index += 1) {
        const star = stars[index];
        context.globalAlpha = star.alpha;
        context.beginPath();
        context.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
        context.fill();
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ambient-background-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="stars-canvas" />
      <div className="ambient-glow-orb orb-1" />
      <div className="ambient-glow-orb orb-2" />
    </div>
  );
}
