import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import workshop from '../assets/optimized/devsecops-workshop.webp';
import competition from '../assets/optimized/hackverse-3.webp';
import talk from '../assets/optimized/expert-lecture-careers.webp';

const initiatives = [
  {
    title: 'Workshops',
    description: 'Get comfortable with Linux, web security, and network defense through hands-on labs.',
    image: workshop
  },
  {
    title: 'Capture the Flag',
    description: 'Solve security puzzles with other students. Train for national competitions or try a CTF for the first time.',
    image: competition
  },
  {
    title: 'Guest talks',
    description: 'Hear from people who work in cybersecurity and ask them how they got started.',
    image: talk
  }
];

export default function WhatWeDoSection() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="what-we-do-section" id="what-we-do">
      <div className="section-container activity-layout">
        <header className="section-header">
          <h2 className="section-title">What we <span className="copper-text">do</span></h2>
        </header>
        <div className="activity-photo">
          {initiatives.map(({ title, image }, index) => (
            <img key={title} src={image} alt="" loading="eager" decoding="async" className={selected === index ? 'selected' : ''} />
          ))}
        </div>
        <div className="activity-list">
          {initiatives.map(({ title, description }, index) => {
            const active = selected === index;
            const Icon = active ? ArrowDownRight : ArrowRight;
            return (
              <article className="initiative" key={title}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-pressed={active}
                    aria-controls={'activity-' + index}
                  >
                    {title} <Icon size={23} aria-hidden="true" />
                  </button>
                </h3>
                <div className="activity-answer" id={'activity-' + index} aria-hidden={!active}>
                  <p><span>{description}</span></p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
