import React from 'react';

export default function KineticRibbon() {
  const row1 = [
    'DEFEND',
    'EXPLOIT',
    'ETHICAL HACKING',
    'CTF SQUAD',
    'RESEARCH',
    'DIGITAL FORENSICS',
    'ZERO TRUST',
    'CYBER DEFENSE'
  ];

  const row2 = [
    'CRYPTOGRAPHY',
    'REVERSE ENGINEERING',
    'PENETRATION TESTING',
    'BINARY PWN',
    'INCIDENT RESPONSE',
    'RED TEAM',
    'BLUE TEAM',
    'MALWARE ANALYSIS'
  ];

  return (
    <div className="kinetic-marquee-container" aria-hidden="true">
      {/* Upper Scrolling Track */}
      <div className="kinetic-marquee-track track-left">
        <div className="kinetic-marquee-inner">
          {row1.concat(row1).map((word, i) => (
            <span
              key={`r1-${i}`}
              className={`kinetic-word ${i % 2 === 0 ? 'word-solid' : 'word-stroke'}`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Lower Scrolling Track */}
      <div className="kinetic-marquee-track track-right">
        <div className="kinetic-marquee-inner">
          {row2.concat(row2).map((word, i) => (
            <span
              key={`r2-${i}`}
              className={`kinetic-word ${i % 2 === 1 ? 'word-solid' : 'word-stroke'}`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
