import React from 'react';

import dhruvPadhiyarImg from '../assets/team/dhruv-padhiyar.jpg';
import dhruvMatariyaImg from '../assets/team/dhruv-matariya.jpg';
import misariLakhaniImg from '../assets/team/misari-lakhani.jpg';
import hiyaVashiImg from '../assets/team/hiya-vashi.jpg';
import ishanWadhwaImg from '../assets/team/ishan-wadhwa.jpg';
import hrushirajPatelImg from '../assets/team/hrushiraj-patel.jpg';
import manthanBhattImg from '../assets/team/manthan-bhatt.jpg';
import kashyapVadherImg from '../assets/team/kashyap-vadher.jpg';
import jiyaPatelImg from '../assets/team/jiya-patel.jpg';
import jeninPatelImg from '../assets/team/jenin-patel.jpg';
import jenshiGolImg from '../assets/team/jenshi-gol.jpg';
import mahiShahImg from '../assets/team/mahi-shah.jpg';
import krishaMalikImg from '../assets/team/krisha-malik.jpg';
import richaPatelImg from '../assets/team/richa-patel.jpg';
import krishaPopatImg from '../assets/team/krisha-popat.jpg';

export default function CouncilSection() {
  const members = [
    {
      id: 'dhruv-padhiyar',
      name: 'Dhruv Padhiyar',
      role: 'President',
      image: dhruvPadhiyarImg
    },
    {
      id: 'dhruv-matariya',
      name: 'Dhruv Matariya',
      role: 'Vice President',
      image: dhruvMatariyaImg
    },
    {
      id: 'misari-lakhani',
      name: 'Misari Lakhani',
      role: 'General Secretary',
      image: misariLakhaniImg
    },
    {
      id: 'hiya-vashi',
      name: 'Hiya Vashi',
      role: 'General Secretary',
      image: hiyaVashiImg
    },
    {
      id: 'ishan-wadhwa',
      name: 'Ishan Wadhwa',
      role: 'Managing Director',
      image: ishanWadhwaImg
    },
    {
      id: 'hrushiraj-patel',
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
      name: 'Jiya Patel',
      role: 'Software Developer',
      image: jiyaPatelImg
    },
    {
      id: 'jenin-patel',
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
        <header className="section-header">
          <h2 className="section-title">Our <span className="copper-text">team</span></h2>
        </header>

        {/* Board Members Grid */}
        <div className="team-cards-grid">
          {members.map((m) => (
            <div key={m.id} className="team-arch-card">
              <div className="team-arch-frame">
                <img
                  src={m.image}
                  alt={m.name}
                  className="team-arch-img"
                  loading="lazy"
                />
              </div>

              {/* Member Details */}
              <div className="team-card-info">
                <h3 className="team-member-name">{m.name}</h3>
                <div className="team-role-pill">{m.role}</div>
                

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

