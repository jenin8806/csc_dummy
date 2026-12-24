import React, { useEffect, useRef, useState } from 'react';
import { GalleryHorizontal, LayoutGrid, Linkedin } from 'lucide-react';
import './TeamGallery.css';

import dhruvPadhiyarImg from '../assets/optimized/dhruv-padhiyar.webp';
import dhruvMatariyaImg from '../assets/optimized/dhruv-matariya.webp';
import misariLakhaniImg from '../assets/optimized/misari-lakhani.webp';
import hiyaVashiImg from '../assets/optimized/hiya-vashi.webp';
import ishanWadhwaImg from '../assets/optimized/ishan-wadhwa.webp';
import hrushirajPatelImg from '../assets/optimized/hrushiraj-patel.webp';
import manthanBhattImg from '../assets/optimized/manthan-bhatt.webp';
import kashyapVadherImg from '../assets/optimized/kashyap-vadher.webp';
import jiyaPatelImg from '../assets/optimized/jiya-patel.webp';
import jeninPatelImg from '../assets/optimized/jenin-patel.webp';
import jenshiGolImg from '../assets/optimized/jenshi-gol.webp';
import mahiShahImg from '../assets/optimized/mahi-shah.webp';
import krishaMalikImg from '../assets/optimized/krisha-malik.webp';
import richaPatelImg from '../assets/optimized/richa-patel.webp';
import krishaPopatImg from '../assets/optimized/krisha-popat.webp';

