import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import cscLogo from '../assets/CyberSecurity.png';

export default function Footer() {
  return (
    <footer className="cyber-footer">
      <div className="footer-container">
        <div className="footer-grid-three-col">
          {/* Col 1: Brand */}
          <div className="footer-brand-col">
            <div className="brand-logo footer-logo-wrap">
              <img
                src={cscLogo}
                alt="Cyber Security Club"
                className="brand-logo-img"
              />
              <div className="brand-meta-line">
                <span className="footer-brand-title">CSC</span>
                <span className="footer-brand-sub">Cyber Security Club</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Institute of Technology, Nirma University
            </p>
          </div>

          {/* Col 2: Explore */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-nav-list">
              <li><a href="#about">About Us</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#team">Team</a></li>
              <li><a href="mailto:csc.nu@nirmauni.ac.in">Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="footer-connect-col">
            <h4 className="footer-col-title">Connect With Us</h4>
            <div className="footer-email-link-row">
              <a href="mailto:csc.nu@nirmauni.ac.in" className="footer-email-link">
                <Mail aria-hidden="true" />
                <span>csc.nu@nirmauni.ac.in</span>
              </a>
            </div>
            <div className="footer-social-icons-row">
              <a
                href="https://www.linkedin.com/company/cyber-security-club-itnu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cyber Security Club on LinkedIn"
                className="footer-social-icon-btn"
              >
                <Linkedin aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com/csc.itnu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-icon-btn"
              >
                <Instagram aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <span>&copy; 2026 CSC</span>
        </div>
      </div>
    </footer>
  );
}
