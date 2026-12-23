import React, { useState } from 'react';
import { CalendarDays, History, MapPin, UsersRound } from 'lucide-react';
import captureTheFlagPhoto from '../assets/events/capture-the-flag-upcoming.jpg';
import hackverseOnePhoto from '../assets/events/hackverse-1.jpg';
import hackverseTwoPhoto from '../assets/events/hackverse-2.jpg';
import hackverseThreePhoto from '../assets/events/hackverse-3.jpg';
import csgcBriefingPhoto from '../assets/events/csgc-2.jpg';
import expertLecturePhoto from '../assets/events/expert-lecture-careers.jpg';
import cyberAwarenessPhoto from '../assets/events/cyber-awareness.jpg';
import devSecOpsPhoto from '../assets/events/devsecops-past-workshop.jpg';

export default function EventsSection() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 'capture-the-flag-upcoming',
      image: captureTheFlagPhoto,
      title: 'Capture The Flag (CTF)',
      category: 'COMPETITION',
      participants: 'Open to All',
      date: 'Date to be announced',
      description: 'Solve challenges in web security, cryptography, reverse engineering, and digital forensics.',
      location: 'Venue to be announced'
    }
  ];

  const pastEvents = [
    {
      id: 'hackverse-3',
      image: hackverseThreePhoto,
      title: 'HACKVERSE Episode 3: The Next Frontier',
      category: 'FLAGSHIP SUMMIT & CTF',
      participants: '420+ participants',
      description: 'The annual club summit featured malware analysis, hardware security demos, and a CTF competition.'
    },
    {
      id: 'hackverse-2',
      image: hackverseTwoPhoto,
      title: 'HACKVERSE Episode 2: ACCESS GRANTED',
      category: 'FLAGSHIP WORKSHOP',
      participants: '200+ participants',
      description: 'A live demonstration on Windows malware, Android spyware, and digital espionage.'
    },
    {
      id: 'hackverse-1',
      image: hackverseOnePhoto,
      title: 'HACKVERSE Episode 1: The Journey Begins',
      category: 'INAUGURAL EVENT',
      participants: '300+ participants',
      description: 'An introduction to software vulnerabilities, data breaches, and the dark web.'
    },
    {
      id: 'csgc-2',
      image: csgcBriefingPhoto,
      title: 'CSGC 2.0 Briefing',
      category: 'CHALLENGE BRIEFING',
      participants: '95 participants',
      description: 'Hemang Prakhar introduced students to the Cybersecurity Grand Challenge 2.0.'
    },
    {
      id: 'expert-lecture-careers',
      image: expertLecturePhoto,
      title: 'Expert Lecture on Careers in Cybersecurity',
      category: 'INDUSTRY TALK',
      participants: '90+ participants',
      description: 'A discussion about career paths, certifications, and roles in offensive and defensive security.'
    },
    {
      id: 'cyber-awareness',
      image: cyberAwarenessPhoto,
      title: 'Cyber Awareness Session',
      category: 'COMMUNITY SEMINAR',
      participants: '92 participants',
      description: 'Interactive cybersecurity awareness and digital hygiene seminar for university students and faculty.'
    },
    {
      id: 'devsecops-past-workshop',
      image: devSecOpsPhoto,
      title: 'Workshop on DevSecOps & Cloud Security',
      category: 'TECHNICAL WORKSHOP',
      participants: '110+ participants',
      description: 'A hands-on workshop on CI/CD security, secrets management, and cloud hardening.'
    }
  ];

  const events = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <section className="events-section reveal-on-scroll" id="events">
      <div className="section-container">
        <header className="section-header" style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 className="section-title">EVENTS &amp; <span className="copper-text">WORKSHOPS</span></h2>
          <p className="events-lead-subtitle">
            Join our cybersecurity workshops, competitions, and industry talks.
          </p>
          <div className="events-tabs-wrapper">
            <div className="events-tabs-container" role="group" aria-label="Filter events">
              <div className={`events-tab-glider glider-${activeTab}`} aria-hidden="true" />
              <button
                type="button"
                className={`events-tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
                aria-pressed={activeTab === 'upcoming'}
                onClick={() => setActiveTab('upcoming')}
              >
                <CalendarDays size={16} aria-hidden="true" /> Upcoming Events
              </button>
              <button
                type="button"
                className={`events-tab-btn ${activeTab === 'past' ? 'active' : ''}`}
                aria-pressed={activeTab === 'past'}
                onClick={() => setActiveTab('past')}
              >
                <History size={16} aria-hidden="true" /> Past Events
              </button>
            </div>
          </div>
        </header>

        {events.length ? (
          <div className="events-cards-grid">
            {events.map((event) => (
              <article key={event.id} className={`event-photo-card ${activeTab}-card`}>
                <div className="card-image-wrap">
                  <img
                    src={event.image}
                    alt=""
                    className="card-thumb-img"
                    loading="lazy"
                  />
                  {event.date ? (
                    <div className="card-date-overlay" aria-label={event.date}>
                      <span className="date-month">TBA</span>
                      <span className="date-day">SOON</span>
                    </div>
                  ) : (
                    <span className="card-badge-category">{event.category}</span>
                  )}
                </div>
                <div className="card-content-wrap">
                  {event.date && <span className="card-category-tag">{event.category}</span>}
                  <h3 className="card-event-heading">{event.title}</h3>
                  <div className="card-participants-pill">
                    <UsersRound size={15} aria-hidden="true" /> <span>{event.participants}</span>
                  </div>
                  <p className="card-event-description">{event.description}</p>
                  {event.location && (
                    <div className="card-footer-action">
                      <span className="card-location-meta">
                        <MapPin size={15} aria-hidden="true" /> {event.location}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="events-empty-state">No events to show.</p>
        )}
      </div>
    </section>
  );
}
