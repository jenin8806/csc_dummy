import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import InfiniteGallery from './InfiniteGallery';
import './Gallery.css';

const series = {
  dev: 'DevSecOps & Cloud Security',
  h1: 'Hackverse · Episode 1',
  h2: 'Hackverse · Episode 2',
  h3: 'Hackverse · Episode 3'
};
const sequence = [
  'dev-6','h1-11','h3-5','h2-7','h1-12','dev-1','h1-3','h2-2',
  'h1-14','h3-1','dev-8','h1-6','h2-4','h1-5','dev-4','h1-13',
  'h3-2','h2-8','h1-2','dev-7','h1-1','h2-3','h1-10','dev-2',
  'h3-4','h1-8','h2-5','h1-9','dev-5','h1-4','h2-9','h1-15',
  'h3-3','dev-3','h1-7','h2-6','h1-16','h2-1'
];
const photos = sequence.map(id => ['/gallery/' + id + '.webp', series[id.split('-')[0]]]);

function ViewerPhoto({ src, title }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const image = new Image();
    image.src = src;
    image.decode().then(() => {
      if (active) setReady(true);
    }).catch(() => { /* Keep the thumbnail if the full image is unavailable. */ });
    return () => { active = false; };
  }, [src]);

  return <img src={ready ? src : src.replace('.webp', '-sm.webp')} alt={title} />;
}

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewer = useRef(null);
  const shift = step => setIndex(i => (i + step + photos.length) % photos.length);
  function open(i) {
    setIndex(i);
    setPaused(true);
    viewer.current.showModal();
  }

  useEffect(() => {
    const dialog = viewer.current;
    return () => dialog.close();
  }, []);

  return (
    <section className="club-gallery" id="gallery" style={{ '--travel': photos.length * 140 + 'px' }}>
      <div className="gallery-stage">
      <header className="section-header section-container">
        <h1 className="section-title">Club <span className="copper-text">gallery</span></h1>
        <button className="gallery-view" type="button" onClick={() => open(0)}>View all photos <ArrowRight size={17} /></button>
      </header>
      <InfiniteGallery photos={photos} open={open} paused={paused} />
      </div>
      <dialog onClose={() => setPaused(false)} ref={viewer} aria-label="Club photos" onKeyDown={e => {
        if (e.key === 'ArrowLeft') shift(-1);
        if (e.key === 'ArrowRight') shift(1);
      }} onClick={e => { if (e.target === viewer.current) viewer.current.close(); }}>
        <button type="button" className="gallery-close" aria-label="Close photo" onClick={() => viewer.current.close()}><X /></button>
        {paused && <ViewerPhoto key={index} src={photos[index][0]} title={photos[index][1]} />}
        <div className="gallery-caption">
          <button type="button" aria-label="Previous photo" onClick={() => shift(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{photos[index][1]} · {index + 1} / {photos.length}</span>
          <button type="button" aria-label="Next photo" onClick={() => shift(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </section>
  );
}