function MemberCard({ member, copy = false }) {
  return (
    <div className="team-arch-card">
      <div className="team-portrait">
        <div className="team-arch-frame">
          <img src={member.image} alt="" className="team-arch-img" loading="eager" decoding="async" draggable={false} />
        </div>
        {member.linkedin && (
          <a className="team-linkedin" href={member.linkedin} target="_blank" rel="noopener noreferrer"
            draggable={false} tabIndex={copy ? -1 : undefined}
            aria-label={`View ${member.name} on LinkedIn (opens in a new tab)`}>
            <Linkedin size={19} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="team-card-info">
        <h3 className="team-member-name">{member.name}</h3>
        <div className="team-role-pill">{member.role}</div>
      </div>
    </div>
  );
}

function TeamRow({ members, reverse = false, paused }) {
  const track = useRef(null);
  const motion = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);
  const duration = members.length * 9500;

  useEffect(() => {
    // Two equal groups make a half-track translation one seamless lap.
    const frames = ['translateX(0%)', 'translateX(-50%)'];
    const animation = track.current.animate(
      { transform: reverse ? frames.reverse() : frames },
      { duration, iterations: Infinity }
    );
    motion.current = animation;
    return () => animation.cancel();
  }, [duration, reverse]);

  useEffect(() => {
    if (paused || dragging) motion.current.pause();
    else motion.current.play();
  }, [paused, dragging]);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    moved.current = false;
    // Keep taps targeted at the link while still allowing drags from the badge.
    const capture = event.target.closest('a') || event.currentTarget;
    capture.setPointerCapture(event.pointerId);
    const width = track.current.firstElementChild.getBoundingClientRect().width;
    drag.current = { capture, x: event.clientX, time: motion.current.currentTime, width };
    setDragging(true);
  }

  function move(event) {
    if (!drag.current?.capture.hasPointerCapture(event.pointerId)) return;
    const { x, time, width } = drag.current;
    if (!moved.current && Math.abs(event.clientX - x) < 6) return;
    moved.current = true;
    const offset = (x - event.clientX) * duration / width * (reverse ? -1 : 1);
    motion.current.currentTime = ((time + offset) % duration + duration) % duration;
  }

  return (
    <div className="team-row" onPointerDown={startDrag} onPointerMove={move}
      onClickCapture={event => { if (moved.current && event.detail) event.preventDefault(); }}
      onLostPointerCapture={() => { drag.current = null; setDragging(false); }}>
      <div className="team-track" ref={track}>
        {[false, true].map(copy => (
          <div key={String(copy)} className="team-group" aria-hidden={copy}>
            {members.map(member => <MemberCard key={member.id} member={member} copy={copy} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamGallery({ members }) {
  const gallery = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(gallery.current);
    return () => observer.disconnect();
  }, []);

  const middle = Math.ceil(members.length / 2);
  return (
    <div ref={gallery} className="team-gallery">
      <TeamRow members={members.slice(0, middle)} paused={!visible} />
      <TeamRow members={members.slice(middle)} paused={!visible} reverse />
    </div>
  );
}

export default function CouncilSection() {
  const [grid, setGrid] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const members = [
    {
      id: 'dhruv-padhiyar',
      linkedin: 'https://www.linkedin.com/in/dhruvpadhiyar/',
      name: 'Dhruv Padhiyar',
      role: 'President',
      image: dhruvPadhiyarImg
    },
    {
      id: 'dhruv-matariya',
      linkedin: 'https://www.linkedin.com/in/dhruv-matariya-1966a6325/',
      name: 'Dhruv Matariya',
      role: 'Vice President',
      image: dhruvMatariyaImg
    },
    {
      id: 'misari-lakhani',
      linkedin: 'https://www.linkedin.com/in/misari-lakhani-5ab51431b/',
      name: 'Misari Lakhani',
      role: 'General Secretary',
      image: misariLakhaniImg
    },
    {
      id: 'hiya-vashi',
      linkedin: 'https://www.linkedin.com/in/hiya-vashi-47257636a/',
      name: 'Hiya Vashi',
      role: 'General Secretary',
      image: hiyaVashiImg
    },
    {
      id: 'ishan-wadhwa',
      linkedin: 'https://www.linkedin.com/in/ishan-wadhwa-5670a8309/',
      name: 'Ishan Wadhwa',
      role: 'Managing Director',
      image: ishanWadhwaImg
    },
    {
      id: 'hrushiraj-patel',
      linkedin: 'https://www.linkedin.com/in/hrushiraj-patel-182575322/',
      name: 'Hrushiraj Patel',
      role: 'Managing Director',
      image: hrushirajPatelImg
    },
    {
      id: 'manthan-bhatt',
      name: 'Manthan Bhatt',
      role: 'Technical Head',
      image: manthanBhattImg
    },
    {
      id: 'kashyap-vadher',
      name: 'Kashyap Vadher',
      role: 'Technical Head',
      image: kashyapVadherImg
    },
    {
      id: 'jiya-patel',
      linkedin: 'https://www.linkedin.com/in/jiya-patel-919497321/',
      name: 'Jiya Patel',
      role: 'Software Developer',
      image: jiyaPatelImg
    },
    {
      id: 'jenin-patel',
      linkedin: 'https://www.linkedin.com/in/jenin-patel/',
      name: 'Jenin Patel',
      role: 'Software Developer',
      image: jeninPatelImg
    },
    {
      id: 'jenshi-gol',
      name: 'Jenshi Gol',
      role: 'Public Relations Officer',
      image: jenshiGolImg
    },
    {
      id: 'mahi-shah',
      name: 'Mahi Shah',
      role: 'Public Relations Officer',
      image: mahiShahImg
    },
    {
      id: 'krisha-malik',
      name: 'Krisha Malik',
      role: 'Publicity Head',
      image: krishaMalikImg
    },
    {
      id: 'richa-patel',
      name: 'Richa Patel',
      role: 'Social Media Head',
      image: richaPatelImg
    },
    {
      id: 'krisha-popat',
      name: 'Krisha Popat',
      role: 'Treasurer',
      image: krishaPopatImg
    }
  ];

  return (
    <section className="team-section reveal-on-scroll" id="team">
      <div className="section-container">
        <header className="section-header team-header">
          <h2 className="section-title">Our <span className="copper-text">team</span></h2>
          <div className="team-controls">
            <button type="button" aria-controls="team-members" aria-expanded={grid}
              onClick={() => setGrid(!grid)}>
              {grid ? <GalleryHorizontal size={17} /> : <LayoutGrid size={17} />}
              {grid ? 'Back to gallery' : 'View All Members'}
            </button>
          </div>
        </header>

        <div id="team-members">
          {grid ? (
            <div className="team-cards-grid">
              {members.map(member => <MemberCard key={member.id} member={member} />)}
            </div>
          ) : <TeamGallery members={members} />}
        </div>
      </div>
    </section>
  );
}

