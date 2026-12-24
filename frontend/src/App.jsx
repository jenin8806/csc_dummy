import React, { useState, useLayoutEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { documentTitle } from './pages';
import CyberPreloader from './components/CyberPreloader';
import CyberCursor from './components/CyberCursor';
import CyberCanvas from './components/CyberCanvas';
import ScrollTracker from './components/ScrollTracker';
import CyberQuizWidget from './components/CyberQuizWidget';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ClubOverview from './components/ClubOverview';
import WhatWeDoSection from './components/WhatWeDoSection';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import EventGallery from './components/EventGallery';
import { pastEvents } from './components/eventAlbums';
import Gallery from './components/Gallery';
import CouncilSection from './components/CouncilSection';
import AchievementsSection from './components/AchievementsSection';
import FAQSection from './components/FAQSection';
import GetInTouchSection from './components/GetInTouchSection';
import RecruitmentModal from './components/RecruitmentModal';
import Footer from './components/Footer';

const pages = [
  ['what-we-do', WhatWeDoSection],
  ['about', AboutSection],
  ['events', EventsSection],
  ['team', CouncilSection],
  ['gallery', Gallery],
  ['contact', GetInTouchSection]
];

export default function App() {
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const home = path === '/';
  const page = path === '/events/past' ? '/events' : path;
  const legacy = home && pages.find(([slug]) => hash === '#' + slug);
  const [showIntro] = useState(() => home && !hash);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('web');
  const [toasts, setToasts] = useState([]);

  useLayoutEffect(() => {
    document.title = documentTitle(path);
    const section = home && hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    setModalOpen(false);
  }, [path, home, hash]);

  useLayoutEffect(() => {
    // Prepare before first paint so the observer never hides already visible content.
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.replace('reveal-pending', 'is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -4% 0px' });

    const groups = document.querySelectorAll(
      '.section-header, .club-goal, .activity-photo, .achievement-spotlight-grid, .get-in-touch-free-content'
    );
    groups.forEach(group => {
      group.classList.add('reveal-pending');
      observer.observe(group);
    });
    return () => {
      observer.disconnect();
      groups.forEach(group => group.classList.remove('reveal-pending'));
    };
  }, [page]);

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

  if (legacy) return <Navigate replace to={'/' + legacy[0]} />;

  return (
    <>
      {showIntro && <CyberPreloader />}
      <CyberCursor />
      <CyberCanvas />
      <ScrollTracker />
      <CyberQuizWidget onOpenAdmission={() => handleOpenModal('web')} />

      <Navbar key={home ? 'home' : 'inner'} home={home} pages={pages} onOpenModal={() => handleOpenModal('web')} />

      <main id="main-content" className={home ? 'home-page' : 'inner-page'}>
        <Routes>
          <Route path="/" element={<>
            <HeroSection onOpenModal={() => handleOpenModal('web')} />
            <ClubOverview />
            <AchievementsSection />
            <FAQSection />
            <GetInTouchSection onOpenModal={() => handleOpenModal('web')} />
          </>} />
          {pages.map(([slug, Section]) => (
            <Route key={slug} path={'/' + slug} element={<Section onOpenModal={() => handleOpenModal('web')} />} />
          ))}
          <Route path="/achievements" element={<Navigate replace to="/#achievements" />} />
          <Route path="/faq" element={<Navigate replace to="/#faq" />} />
          <Route path="/events/past" element={<EventsSection activeTab="past" />} />
          {pastEvents.map(event => (
            <Route key={event.id} path={'/events/' + event.id + '/gallery'}
              element={<EventGallery key={event.id} event={event} />} />
          ))}
          <Route path="*" element={
            <section className="section-container missing-page">
              <h1 className="section-title">Page not found</h1>
              <Link className="story-link" to="/">Return home</Link>
            </section>
          } />
        </Routes>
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
