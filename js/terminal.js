/**
 * Cyber Security Club ITNU — Virtual Hacker Terminal Emulator
 * Features: Rich Command Sets, CTF Flags, Easter Eggs, Dynamic Output Rendering
 */

(function () {
  const terminalOutput = document.getElementById('terminal-output');
  const terminalInput = document.getElementById('terminal-input');
  const terminalSubmitBtn = document.getElementById('terminal-submit-btn');
  const copyBtn = document.getElementById('term-copy-btn');
  const clearBtn = document.getElementById('term-clear-btn');
  const quickChips = document.querySelectorAll('.qc-chip');

  if (!terminalOutput || !terminalInput) return;

  const commandHistory = [];
  let historyIndex = -1;

  // Sound FX trigger helper (global if available)
  function playBeep(freq = 600, duration = 0.04) {
    if (window.CyberAudio && window.CyberAudio.enabled) {
      window.CyberAudio.playTone(freq, 'sine', duration);
    }
  }

  // Available Commands & Handlers
  const COMMANDS = {
    help: () => `
<span class="text-cyan">━━━━━━━━━━━━━━━━ AVAILABLE COMMANDS ━━━━━━━━━━━━━━━━</span>
<span class="cmd-highlight">help</span>             : Display this command manifest
<span class="cmd-highlight">whoami</span>           : Current session authentication level
<span class="cmd-highlight">cat flag.txt</span>     : Attempt to read classified sector flag
<span class="cmd-highlight">scan</span>             : Run vulnerability port telemetry on ITNU nodes
<span class="cmd-highlight">tracks</span>           : List core research domains (Web, Crypto, Pwn, DFIR)
<span class="cmd-highlight">events</span>           : Display upcoming CTFs and hackathons
<span class="cmd-highlight">leaderboard</span>      : Show top collegiate CTF team rankings
<span class="cmd-highlight">matrix</span>           : Activate cyber telemetry matrix stream
<span class="cmd-highlight">join</span>             : Open official member induction protocol
<span class="cmd-highlight">clear</span>            : Flush terminal buffer
<span class="cmd-highlight">sudo [cmd]</span>       : Execute privileged operation
<span class="text-cyan">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`,

    whoami: () => `
<span class="text-emerald">[IDENTITY]</span>: guest_user@itnu.ac.in
<span class="text-cyan">[PERMISSIONS]</span>: Level 1 Cadet (Read / CTF Simulator Access)
<span class="text-dim">[STATUS]</span>: Eligible for CSC 2026-27 Core Recruitment`,

    'cat flag.txt': () => `
<span class="text-cyan">[READING /etc/flags/flag.txt...]</span>
<span class="text-emerald" style="font-weight:700; font-size:14px;">🚩 CSC{c0ll3g3_h4ck3rs_un1t3_2026}</span>
<span class="text-dim">[+] Nice find! Enter this in the War Room challenge box below for credit!</span>`,

    flag: () => `
<span class="text-dim">Hint: Use standard Unix commands to read files, e.g.:</span> <span class="cmd-highlight">cat flag.txt</span>`,

    tracks: () => `
<span class="text-emerald">[01] Web Application Exploitation</span> (OWASP Top 10, GraphQL, SSRF, XSS)
<span class="text-cyan">[02] Cryptography & Zero-Knowledge</span> (RSA, ECC, Lattices, Smart Contract Audits)
<span class="text-dim">[03] Binary Exploitation & PWN</span> (Heap, ROP, Format Strings, Shellcoding)
<span class="text-emerald">[04] Reverse Engineering & Malware</span> (Ghidra, IDA Pro, Anti-Debug Defeat)
<span class="text-cyan">[05] DFIR & Threat Hunting</span> (Memory Forensics, Volatility, Wireshark, SOC)`,

    events: () => `
<span class="text-emerald">📅 UPCOMING OPERATIONS:</span>
1. <span class="text-cyan">NirmaCTF 2026</span> — Oct 24, 2026 [24-Hr WarGame | $2,500+ Pool]
2. <span class="text-emerald">Zero-Day Hunting Bootcamp</span> — Nov 08, 2026 [Burp Suite Pro Masterclass]
3. <span class="text-cyan">Operation Red Fortress</span> — Nov 28, 2026 [Active Directory Simulation]`,

    leaderboard: () => `
<span class="text-cyan">🏆 NIRMA CTF LEADERBOARD (TOP SQUADS):</span>
 1. 🥇 <span class="text-emerald">0xDeadBeef</span> — 4,850 pts [ITNU]
 2. 🥈 <span class="text-cyan">NullByte_Squad</span> — 4,200 pts [IITB]
 3. 🥉 <span class="text-purple">BinaryBandits</span> — 3,950 pts [BITS]
 4. 🎖️ <span class="text-dim">CyberNinjas</span> — 3,400 pts [ITNU]
 5. 🎖️ <span class="text-dim">RootAccess</span> — 3,100 pts [DAIICT]`,

    scan: () => `
<span class="text-cyan">[+] Initiating Nmap-v7.92 Stealth SYN Scan on 10.0.4.0/24...</span>
Host 10.0.4.15 (itnu-core-srv) is UP (0.0014s latency).
PORT     STATE SERVICE     VERSION
22/tcp   OPEN  ssh         OpenSSH 9.2p1 (PrivKey Auth)
80/tcp   OPEN  http        Nginx 1.24.0 (Reverse Proxy)
443/tcp  OPEN  https       TLS 1.3 (ChaCha20-Poly1305)
1337/tcp OPEN  ctf-daemon  CSC-PwnLab-v2.0 [CHALLENGE READY]
<span class="text-emerald">[+] 4 open ports discovered. Security firewall active.</span>`,

    matrix: () => {
      triggerMatrixEffect();
      return `<span class="text-emerald">[+] MATRIX VISUAL PROTOCOL OVERRIDE ACTIVATED!</span>`;
    },

    join: () => {
      const modal = document.getElementById('join-modal');
      if (modal) modal.classList.add('active');
      return `<span class="text-emerald">[+] Opening Recruitment Protocol Modal...</span>`;
    },

    clear: () => {
      terminalOutput.innerHTML = '';
      return '';
    },

    sudo: (args) => {
      if (!args) return `<span class="text-dim">usage: sudo [command]</span>`;
      return `<span class="text-emerald">[ACCESS DENIED]</span>: 'guest' is not in the sudoers file. This incident will be reported to the ITNU Security Council 😈`;
    }
  };

  // Execution Engine
  function executeCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Record History
    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    // Create Echo Line
    const echoLine = document.createElement('div');
    echoLine.className = 'term-line';
    echoLine.innerHTML = `<span class="prompt-user">guest@csc-itnu</span><span class="prompt-colon">:</span><span class="prompt-path">~</span><span class="prompt-symbol">$</span> ${escapeHtml(trimmed)}`;
    terminalOutput.appendChild(echoLine);

    // Audio SFX
    playBeep(800, 0.05);

    // Parse command
    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const fullCmdLower = trimmed.toLowerCase();

    let outputHtml = '';

    if (COMMANDS[fullCmdLower]) {
      outputHtml = COMMANDS[fullCmdLower]();
    } else if (COMMANDS[mainCmd]) {
      outputHtml = COMMANDS[mainCmd](parts.slice(1).join(' '));
    } else {
      playBeep(300, 0.1);
      outputHtml = `<span class="text-dim">csc-sh: command not found: </span><span style="color:#ff3366">${escapeHtml(trimmed)}</span>. <span class="text-dim">Type </span><span class="cmd-highlight">help</span><span class="text-dim"> for available commands.</span>`;
    }

    if (outputHtml) {
      const respLine = document.createElement('div');
      respLine.className = 'term-line';
      respLine.innerHTML = outputHtml;
      terminalOutput.appendChild(respLine);
    }

    // Scroll to bottom
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Matrix Glitch Effect
  function triggerMatrixEffect() {
    const originalText = terminalOutput.innerHTML;
    let iterations = 0;
    const interval = setInterval(() => {
      const chars = '010101010101_CSC_ITNU_CYBER_PWN_ROOT_HACK_FLAG_01';
      let randomStream = '';
      for (let i = 0; i < 200; i++) {
        randomStream += chars[Math.floor(Math.random() * chars.length)];
      }
      terminalOutput.innerHTML = `<div class="term-line text-emerald" style="letter-spacing: 2px;">${randomStream}</div>`;
      iterations++;
      if (iterations > 6) {
        clearInterval(interval);
        terminalOutput.innerHTML = originalText + `<div class="term-line text-emerald">[+] Matrix stream parsed & verified.</div>`;
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }
    }, 100);
  }

  // Event Listeners
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(terminalInput.value);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  if (terminalSubmitBtn) {
    terminalSubmitBtn.addEventListener('click', () => {
      executeCommand(terminalInput.value);
      terminalInput.value = '';
    });
  }

  // Quick Command Chips
  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
      }
    });
  });

  // Action Buttons
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      terminalOutput.innerHTML = '';
      playBeep(400, 0.05);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(terminalOutput.innerText).then(() => {
        const toast = document.getElementById('toast-container');
        if (toast && window.showToast) {
          window.showToast('Terminal logs copied to clipboard!', 'success');
        }
      });
    });
  }
})();
