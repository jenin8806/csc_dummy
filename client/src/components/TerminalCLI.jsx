import React, { useState, useRef, useEffect } from 'react';

export default function TerminalCLI({ onOpenModal, onShowToast }) {
  const [history, setHistory] = useState([
    { type: 'dim', content: '[+] CSC-ITNU Virtual Security Shell v4.2.0-STABLE (x86_64-itnu-linux)' },
    { type: 'emerald', content: '[+] Environment authenticated. Type `help` to list commands.' },
    { type: 'cyan', content: '[i] Available: `events`, `flag`, `scan`, `leaderboard`, `whoami`' }
  ]);

  const [inputVal, setInputVal] = useState('');
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    const newHistory = [...history, { type: 'prompt', content: `guest@csc-itnu:~$ ${raw}` }];
    const lower = raw.toLowerCase();

    if (lower === 'help') {
      newHistory.push({
        type: 'html',
        content: `AVAILABLE COMMANDS:
help             : Show available CLI operations
whoami           : Display student session authorization
cat flag.txt     : Inspect encrypted flag payload
scan             : Telemetry scan on ITNU lab subnet
events           : Upcoming CTF tournaments and workshops
leaderboard      : Top collegiate ranking board
join             : Open membership application modal
clear            : Clear console output`
      });
    } else if (lower === 'cat flag.txt') {
      newHistory.push({
        type: 'emerald',
        content: `🚩 CSC{c0ll3g3_h4ck3rs_un1t3_2026}\n[+] Flag discovered! Submit in the CTF challenge box below.`
      });
    } else if (lower === 'flag') {
      newHistory.push({
        type: 'dim',
        content: `Hint: Use 'cat flag.txt' to view file content.`
      });
    } else if (lower === 'whoami') {
      newHistory.push({
        type: 'cyan',
        content: `[IDENTITY]: guest_cadet@itnu.ac.in\n[AFFILIATION]: Institute of Technology, Nirma University\n[STATUS]: Eligible for CSC 2026-27 Induction`
      });
    } else if (lower === 'events') {
      newHistory.push({
        type: 'emerald',
        content: `UPCOMING SESSIONS:\n1. NirmaCTF 2026 — Oct 24, 2026 [24-Hr Inter-College CTF]\n2. Zero-Day Vulnerability Workshop — Nov 08, 2026\n3. Active Directory Enterprise Defense — Nov 28, 2026`
      });
    } else if (lower === 'leaderboard') {
      newHistory.push({
        type: 'cyan',
        content: `TOP COLLEGIATE CTF TEAMS:\n 1. 🥇 0xDeadBeef — 4,850 pts [ITNU]\n 2. 🥈 NullByte_Squad — 4,200 pts [IIT Bombay]\n 3. 🥉 BinaryBandits — 3,950 pts [BITS Pilani]`
      });
    } else if (lower === 'scan') {
      newHistory.push({
        type: 'cyan',
        content: `[+] Subnet Telemetry 10.0.4.0/24:\nPORT 22/tcp  OPEN  SSH\nPORT 80/tcp  OPEN  HTTP (Nginx)\nPORT 443/tcp OPEN  HTTPS (TLS 1.3)\nPORT 1337/tcp OPEN CTF-Lab`
      });
    } else if (lower === 'join') {
      onOpenModal();
      newHistory.push({ type: 'emerald', content: `[+] Initializing recruitment modal...` });
    } else if (lower === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else {
      newHistory.push({
        type: 'dim',
        content: `Command not recognized: ${raw}. Type 'help' for available commands.`
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCommand(inputVal);
  };

  return (
    <section className="terminal-section reveal-on-scroll" id="terminal-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">SIMULATION // 03</span>
          <h2 className="section-title">
            Interactive <span style={{ color: 'var(--accent-primary)' }}>CLI Environment</span>
          </h2>
          <p className="section-subtitle">
            Explore club operations, discover hidden flags, and inspect student telemetry via command line.
          </p>
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="term-controls">
              <span className="term-btn term-close" />
              <span className="term-btn term-min" />
              <span className="term-btn term-max" />
            </div>
            <div className="term-title">guest@csc-itnu: /usr/local/bin</div>
            <div className="term-actions">
              <button
                className="term-action-btn"
                onClick={() => setHistory([])}
                title="Clear"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="terminal-body" ref={outputRef}>
            {history.map((item, idx) => (
              <div key={idx} className={`term-line text-${item.type}`}>
                <pre style={{ margin: 0, fontFamily: 'inherit', whiteSpace: 'pre-wrap' }}>
                  {item.content}
                </pre>
              </div>
            ))}
          </div>

          <div className="terminal-prompt-line">
            <span className="prompt-user">guest@csc-itnu</span>
            <span className="prompt-colon">:</span>
            <span className="prompt-path">~</span>
            <span className="prompt-symbol">$</span>
            <input
              type="text"
              className="terminal-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command ('help', 'cat flag.txt', 'events', 'scan')..."
              autoComplete="off"
              spellCheck="false"
            />
            <button
              className="term-submit-btn"
              onClick={() => handleCommand(inputVal)}
            >
              &crarr;
            </button>
          </div>

          <div className="quick-commands-bar">
            <span className="qc-label">Quick:</span>
            {['help', 'cat flag.txt', 'events', 'scan', 'leaderboard', 'join'].map((cmd) => (
              <button
                key={cmd}
                className="qc-chip"
                onClick={() => handleCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
