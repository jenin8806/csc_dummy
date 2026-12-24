import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, History, Globe, UsersRound } from 'lucide-react';
import captureTheFlagPhoto from '../assets/optimized/capture-the-flag-upcoming.webp';
import PastEvents from './PastEvents';

export default function EventsSection({ activeTab = 'upcoming' }) {
  const navigate = useNavigate();

  const upcomingEvents = [
    {
      id: 'capture-the-flag-upcoming',
      image: captureTheFlagPhoto,
      title: 'Capture The Flag (CTF)',
      category: 'COMPETITION',
      participants: 'Open to All',
      date: 'Date to be announced',
      description: 'Solve challenges in web security, cryptography, reverse engineering, and digital forensics.',
      location: 'Online'
    }
  ];

  return (
    <section className="events-section reveal-on-scroll" id="events">
      <div className="section-container">
        <header className="section-header">
          <h2 className="section-title">Events &amp; <span className="copper-text">workshops</span></h2>
          <div className="events-tabs-wrapper">
            <div className="events-tabs-container" role="group" aria-label="Filter events">
              <div className={`events-tab-glider glider-${activeTab}`} aria-hidden="true" />
              <button
                type="button"
                className={`events-tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
                aria-pressed={activeTab === 'upcoming'}
                onClick={() => navigate('/events')}
              >
                <CalendarDays size={16} aria-hidden="true" /> Upcoming
              </button>
              <button
                type="button"
                className={`events-tab-btn ${activeTab === 'past' ? 'active' : ''}`}
                aria-pressed={activeTab === 'past'}
                onClick={() => navigate('/events/past')}
              >
                <History size={16} aria-hidden="true" /> Past events
              </button>
            </div>
          </div>
        </header>

        {activeTab === 'past' ? <PastEvents /> : (
          <div className="events-cards-grid">
            {upcomingEvents.map((event) => (
              <article key={event.id} className={`event-photo-card ${activeTab}-card`}>
                <div className="card-image-wrap">
                  <img
                    src={event.image}
                    alt={event.alt || ''}
                    className="card-thumb-img"
                    loading="eager"
                    decoding="async"
                  />
                  {!event.date && (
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
                  {event.date && (
                    <span className="card-location-meta">
                      <CalendarDays size={15} aria-hidden="true" /> {event.date}
                    </span>
                  )}
                  {event.location && (
                    <div className="card-footer-action">
                      <span className="card-location-meta">
                        <Globe size={15} aria-hidden="true" /> {event.location}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
