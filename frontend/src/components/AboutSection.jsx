import React from 'react';
import { BookOpen, UsersRound } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="about-section reveal-on-scroll" id="about">
      <div className="section-container">
        <header className="section-header">
          <h2 className="section-title">About <span className="copper-text">CSC</span></h2>
          <p className="section-subtitle">A student-run club at the Institute of Technology, Nirma University.</p>
        </header>
        <div className="mission-vision-grid">
          <article className="mission-card">
            <div className="mission-card-header">
              <div className="mission-icon-box green"><BookOpen size={20} aria-hidden="true" /></div>
              <h3 className="mission-title">Learn by doing</h3>
            </div>
            <p className="mission-text">We practise what we learn in class through labs, competitions, and hands-on workshops.</p>
          </article>
          <article className="mission-card">
            <div className="mission-card-header">
              <div className="mission-icon-box cyan"><UsersRound size={20} aria-hidden="true" /></div>
              <h3 className="mission-title">Learn together</h3>
            </div>
            <p className="mission-text">We help students meet teammates, work on security problems together, and learn from people in the field.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
