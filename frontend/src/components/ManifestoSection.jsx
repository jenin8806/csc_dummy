import React from 'react';

export default function ManifestoSection() {
  return (
    <section className="about-section reveal-on-scroll" id="about">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">DIRECTIVE // 01</span>
          <h2 className="section-title">
            Engineering Tomorrow's <span style={{ color: 'var(--accent-primary)' }}>Cyber Resilience</span>
          </h2>
          <p className="section-subtitle">
            Cultivating rigorous engineering discipline, ethical vulnerability discovery, and institutional cyber defense.
          </p>
        </div>

        <div className="about-manifesto-grid">
          <div className="manifesto-card">
            <div className="box-tag">// 01_OFFENSIVE_RESEARCH</div>
            <h3>Security Engineering</h3>
            <p>
              In-depth research on modern web protocols, API security boundaries, cloud misconfigurations, and automated vulnerability scanning pipelines in Go and Python.
            </p>
            <div className="pill-tags">
              <span>OWASP Top 10</span><span>Burp Suite</span><span>Go / Python</span><span>Cloud Auditing</span>
            </div>
          </div>

          <div className="manifesto-card">
            <div className="box-tag">// 02_DEFENSIVE_ARCHITECTURE</div>
            <h3>Infrastructure Hardening</h3>
            <p>
              Designing zero-trust enterprise perimeters, SIEM log telemetry pipelines, endpoint detection routines, and incident mitigation playbooks for real networks.
            </p>
            <div className="pill-tags">
              <span>Wazuh</span><span>Wireshark</span><span>Snort</span><span>SIEM Telemetry</span>
            </div>
          </div>

          <div className="manifesto-card">
            <div className="box-tag">// 03_COMPETITIVE_CTF</div>
            <h3>National War Games</h3>
            <p>
              Representing Nirma University at premier inter-collegiate CTF tournaments globally, including DEFCON Quals, PicoCTF, and National Cyber Olympiads.
            </p>
            <div className="pill-tags">
              <span>PicoCTF</span><span>HackTheBox</span><span>TryHackMe</span><span>CTFtime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
