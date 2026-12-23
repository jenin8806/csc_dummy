import React, { useState, useEffect } from 'react';
import CyberCursor from './components/CyberCursor';
import CyberCanvas from './components/CyberCanvas';
import ScrollTracker from './components/ScrollTracker';
import CyberQuizWidget from './components/CyberQuizWidget';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import CouncilSection from './components/CouncilSection';
import AchievementsSection from './components/AchievementsSection';
import FAQSection from './components/FAQSection';
import GetInTouchSection from './components/GetInTouchSection';
import RecruitmentModal from './components/RecruitmentModal';
import Footer from './components/Footer';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('web');
  const [toasts, setToasts] = useState([]);

  // Setup Appear-On-Scroll IntersectionObserver
  useEffect(() => {
    const revealAll = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll');
      elements.forEach((el) => {
        el.classList.add('is-visible');
      });
    };

    // Immediately reveal on load or hash jump
    revealAll();

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.01,
      rootMargin: '100px 0px 100px 0px'
    });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    window.addEventListener('hashchange', revealAll);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', revealAll);
    };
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
      <CyberCursor />
      <CyberCanvas />
      <ScrollTracker />
      <CyberQuizWidget onOpenAdmission={() => handleOpenModal('web')} />

      {/* Clean Glassmorphic Navbar */}
      <Navbar onOpenModal={() => handleOpenModal('web')} onShowToast={showToast} />

      {/* Main Content Flow */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection onOpenModal={() => handleOpenModal('web')} />

        {/* 2. What We Do Section */}
        <WhatWeDoSection />

        {/* 3. About CSC (Mission & Vision) */}
        <AboutSection />

        {/* 4. Upcoming Operations & Events */}
        <EventsSection />

        {/* 5. Leadership Council */}
        <CouncilSection />

        {/* 6. Major Achievements */}
        <AchievementsSection />

        {/* 7. FAQ Section (Accordion) */}
        <FAQSection />

        {/* 8. Get In Touch (Parallax CTA) */}
        <GetInTouchSection onOpenModal={() => handleOpenModal('web')} />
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
