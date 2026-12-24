import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';

function shuffle(photos) {
  const order = photos.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[j], order[i]] = [order[i], order[j]];
  }
  return order;
}

export default function EventGallery({ event }) {
  const [order] = useState(() => shuffle(event.photos));
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const grid = useRef(null);
  const before = useRef(new Map());
  const viewer = useRef(null);
  const filters = ['All', ...new Set(event.photos.map(photo => photo.category))];
  const photos = filter === 'All' ? order : order.filter(photo => photo.category === filter);
  const current = photos[index];
  const step = delta => setIndex(i => (i + delta + photos.length) % photos.length);

  function changeFilter(next) {
    if (next === filter) return;
    before.current = new Map(Array.from(grid.current.children, tile => [tile, tile.getBoundingClientRect()]));
    setFilter(next);
  }

  useLayoutEffect(() => {
    const tiles = Array.from(grid.current.children);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const tile = entry.target;
        observer.unobserve(tile);
        tile.style.removeProperty('opacity');
        if (!reduced) {
          tile.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
            { duration: 460, delay: Math.min(delay, 300), easing: 'ease-out', fill: 'backwards' });
          delay += 65;
        }
      }
    }, { threshold: 0.04 });

    // Measure the new column positions before animating retained photos from their old positions.
    const rects = tiles.map(tile => tile.getBoundingClientRect());
    tiles.forEach((tile, i) => {
      const old = before.current.get(tile);
      if (old && !tile.style.opacity) {
        const x = old.left - rects[i].left;
        const y = old.top - rects[i].top;
        if (!reduced && (x || y)) tile.animate([
          { transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'none' }
        ], { duration: 450, easing: 'cubic-bezier(.2,.75,.25,1)' });
      } else if (reduced) {
        tile.style.removeProperty('opacity');
      } else {
        tile.style.opacity = '0';
        observer.observe(tile);
      }
    });
    before.current.clear();
    return () => observer.disconnect();
  }, [filter]);

  return (
    <section className="event-album section-container">
      <Link className="album-back" to="/events/past" state={{ event: event.id }}>
        <ArrowLeft size={17} /> Past events
      </Link>
      <header>
        <h1 className="section-title">{event.title} <span className="copper-text">gallery</span></h1>
        {order.length > 1 ? (
          <div className="album-filters" role="group" aria-label="Filter photos">
            {filters.map(name => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => changeFilter(name)}>
                {name}
              </button>
            ))}
          </div>
        ) : <p>Event cover only. Photos from this episode are coming soon.</p>}
      </header>
      <div ref={grid} className="album-grid">
        {photos.map((photo, i) => (
          <button type="button" className="album-tile" data-sideways={photo.sideways} key={photo.src} style={{ aspectRatio: photo.ratio }}
            aria-haspopup="dialog" onClick={() => { setIndex(i); viewer.current.showModal(); }}>
            <img src={photo.thumb} alt="" loading="lazy" decoding="async" />
            <span>{photo.category} · {String(photo.number).padStart(2, '0')} <Expand size={17} /></span>
          </button>
        ))}
      </div>
      <dialog ref={viewer} className="album-viewer" aria-label={event.title + ' photos'}
        onClose={() => setIndex(null)} onClick={e => { if (e.target === viewer.current) viewer.current.close(); }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}>
        <button type="button" className="archive-close" aria-label="Close photo" onClick={() => viewer.current.close()}><X /></button>
        {current && <>
          <div className="album-full" data-sideways={current.sideways} style={{ backgroundImage: 'url(' + current.thumb + ')' }}>
            <img key={current.src} src={current.src} alt={event.title + ' — ' + current.category} />
          </div>
          {photos.length > 1 && <div className="album-pagination">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft /></button>
            <span aria-live="polite">{current.category} · {index + 1} / {photos.length}</span>
            <button type="button" aria-label="Next photo" onClick={() => step(1)}><ArrowRight /></button>
          </div>}
        </>}
      </dialog>
    </section>
  );
}
