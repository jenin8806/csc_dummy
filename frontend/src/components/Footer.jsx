import { Link } from 'react-router-dom';
import React from 'react';
import { Mail } from 'lucide-react';
import SocialLinks from './SocialLinks';
import cscLogo from '../assets/optimized/logo.webp';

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
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/what-we-do">What We Do</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/team">Team</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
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
              <SocialLinks className="footer-social-icon-btn" />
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
