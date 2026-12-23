import React from 'react';
import { Flag, Laptop, Presentation } from 'lucide-react';

const initiatives = [
  {
    title: 'Workshops',
    description: 'Get comfortable with Linux, web security, and network defense through hands-on labs.',
    Icon: Laptop
  },
  {
    title: 'Capture the Flag',
    description: 'Solve security puzzles with other students. Train for national competitions or try a CTF for the first time.',
    Icon: Flag
  },
  {
    title: 'Guest talks',
    description: 'Hear from people who work in cybersecurity and ask them how they got started.',
    Icon: Presentation
  }
];

export default function WhatWeDoSection() {
  return (
    <section className="what-we-do-section reveal-on-scroll" id="what-we-do">
      <div className="section-container">
        <header className="section-header">
          <h2 className="section-title">What we <span className="copper-text">do</span></h2>
        </header>
        <div className="what-we-do-grid">
          {initiatives.map(({ title, description, Icon }) => (
            <article key={title} className="initiative">
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
