import React, { useState, useEffect } from 'react';
import { SkipForward, Terminal } from 'lucide-react';
import cscLogo from '../assets/CyberSecurity.png';

export default function CyberPreloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('BOOTING QUANTUM DEFENSE ENGINE...');
  const [scrambleText, setScrambleText] = useState('0x7F // DECRYPTING');
  const [isDone, setIsDone] = useState(false);
  const [isFading, setIsFading] = useState(false);

  // Scramble letters pool
  const chars = '0123456789ABCDEF$#@%&*!~<>=/\\';

  useEffect(() => {
    // Realistic cyber loading curve (~2.8s total duration)
    let curr = 0;
    const interval = setInterval(() => {
      // Natural variable increments
      const increment = Math.random() > 0.25 ? 1 : 2;
      curr += increment;

      // Real-time micro checkpoint delays at verification stages
      if (curr === 30 || curr === 65 || curr === 88) {
        if (Math.random() > 0.5) {
          return;
        }
      }

      if (curr >= 100) {
        curr = 100;
        setProgress(100);
        clearInterval(interval);
      } else {
        setProgress(curr);
      }
    }, 32);

    return () => clearInterval(interval);
  }, []);

  // Update status messages based on progress
  useEffect(() => {
    if (progress < 25) {
      setStageText('BOOTING QUANTUM DEFENSE ENGINE...');
    } else if (progress < 55) {
      setStageText('DECRYPTING 256-BIT AES HANDSHAKE...');
    } else if (progress < 85) {
      setStageText('VERIFYING BIOMETRIC CREDENTIALS...');
    } else if (progress < 100) {
      setStageText('ESTABLISHING SECURE NEURAL LINK...');
    } else {
      setStageText('ACCESS GRANTED // WELCOME AGENT');
      // Hold at 100% so the user can see completion
      const fadeTimer = setTimeout(() => setIsFading(true), 600);
      const finishTimer = setTimeout(() => {
        setIsDone(true);
        if (onFinish) onFinish();
      }, 1200);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(finishTimer);
      };
    }
  }, [progress, onFinish]);

  // Scramble animation for header
  useEffect(() => {
    const scrambleInterval = setInterval(() => {
      if (progress < 100) {
        let randStr = '';
        for (let i = 0; i < 18; i++) {
          randStr += chars[Math.floor(Math.random() * chars.length)];
        }
        setScrambleText(randStr);
      } else {
        setScrambleText('CSC // ITNU ACCESS GRANTED');
      }
    }, 60);

    return () => clearInterval(scrambleInterval);
  }, [progress]);

  // Allow ESC key to skip
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFading(true);
        setTimeout(() => {
          setIsDone(true);
          if (onFinish) onFinish();
        }, 300);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onFinish]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      setIsDone(true);
      if (onFinish) onFinish();
    }, 250);
  };

  if (isDone) return null;

  return (
    <div className={`cyber-preloader-root ${isFading ? 'preloader-fade-out' : ''}`}>
      {/* Background Matrix Grid & CRT Scanlines */}
      <div className="preloader-bg-grid" />
      <div className="preloader-scanline-fx" />

      {/* Top HUD Telemetry Bar */}
      <div className="preloader-top-hud">
        <div className="preloader-hud-tag">
          <span className="hud-pulse-dot" />
          <span>CSC_CORE_v2.6 // SECURITY_LEVEL: MAXIMUM</span>
        </div>
        <button
          type="button"
          className="preloader-skip-btn"
          onClick={handleSkip}
          aria-label="Skip loading animation"
        >
          <span>BYPASS [ESC]</span>
          <SkipForward size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Central Holographic Cyber Shield & Radar Target */}
      <div className="preloader-center-stage">
        {/* Radar Concentric Rings */}
        <div className="preloader-radar-wrap">
          <div className="radar-ring-outer" />
          <div className="radar-ring-middle" />
          <div className="radar-ring-inner" />
          <div className="radar-crosshair-h" />
          <div className="radar-crosshair-v" />

          {/* Central Logo with Holographic Scanline */}
          <div className="preloader-logo-frame">
            <img
              src={cscLogo}
              alt="Cyber Security Club Logo"
              className="preloader-shield-logo"
            />
            <div className="preloader-laser-sweep" />
          </div>
        </div>

        {/* Hacker Scrambled Cypher Title */}
        <div className="preloader-text-block">
          <div className="preloader-scramble-cipher">{scrambleText}</div>
          <h1 className="preloader-main-title">
            CYBER SECURITY <span className="text-accent-glow">CLUB</span>
          </h1>
          <div className="preloader-sub-tag">INSTITUTE OF TECHNOLOGY, NIRMA UNIVERSITY</div>
        </div>

        {/* Dynamic Progress Indicator */}
        <div className="preloader-progress-module">
          <div className="preloader-progress-track">
            <div
              className="preloader-progress-fill"
              style={{ width: `${progress}%` }}
            />
            {/* Segmented notches */}
            <div className="progress-notches">
              <span /><span /><span /><span /><span />
            </div>
          </div>

          <div className="preloader-meta-row">
            <span className="preloader-status-text">
              <Terminal size={16} aria-hidden="true" /> {stageText}
            </span>
            <span className="preloader-percentage-num">
              {progress.toString().padStart(3, '0')}%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Terminal Telemetry Ticker */}
      <div className="preloader-bottom-hud">
        <div className="preloader-log-line">
          <span>PORT: 443 [TLS 1.3]</span>
          <span className="hud-sep">|</span>
          <span>AES_256_GCM: ACTIVE</span>
          <span className="hud-sep">|</span>
          <span>INTEGRITY_CHECK: PASSED</span>
        </div>
      </div>
    </div>
  );
}
