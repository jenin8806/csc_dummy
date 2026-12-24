import React, { useEffect, useRef } from 'react';

const columns = [
  ['h1-3', 'dev-6', 'h2-7', 'h1-15'],
  ['dev-4', 'h1-12', 'h2-4', 'h1-1'],
  ['h2-8', 'dev-8', 'h1-14', 'h1-6'],
  ['h1-11', 'h2-2', 'dev-2', 'h1-5'],
  ['dev-1', 'h1-10', 'h2-1', 'h1-2'],
  ['h1-9', 'h2-5', 'dev-3', 'h1-13'],
  ['h2-3', 'h1-16', 'dev-7', 'h1-8']
];

export default function AboutHero({ children }) {
  const wall = useRef(null);

  useEffect(() => {
    const element = wall.current;
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('drifting', entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-intro">
      <div className="about-wall" ref={wall} aria-hidden="true">
        {columns.map((photos, i) => (
          <div className="about-column" key={photos[0]}
            style={{ animationDuration: (48 + i % 3 * 7) + 's', animationDelay: -i * 4 + 's' }}>
            {/* Repeat the sequence so a half-track translation loops seamlessly. */}
            {photos.concat(photos).map((id, j) => (
              <img key={j} src={`/gallery/${id}-sm.webp`} alt="" decoding="async" loading={i >= 3 ? "lazy" : "eager"} />
            ))}
          </div>
        ))}
      </div>
      <div className="about-arch">{children}</div>
    </div>
  );
}
