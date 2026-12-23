/**
 * Cyber Security Club ITNU — Main Interactive Controller
 * Coordinates: Mouse HUD, Y-Axis Scroll Tracker, Glassmorphic Navbar,
 * Audio Synthesizer, Typewriter Engine, CTF Solver, and Modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. WEB AUDIO API SYNTHESIZER (CYBER AUDIO FX)
  // =========================================================================
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioContext = null;

  window.CyberAudio = {
    enabled: false,
    init() {
      if (!audioContext && AudioCtx) {
        audioContext = new AudioCtx();
      }
    },
    playTone(freq = 440, type = 'sine', duration = 0.05, gainValue = 0.08) {
      if (!this.enabled) return;
      try {
        this.init();
        if (audioContext.state === 'suspended') {
          audioContext.resume();
        }
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioContext.currentTime);

        gain.gain.setValueAtTime(gainValue, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start();
        osc.stop(audioContext.currentTime + duration);
      } catch (err) {
        // audio silently fails if not permitted
      }
    }
  };

  const sfxToggleBtn = document.getElementById('sfx-toggle');
  const sfxIcon = document.getElementById('sfx-icon');
  const sfxTooltip = sfxToggleBtn ? sfxToggleBtn.querySelector('.tooltip') : null;

  if (sfxToggleBtn) {
    sfxToggleBtn.addEventListener('click', () => {
      window.CyberAudio.enabled = !window.CyberAudio.enabled;
      if (window.CyberAudio.enabled) {
        window.CyberAudio.init();
        window.CyberAudio.playTone(880, 'triangle', 0.08);
        sfxIcon.className = 'fa-solid fa-volume-high';
        sfxToggleBtn.classList.add('active');
        if (sfxTooltip) sfxTooltip.textContent = 'Audio SFX: ON';
        showToast('Cyber Audio Telemetry: ACTIVATED', 'success');
      } else {
        sfxIcon.className = 'fa-solid fa-volume-xmark';
        sfxToggleBtn.classList.remove('active');
        if (sfxTooltip) sfxTooltip.textContent = 'Audio SFX: OFF';
        showToast('Cyber Audio Telemetry: MUTED', 'info');
      }
    });
  }

  // =========================================================================
  // 2. BOTTOM-RIGHT CORNER MOUSE TRACKING & TELEMETRY HUD
  // =========================================================================
  const hudCoordsVal = document.getElementById('hud-coords-val');
  const hudSectorVal = document.getElementById('hud-sector-val');
  const hudLatencyVal = document.getElementById('hud-latency-val');

  let lastMouseMoveTime = Date.now();
  let jitterCounter = 0;

  window.addEventListener('mousemove', (e) => {
    if (hudCoordsVal) {
      const padX = String(e.clientX).padStart(4, '0');
      const padY = String(e.clientY).padStart(4, '0');
      hudCoordsVal.textContent = `X: ${padX} | Y: ${padY}`;
    }

    // Dynamic sector calculation based on quad
    jitterCounter++;
    if (jitterCounter % 15 === 0 && hudSectorVal) {
      const quadX = e.clientX > window.innerWidth / 2 ? 'E' : 'W';
      const quadY = e.clientY > window.innerHeight / 2 ? 'S' : 'N';
      const hex = Math.floor((e.clientX * e.clientY) % 255).toString(16).toUpperCase();
      hudSectorVal.textContent = `SEC: 0x${hex}_${quadX}${quadY}`;
    }

    // Ping / Latency Simulation
    if (jitterCounter % 25 === 0 && hudLatencyVal) {
      const simulatedPing = Math.floor(Math.random() * 12 + 8);
      hudLatencyVal.textContent = `${simulatedPing}ms`;
      const heroPing = document.getElementById('ping-metric');
      if (heroPing) heroPing.textContent = `${simulatedPing}ms`;
    }
  });

  // =========================================================================
  // 3. Y-AXIS SCROLL TRACKER & SCROLL-TO-TOP BUTTON
  // =========================================================================
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const scrollPctLabel = document.getElementById('scroll-pct-label');
  const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
  const mainNav = document.getElementById('main-nav');

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    const clampedPct = Math.min(Math.max(scrollPercent, 0), 100);

    if (scrollProgressBar) {
      scrollProgressBar.style.height = `${clampedPct}%`;
    }

    if (scrollPctLabel) {
      const formattedPct = String(Math.round(clampedPct)).padStart(2, '0');
      scrollPctLabel.textContent = `${formattedPct}%`;
    }

    // Glassmorphism Navbar Scrolled State
    if (mainNav) {
      if (scrollTop > 40) {
        mainNav.classList.add('scrolled');
      } else {
        mainNav.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      window.CyberAudio.playTone(1050, 'sine', 0.08);
    });
  }

  // =========================================================================
  // 4. DYNAMIC ROTATING TYPEWRITER IN HERO SECTION
  // =========================================================================
  const typewriterElement = document.getElementById('typewriter-text');
  const phrases = [
    'Ethical Hacking & Bug Hunting',
    'Capture The Flag (CTF) Conquests',
    'Zero-Day Vulnerability Research',
    'Active Directory & Red Teaming',
    'Digital Forensics & SOC Defense',
    'Smart Contract Security Audits'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // =========================================================================
  // 5. STATS ANIMATED COUNTERS
  // =========================================================================
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function animateStatsCounter() {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.getAttribute('data-target') || '0', 10);
      const countSpan = stat.querySelector('.count');
      if (!countSpan) return;

      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          countSpan.textContent = target;
          clearInterval(timer);
        } else {
          countSpan.textContent = current;
        }
      }, 30);
    });
  }

  // Intersection Observer for Stats
  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedStats) {
            animatedStats = true;
            animateStatsCounter();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(statsSection);
  }

  // =========================================================================
  // 6. MINI CTF CIPHER SOLVER
  // =========================================================================
  const ctfForm = document.getElementById('ctf-form');
  const flagInput = document.getElementById('flag-input');
  const challengeFeedback = document.getElementById('challenge-feedback');

  // Solution is: Hex -> "CSC{h0j3kf_plo37_17ah}" -> ROT13 -> "CSC{u0w3xs_cyb37_17nu}" / or direct flag
  // Let's accept valid flag permutations or the direct CTF token:
  const VALID_FLAGS = [
    'CSC{u0w3xs_cyb37_17nu}',
    'CSC{c0ll3g3_h4ck3rs_un1t3_2026}',
    'CSC{h0j3kf_plo37_17ah}',
    'CSC{cyber_security_itnu_2026}'
  ];

  if (ctfForm) {
    ctfForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredFlag = flagInput.value.trim();

      if (VALID_FLAGS.includes(enteredFlag)) {
        window.CyberAudio.playTone(1200, 'triangle', 0.2);
        challengeFeedback.innerHTML = `
          <div class="feedback-success" style="color: var(--neon-green); background: rgba(0,255,157,0.1); border: 1px solid var(--neon-green); padding: 12px; border-radius: 6px; margin-top: 10px;">
            <i class="fa-solid fa-circle-check"></i> <strong>EXPLOIT CONFIRMED!</strong> +150 Points awarded. You have unlocked VIP Cadet status.
          </div>
        `;
        showToast('FLAG CAPTURED! +150 PTS Added to your scoreboard.', 'success');
      } else {
        window.CyberAudio.playTone(250, 'sawtooth', 0.2);
        challengeFeedback.innerHTML = `
          <div class="feedback-error" style="color: var(--neon-red); background: rgba(255,51,102,0.1); border: 1px solid var(--neon-red); padding: 12px; border-radius: 6px; margin-top: 10px;">
            <i class="fa-solid fa-triangle-exclamation"></i> <strong>INVALID FLAG:</strong> Check hex bytes and ROT13 transposition. Format: <code>CSC{...}</code>
          </div>
        `;
        showToast('INCORRECT FLAG. Decryption payload mismatch.', 'error');
      }
    });
  }

  // =========================================================================
  // 7. FAQ ACCORDION HANDLERS
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach((f) => f.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
          window.CyberAudio.playTone(550, 'sine', 0.04);
        }
      });
    }
  });

  // =========================================================================
  // 8. RECRUITMENT MODAL & APPLICATION FLOW
  // =========================================================================
  const joinModal = document.getElementById('join-modal');
  const openModalBtns = [
    document.getElementById('open-join-modal-btn'),
    document.getElementById('hero-join-btn'),
    document.getElementById('mobile-join-btn'),
    document.getElementById('cta-join-btn')
  ].filter(Boolean);

  const closeModalBtn = document.getElementById('close-modal-btn');
  const recruitmentForm = document.getElementById('recruitment-form');
  const formSuccess = document.getElementById('form-success');
  const modalDoneBtn = document.getElementById('modal-done-btn');

  function openModal() {
    if (joinModal) {
      joinModal.classList.add('active');
      window.CyberAudio.playTone(720, 'sine', 0.06);
    }
  }

  function closeModal() {
    if (joinModal) {
      joinModal.classList.remove('active');
    }
  }

  openModalBtns.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (joinModal) {
    joinModal.addEventListener('click', (e) => {
      if (e.target === joinModal) closeModal();
    });
  }

  if (recruitmentForm) {
    recruitmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.CyberAudio.playTone(950, 'triangle', 0.15);
      recruitmentForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('active');
      showToast('Application transmitted to CSC ITNU Council!', 'success');
    });
  }

  if (modalDoneBtn) {
    modalDoneBtn.addEventListener('click', () => {
      closeModal();
      setTimeout(() => {
        if (recruitmentForm) recruitmentForm.style.display = 'block';
        if (formSuccess) formSuccess.classList.remove('active');
        if (recruitmentForm) recruitmentForm.reset();
      }, 400);
    });
  }

  // =========================================================================
  // 9. EVENT REGISTRATION TOASTS & BUTTON ACTIONS
  // =========================================================================
  const eventRegBtns = document.querySelectorAll('.event-reg-btn');
  eventRegBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const eventName = btn.getAttribute('data-event') || 'Event';
      window.CyberAudio.playTone(850, 'sine', 0.08);
      openModal();
      const trackSelect = document.getElementById('applicant-track');
      if (trackSelect) trackSelect.value = 'web';
      showToast(`Initiating reservation for: ${eventName}`, 'info');
    });
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
      window.CyberAudio.playTone(600, 'sine', 0.04);
    });

    const mobileLinks = mobileDrawer.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
      });
    });
  }

  // =========================================================================
  // 10. GLOBAL TOAST NOTIFICATION SYSTEM
  // =========================================================================
  window.showToast = function (message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `cyber-toast toast-${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check neon-green';
    if (type === 'error') iconClass = 'fa-solid fa-triangle-exclamation text-red';

    toast.innerHTML = `
      <i class="${iconClass}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentElement) toast.parentElement.removeChild(toast);
      }, 300);
    }, 4000);
  };
});
