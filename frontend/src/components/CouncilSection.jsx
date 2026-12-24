import React, { useState } from 'react';
import { GalleryHorizontal, LayoutGrid, Linkedin } from 'lucide-react';
import GradientCarousel from './GradientCarousel';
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

function MemberCard({ member }) {
  return (
    <div className="team-arch-card">
      <div className="team-portrait">
        <div className="team-arch-frame">
          <img src={member.image} alt="" className="team-arch-img" loading="eager" decoding="async" draggable={false} />
        </div>
        {member.linkedin && (
          <a className="team-linkedin" href={member.linkedin} target="_blank" rel="noopener noreferrer"
            draggable={false}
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
              {grid ? 'Back to carousel' : 'View All Members'}
            </button>
          </div>
        </header>

        <div id="team-members">
          {grid ? (
            <div className="team-cards-grid">
              {members.map(member => <MemberCard key={member.id} member={member} />)}
            </div>
          ) : <GradientCarousel members={members} />}
        </div>
      </div>
    </section>
  );
}

