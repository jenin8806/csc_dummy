import React from 'react';

export default function CouncilSection() {
  const members = [
    {
      name: 'Dhruv Padhiyar',
      role: 'President',
      handle: 'Cyber Security Club Lead',
      bio: 'Leading strategic vision, collegiate cyber operations, and security initiatives.',
      icon: 'fa-solid fa-crown'
    },
    {
      name: 'Dhruv Matariya',
      role: 'Vice President',
      handle: 'Operations & Strategy',
      bio: 'Coordinating club executions, inter-collegiate partnerships, and high-impact initiatives.',
      icon: 'fa-solid fa-shield-halved'
    },
    {
      name: 'Misari Lakhani',
      role: 'General Secretary',
      handle: 'Club Administration',
      bio: 'Overseeing club administration, scheduling, operational workflows, and team synchronizations.',
      icon: 'fa-solid fa-file-shield'
    },
    {
      name: 'Hiya Vashi',
      role: 'General Secretary',
      handle: 'Operations & Secretariat',
      bio: 'Managing documentation, administrative compliance, and organizational logistics.',
      icon: 'fa-solid fa-clipboard-check'
    },
    {
      name: 'Ishan Wadhwa',
      role: 'Managing Director',
      handle: 'Executive Director',
      bio: 'Directing club operations, executive executions, and strategic expansion plans.',
      icon: 'fa-solid fa-briefcase'
    },
    {
      name: 'Hrushiraj Patel',
      role: 'Managing Director',
      handle: 'Executive Planning',
      bio: 'Driving program management, internal roadmaps, and event scale.',
      icon: 'fa-solid fa-chart-line'
    },
    {
      name: 'Manthan Bhatt',
      role: 'Technical Head',
      handle: 'Core Tech Lead',
      bio: 'Leading technical workshops, CTF problem authoring, and offensive/defensive architecture.',
      icon: 'fa-solid fa-terminal'
    },
    {
      name: 'Kashyap Vadher',
      role: 'Technical Head',
      handle: 'Systems & Infrastructure',
      bio: 'Managing technical infrastructure, labs, challenges, and cyber training sessions.',
      icon: 'fa-solid fa-microchip'
    },
    {
      name: 'Jiya Patel',
      role: 'Software Developer',
      handle: 'Platform Engineering',
      bio: 'Building full-stack web applications, CTF portal infrastructure, and interactive tools.',
      icon: 'fa-solid fa-code'
    },
    {
      name: 'Jenin Patel',
      role: 'Software Developer',
      handle: 'Software Engineering',
      bio: 'Developing resilient software solutions, backend APIs, and community tools.',
      icon: 'fa-solid fa-laptop-code'
    },
    {
      name: 'Jenshi Gol',
      role: 'Public Relations Officer',
      handle: 'Public Relations & Outreach',
      bio: 'Connecting the club with industry speakers, sponsors, and student communities.',
      icon: 'fa-solid fa-bullhorn'
    },
    {
      name: 'Mahi Shah',
      role: 'Public Relations Officer',
      handle: 'External Communications',
      bio: 'Driving outreach initiatives, community engagement, and institutional partnerships.',
      icon: 'fa-solid fa-comments'
    },
    {
      name: 'Krisha Malik',
      role: 'Publicity Head',
      handle: 'Media & Promotions',
      bio: 'Orchestrating campaign publicity, creative designs, and brand visibility.',
      icon: 'fa-solid fa-palette'
    },
    {
      name: 'Richa Patel',
      role: 'Social Media Head',
      handle: 'Digital Presence',
      bio: 'Curating social media content, digital presence, and member spotlight broadcasts.',
      icon: 'fa-solid fa-hashtag'
    },
    {
      name: 'Krisha Popat',
      role: 'Treasurer',
      handle: 'Finance & Budget',
      bio: 'Managing budget allocations, financial ledger, sponsorship funds, and audit filings.',
      icon: 'fa-solid fa-coins'
    }
  ];

  return (
    <section className="team-section reveal-on-scroll" id="team">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">LEADERSHIP // 06</span>
          <h2 className="section-title">
            Student <span style={{ color: 'var(--accent-primary)' }}>Command Council</span>
          </h2>
          <p className="section-subtitle">
            Undergraduate researchers and coordinators driving technical excellence at CSC ITNU.
          </p>
        </div>

        <div className="team-grid">
          {members.map((m, idx) => (
            <div key={idx} className="team-card">
              <div className="team-avatar">
                <div className="avatar-hexagon">
                  <i className={m.icon} />
                </div>
                <span className="team-role-badge">{m.role}</span>
              </div>
              <h3 className="team-name">{m.name}</h3>
              <div className="team-handle">{m.handle}</div>
              <p className="team-bio">{m.bio}</p>
              <div className="team-socials">
                <a href="#" className="social-link" title="GitHub" aria-label="GitHub">
                  <i className="fa-brands fa-github" />
                </a>
                <a href="#" className="social-link" title="LinkedIn" aria-label="LinkedIn">
                  <i className="fa-brands fa-linkedin" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
