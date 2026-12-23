import React from 'react';

export default function BentoGridTracks() {
  return (
    <section className="domains-section reveal-on-scroll" id="domains">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">SPECIALIZATIONS // 02</span>
          <h2 className="section-title">
            Core <span style={{ color: 'var(--accent-primary)' }}>Research Domains</span>
          </h2>
          <p className="section-subtitle">
            Specialized engineering tracks for undergraduate students across all disciplines.
          </p>
        </div>

        <div className="bento-grid">
          {/* Track 1 */}
          <div className="bento-card bento-span-2">
            <div className="bento-top">
              <span className="track-badge">TRACK_01</span>
              <span className="track-id">OFFENSIVE SECURITY</span>
            </div>
            <h3 className="track-title">Web Application & Cloud Security</h3>
            <p className="track-desc">
              Audit modern web architectures, GraphQL microservices, JWT authentication flows, and cloud infrastructure perimeters. Build automated fuzzers and static analysis tooling.
            </p>
            <div className="track-tech">
              <span className="tech-tag">API Pentesting</span>
              <span className="tech-tag">OAuth Flows</span>
              <span className="tech-tag">SSRF / SQLi</span>
              <span className="tech-tag">Burp Suite Pro</span>
            </div>
          </div>

          {/* Track 2 */}
          <div className="bento-card">
            <div className="bento-top">
              <span className="track-badge">TRACK_02</span>
              <span className="track-id">MATHEMATICS</span>
            </div>
            <h3 className="track-title">Cryptography & ZK Proofs</h3>
            <p className="track-desc">
              Mathematical foundations of asymmetric ciphers, elliptic curves, discrete logarithms, Zero-Knowledge Proofs, and smart contract protocol verification.
            </p>
            <div className="track-tech">
              <span className="tech-tag">RSA / ECC</span>
              <span className="tech-tag">ZK-SNARKs</span>
              <span className="tech-tag">Solidity Audits</span>
            </div>
          </div>

          {/* Track 3 */}
          <div className="bento-card">
            <div className="bento-top">
              <span className="track-badge">TRACK_03</span>
              <span className="track-id">SYSTEMS</span>
            </div>
            <h3 className="track-title">Reverse Engineering</h3>
            <p className="track-desc">
              Dissect compiled x86_64/ARM binaries, audit proprietary network protocols, defeat anti-debugging techniques, and evaluate embedded firmware.
            </p>
            <div className="track-tech">
              <span className="tech-tag">Ghidra</span>
              <span className="tech-tag">IDA Pro</span>
              <span className="tech-tag">x64dbg</span>
            </div>
          </div>

          {/* Track 4 */}
          <div className="bento-card">
            <div className="bento-top">
              <span className="track-badge">TRACK_04</span>
              <span className="track-id">LOW-LEVEL</span>
            </div>
            <h3 className="track-title">Binary Exploitation (PWN)</h3>
            <p className="track-desc">
              Analyze memory corruption vectors, Stack & Heap management internals, ROP chain construction, and modern OS mitigation bypasses.
            </p>
            <div className="track-tech">
              <span className="tech-tag">ROP Gadgets</span>
              <span className="tech-tag">Heap Exploits</span>
              <span className="tech-tag">Pwntools</span>
            </div>
          </div>

          {/* Track 5 */}
          <div className="bento-card bento-span-2">
            <div className="bento-top">
              <span className="track-badge">TRACK_05</span>
              <span className="track-id">INCIDENT RESPONSE</span>
            </div>
            <h3 className="track-title">Digital Forensics & SOC Operations (DFIR)</h3>
            <p className="track-desc">
              Investigate compromised server environments through volatile RAM memory triage, PCAP deep packet capture inspection, and Active Directory threat mapping.
            </p>
            <div className="track-tech">
              <span className="tech-tag">Volatility Memory Triage</span>
              <span className="tech-tag">Wireshark Analysis</span>
              <span className="tech-tag">SIEM Threat Hunting</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
