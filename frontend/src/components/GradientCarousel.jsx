import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Linkedin } from 'lucide-react';
import './GradientCarousel.css';

// Sample each local portrait once, giving colourful pixels more weight than grey walls.
function photoTint(image) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 12;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(image, 0, 0, 12, 12);
  const pixels = ctx.getImageData(0, 0, 12, 12).data;
  const rgb = [0, 0, 0];
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b] = pixels.subarray(i, i + 3);
    const weight = 1 + Math.max(r, g, b) - Math.min(r, g, b);
    rgb.forEach((_, channel) => { rgb[channel] += pixels[i + channel] * weight; });
  }
  const low = Math.min(...rgb);
  const range = Math.max(...rgb) - low;
  if (!range) return;
  return 'rgb(' + rgb.map(value => Math.round(58 + 185 * (value - low) / range)).join(' ') + ')';
}

export default function GradientCarousel({ members }) {
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [tints, setTints] = useState({});
  const root = useRef(null);
  const start = useRef(null);
  const count = members.length;
  const member = members[index];
  const shift = step => setIndex(i => (i + step + count) % count);

  useEffect(() => {
    const main = root.current.closest('main');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => setVisible(inView && !main.inert && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current);
    const menu = new MutationObserver(sync);
    menu.observe(main, { attributes: true, attributeFilter: ['inert'] });
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      menu.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!visible || dragging || keyboardFocus) return;
    const timer = setTimeout(() => setIndex((index + 1) % count), 4800);
    return () => clearTimeout(timer);
  }, [index, count, visible, dragging, keyboardFocus]);

  function begin(event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('a')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, step: Number(event.target.closest('[data-step]')?.dataset.step || 0) };
    setDragging(true);
  }

  function finish(event) {
    if (!start.current || !event.isPrimary) return;
    const dx = event.clientX - start.current.x;
    if (Math.abs(dx) > 30) shift(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 8) shift(start.current.step);
    start.current = null;
    setDragging(false);
  }

  return (
    <div className="portrait-carousel" ref={root} style={{ '--tint': tints[member.id] }} role="region" aria-label="Team members"
      aria-roledescription="carousel"
      onFocus={e => setKeyboardFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardFocus(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          setKeyboardFocus(true);
          shift(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="portrait-stage" onPointerDown={begin} onPointerUp={finish}
        onLostPointerCapture={() => { start.current = null; setDragging(false); }}>
        {members.map((person, i) => {
          const half = Math.floor(count / 2);
          const step = (i - index + count + half) % count - half;
          const depth = Math.min(3, Math.abs(step));
          return (
            <div key={person.id} className="portrait-slide" data-step={step} data-depth={depth}
              aria-hidden={step !== 0}
              style={{ '--offset': Math.sign(step) * [0, .89, 1.56, 2.1][depth],
                '--depth': depth, '--turn': -Math.sign(step) * [0, 28, 42, 52][depth] + 'deg',
                zIndex: 4 - depth }}>
              <img src={person.image} alt={person.name} draggable={false} decoding="async"
                onLoad={e => {
                  const color = photoTint(e.target);
                  setTints(prev => ({ ...prev, [person.id]: color }));
                }} />
              <div className="portrait-caption">
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
              {step === 0 && person.linkedin && (
                <a className="team-linkedin" href={person.linkedin} target="_blank" rel="noopener noreferrer"
                  draggable={false} aria-label={`View ${person.name} on LinkedIn (opens in a new tab)`}>
                  <Linkedin size={19} aria-hidden="true" />
                </a>
              )}
            </div>
          );
        })}
      </div>
      <div className="portrait-controls">
        <button type="button" aria-label="Previous member" onClick={() => shift(-1)}><ArrowLeft size={20} /></button>
        <span aria-live={keyboardFocus ? 'polite' : 'off'} aria-label={member.name}>
          {String(index + 1).padStart(2, '0')} <span>/ {count}</span>
        </span>
        <button type="button" aria-label="Next member" onClick={() => shift(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}
