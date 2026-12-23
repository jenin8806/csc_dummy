import React, { useState, useEffect } from 'react';

export default function MouseTrackerHUD() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const padX = String(coords.x).padStart(4, '0');
  const padY = String(coords.y).padStart(4, '0');

  return (
    <div className="mouse-tracker-hud-minimal" title="Cursor Telemetry">
      <span className="hud-pill-dot" />
      <span className="hud-coord-text">X: {padX} Y: {padY}</span>
      <span className="hud-geo-text">23.02° N, 72.57° E</span>
    </div>
  );
}
