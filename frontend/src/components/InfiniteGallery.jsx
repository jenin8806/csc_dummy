import React, { useEffect, useRef } from 'react';

// Eleven paths through the camera plane. A new photograph follows each path
// once its predecessor has moved past the viewer.
const paths = Array.from({ length: 11 }, (_, i) => {
  // Four turns per cycle spread consecutive photos across opposite sides.
  const angle = i * 8 * Math.PI / 11 + 0.65;
  return [-31 * Math.cos(angle), -36 * Math.sin(angle)];
});

export default function InfiniteGallery({ photos, open, paused }) {
  const field = useRef(null);
  const distance = useRef(0);
  const drag = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    const scene = field.current;
    const main = scene.closest('main');
    const menu = new MutationObserver(sync);
    menu.observe(main, { attributes: true, attributeFilter: ['inert'] });
    const tiles = Array.from(scene.children);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, count = paths.length;
    const size = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width / 100;
      height = entry.contentRect.height / 100;
      count = width <= 7 ? 7 : paths.length;
    });
    size.observe(scene);
    let frame, last, visible = false;
    let x = 0, y = 0, aimX = 0, aimY = 0;
    let scrollPosition = window.scrollY / 140;
    let lastInput = 0;
    const maxScroll = photos.length;
    function trackScroll() {
      lastInput = performance.now();
    }

    function draw(now) {
      const dt = last ? Math.min(now - last, 48) : 0;
      last = now;
      const ease = 1 - Math.exp(-dt / 110);
      x += (aimX - x) * ease;
      y += (aimY - y) * ease;
      // Follow native scroll on wheel, touch and keyboard with the same easing.
      const target = Math.max(0, Math.min(maxScroll, window.scrollY / 140));
      scrollPosition += (target - scrollPosition) * ease;
      const drift = Math.min(1, Math.max(0, (now - lastInput - 500) / 650));
      if (!drag.current) distance.current += drift * dt / 1850;
      const position = distance.current + scrollPosition;
      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const age = ((position + count - 1 - i) % tiles.length + tiles.length) % tiles.length;
        const hidden = age >= count;
        if (tile.hidden !== hidden) tile.hidden = hidden;
        if (hidden) continue;
        const t = age / count;
        const [left, top] = paths[i % paths.length];
        const alpha = Math.min(1, t * 6, (1 - t) * 8);
        const z = -1320 + t * 1850;
        tile.style.transform = 'translate3d(' + (left + x) * width + 'px,' + (top + y) * height + 'px,' + z + 'px)';
        tile.style.zIndex = Math.floor(age) + 1;
        tile.style.opacity = alpha;
        tile.style.pointerEvents = alpha < .2 ? 'none' : 'auto';
      }
      frame = requestAnimationFrame(draw);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduced.matches) {
        tiles.forEach(tile => { tile.hidden = false; tile.removeAttribute('style'); });
      } else if (!paused && !main.inert && visible && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    }
    function pointer(event) {
      if (reduced.matches) return;
      if (drag.current && event.pointerId === drag.current.id) {
        lastInput = performance.now();
        const dx = event.clientX - drag.current.x;
        if (Math.abs(dx) > 5 && !moved.current) {
          moved.current = true;
          scene.setPointerCapture(event.pointerId);
        }
        distance.current = drag.current.start - dx / 110;
      } else if (event.pointerType === 'mouse') {
        const bounds = scene.getBoundingClientRect();
        aimX = (0.5 - (event.clientX - bounds.left) / bounds.width) * 9;
        aimY = (0.5 - (event.clientY - bounds.top) / bounds.height) * 10;
      }
    }
    function reset() { aimX = aimY = 0; }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(scene);
    scene.addEventListener('pointermove', pointer);
    scene.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', trackScroll, { passive: true });
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      menu.disconnect();
      size.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.removeEventListener('pointermove', pointer);
      scene.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', trackScroll);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, [paused, photos]);

  return (
    <div className="gallery-space" ref={field}
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary) return;
        moved.current = false;
        drag.current = { start: distance.current, x: event.clientX, id: event.pointerId };
        event.target.setPointerCapture(event.pointerId);
      }}
      onLostPointerCapture={event => { if (event.target === event.currentTarget || !moved.current) drag.current = null; }}>
      {photos.map(([src, title], i) => (
        <button type="button" key={src} tabIndex={-1} aria-label={title}
          onClick={e => { if (!moved.current || !e.detail) open(i); }}>
          <img fetchpriority={i < 7 ? "auto" : "low"} draggable={false} decoding="async" src={src.replace('.webp', '-sm.webp')} alt="" />
        </button>
      ))}
    </div>
  );
}
