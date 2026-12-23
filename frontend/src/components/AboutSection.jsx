import { Link } from 'react-router-dom';
import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

import './AboutSection.css';

const faculty = [
  ['ankit', 'Dr. Ankit Thakkar', 'Patron'],
  ['chandan', 'Prof. Chandan Trivedi', 'Faculty Advisor'],
  ['aparnakumari', 'Dr. Aparna Kumari', 'Faculty Advisor']
];

const intro = 'We’re Nirma University’s student-led Cyber Security Club.';
const mission = 'We learn how systems break and how to protect them.';
const goals = [
  ['Security awareness', 'Learn to spot phishing attempts and protect the accounts you use every day.'],
  ['Hands-on practice', 'Explore ethical hacking and digital forensics in supervised labs.'],
  ['Team challenges', 'Solve Capture the Flag puzzles together and share what worked with other students.']
];

export default function AboutSection() {
  const shine = useRef(null);

  useEffect(() => {
    const layer = shine.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let sweep;
    let visible = false;

    function reflect(delay) {
      sweep = layer.animate(
        { backgroundPosition: ['100% 50%', '0% 50%'] },
        { delay, duration: 1700 + Math.random() * 600, easing: 'ease-in-out' }
      );
      sweep.onfinish = () => reflect(3000 + Math.random() * 4500);
    }

    function update() {
      sweep?.cancel();
      if (visible && !reduced.matches) reflect(550);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      update();
    }, { threshold: 0.25 });
    observer.observe(layer.parentElement);
    reduced.addEventListener('change', update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', update);
      sweep?.cancel();
    };
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="section-container">
        <div className="about-intro">
          <header className="section-header">
            <p className="club-year">Est. 2024–25</p>
            <h1 className="section-title">About <span className="copper-text">CSC</span></h1>
            <p className="club-statement">
              {intro} <span className="club-mission">{mission}</span>
              <span ref={shine} className="club-shine" aria-hidden="true" data-text={intro + ' ' + mission} />
            </p>
            <Link className="story-link" to="/team">Meet the team <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </header>
          <figure>
            <img src="/gallery/h1-12.webp" alt="CSC students gathered on stage at Hackverse" />
            <figcaption>Hackverse &nbsp; / &nbsp; Episode 1</figcaption>
          </figure>
        </div>
        <section className="club-objectives">
          <h2>Our <span className="copper-text">objectives</span></h2>
          <ol>
            {goals.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>
        <section className="club-faculty">
          <h2>Faculty <span className="copper-text">advisors</span></h2>
          <div className="faculty-list">
            {faculty.map(([slug, name, role]) => (
              <a key={slug} href={'https://technology.nirmauni.ac.in/author/' + slug + '/'}
                target="_blank" rel="noopener noreferrer">
                <img src={'/faculty/' + slug + '.jpg'} alt="" width="224" height="212" decoding="async" />
                <div><h3>{name}</h3><p>{role}</p></div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
