import React, { useState, useEffect } from 'react';
import CyberCanvas from './components/CyberCanvas';
import MouseTrackerHUD from './components/MouseTrackerHUD';
import ScrollTracker from './components/ScrollTracker';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import ManifestoSection from './components/ManifestoSection';
import BentoGridTracks from './components/BentoGridTracks';
import TerminalCLI from './components/TerminalCLI';
import CipherCTFLab from './components/CipherCTFLab';
import EventsSection from './components/EventsSection';
import CouncilSection from './components/CouncilSection';
import FAQSection from './components/FAQSection';
import RecruitmentModal from './components/RecruitmentModal';
import Footer from './components/Footer';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('web');
  const [toasts, setToasts] = useState([]);

  // Setup Appear-On-Scroll IntersectionObserver
  useEffect(() => {
    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleOpenModal = (track = 'web') => {
    setSelectedTrack(track);
    setModalOpen(true);
  };

  return (
    <>
      {/* Subtle Static Grid Canvas */}
      <CyberCanvas />

      {/* Y-Axis Scroll Progress & Apex Return Dock */}
      <ScrollTracker />

      {/* Minimalist Bottom-Right Mouse Tracker HUD */}
      <MouseTrackerHUD />

      {/* Clean Glassmorphic Navbar */}
      <Navbar onOpenModal={() => handleOpenModal('web')} onShowToast={showToast} />

      {/* Main Content with Reveal On Scroll */}
      <main id="main-content">
        <HeroSection onOpenModal={() => handleOpenModal('web')} />
        <StatsSection />
        <ManifestoSection />
        <BentoGridTracks />
        <TerminalCLI onOpenModal={() => handleOpenModal('web')} onShowToast={showToast} />
        <CipherCTFLab onShowToast={showToast} />
        <EventsSection onOpenModal={handleOpenModal} onShowToast={showToast} />
        <CouncilSection />
        <FAQSection />

        {/* Call to Action Banner */}
        <section className="cta-banner-section reveal-on-scroll">
          <div className="section-container">
            <div className="cta-box">
              <span className="cta-tag">ADMISSIONS &bull; 2026-27</span>
              <h2 className="cta-title">
                Join The Cyber Security <span style={{ color: 'var(--accent-primary)' }}>Community</span>
              </h2>
              <p className="cta-desc">
                Collaborate with 650+ student researchers and engineers at Nirma University defending networks and publishing zero-day findings.
              </p>
              <div className="cta-buttons">
                <button
                  className="cyber-btn cyber-btn-primary"
                  onClick={() => handleOpenModal('web')}
                >
                  <span>APPLY FOR MEMBERSHIP &#x2197;</span>
                </button>
                <a
                  href="https://discord.gg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cyber-btn cyber-btn-secondary"
                >
                  <span>OFFICIAL DISCORD</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Recruitment Modal */}
      <RecruitmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultTrack={selectedTrack}
        onShowToast={showToast}
      />

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`cyber-toast toast-${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
