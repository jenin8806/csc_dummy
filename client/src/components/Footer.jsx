import React from 'react';

export default function Footer() {
  return (
    <footer className="cyber-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="brand-logo footer-logo">
              <div className="logo-shield">
                <i className="fa-solid fa-shield-halved" />
              </div>
              <div className="brand-meta">
                <span className="brand-title">
                  CSC <span className="neon-text">ITNU</span>
                </span>
                <span className="brand-sub">DEFEND // EXPLOIT // INNOVATE</span>
              </div>
            </div>
            <p className="footer-desc">
              Official Cyber Security & Competitive Hacking Society of Institute of Technology, Nirma University, Ahmedabad.
            </p>
            <div className="footer-socials">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github" />
              </a>
              <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                <i className="fa-brands fa-discord" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <div className="footer-heading">NAVIGATION</div>
            <ul className="footer-links">
              <li>
                <a href="#about"><i className="fa-solid fa-chevron-right" /> About Us</a>
              </li>
              <li>
                <a href="#domains"><i className="fa-solid fa-chevron-right" /> Cyber Tracks</a>
              </li>
              <li>
                <a href="#terminal-section"><i className="fa-solid fa-chevron-right" /> Virtual Terminal</a>
              </li>
              <li>
                <a href="#challenge"><i className="fa-solid fa-chevron-right" /> CTF Challenge</a>
              </li>
              <li>
                <a href="#events"><i className="fa-solid fa-chevron-right" /> WarGames & Events</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading">CYBER RESOURCES</div>
            <ul className="footer-links">
              <li>
                <a href="https://picoctf.org" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-arrow-up-right-from-square" /> PicoCTF Gym
                </a>
              </li>
              <li>
                <a href="https://hackthebox.com" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-arrow-up-right-from-square" /> HackTheBox Academy
                </a>
              </li>
              <li>
                <a href="https://owasp.org" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-arrow-up-right-from-square" /> OWASP Top 10
                </a>
              </li>
              <li>
                <a href="https://ctftime.org" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-arrow-up-right-from-square" /> CTFtime Leaderboard
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading">SYSTEM DIAGNOSTICS</div>
            <div className="sys-diag-box">
              <div className="diag-row">
                <span>STATUS:</span>
                <span className="neon-green">ALL SYSTEMS OPERATIONAL</span>
              </div>
              <div className="diag-row">
                <span>CAMPUS:</span>
                <span>ITNU, AHMEDABAD</span>
              </div>
              <div className="diag-row">
                <span>FIREWALL:</span>
                <span className="neon-cyan">ENFORCING ZERO-TRUST</span>
              </div>
              <div className="diag-row">
                <span>MERN STACK:</span>
                <span className="neon-purple">ACTIVE & SYNCED</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            &copy; 2026 Cyber Security Club, ITNU. Built with passion by students, for students.
          </div>
          <div className="footer-disclaimer">
            All offensive security research is conducted strictly within authorized sandbox environments in compliance with legal and ethical standards.
          </div>
        </div>
      </div>
    </footer>
  );
}
