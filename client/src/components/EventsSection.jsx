import React from 'react';

export default function EventsSection({ onOpenModal, onShowToast }) {
  const events = [
    {
      id: 'nirma-ctf-2026',
      title: 'NirmaCTF 2026: 24-Hour Collegiate WarGame',
      category: 'CTF TOURNAMENT',
      status: 'REGISTRATION LIVE',
      date: { month: 'OCT', day: '24', year: '2026' },
      location: 'Online & Lab 304, ITNU',
      time: '24 Hours Non-Stop',
      description: 'The flagship inter-college Jeopardy-style CTF hosted by CSC ITNU. Compete in Web, Crypto, Reverse, and Forensics tracks.'
    },
    {
      id: 'zero-day-bootcamp',
      title: 'Hands-On Security Auditing with Burp Suite Pro',
      category: 'WORKSHOP',
      status: 'UPCOMING',
      date: { month: 'NOV', day: '08', year: '2026' },
      location: 'Auditorium B, Nirma University',
      time: '10:00 AM - 04:00 PM',
      description: 'Practical masterclass on modern API bug hunting, business logic flaws, OAuth vulnerabilities, and ethical disclosure standards.'
    },
    {
      id: 'red-fortress-ad',
      title: 'Active Directory Infrastructure & Defense Drill',
      category: 'SIMULATION',
      status: 'UPCOMING',
      date: { month: 'NOV', day: '28', year: '2026' },
      location: 'ITNU Cyber Range Lab',
      time: '02:00 PM - 06:00 PM',
      description: 'Hands-on enterprise lab: Kerberoasting, DCSync attack paths, and defensive telemetry analysis in an isolated sandbox.'
    }
  ];

  const handleRegister = (eventName) => {
    onOpenModal(eventName);
    onShowToast(`Reservation initiated for: ${eventName}`, 'info');
  };

  return (
    <section className="events-section reveal-on-scroll" id="events">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">OPERATIONS // 05</span>
          <h2 className="section-title">
            Upcoming <span style={{ color: 'var(--accent-primary)' }}>Club Events & Drills</span>
          </h2>
          <p className="section-subtitle">
            Hands-on technical bootcamps, internal CTFs, and defense simulations at Nirma University.
          </p>
        </div>

        <div className="events-timeline">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-date">
                <span className="month">{event.date.month}</span>
                <span className="day">{event.date.day}</span>
                <span className="year">{event.date.year}</span>
              </div>
              <div className="event-body">
                <div className="event-tags">
                  <span className={`tag-status ${event.status.includes('LIVE') ? 'live' : 'upcoming'}`}>
                    &bull; {event.status}
                  </span>
                  <span className="tag-cat">{event.category}</span>
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-desc">{event.description}</p>
                <div className="event-meta">
                  <span>{event.location}</span>
                  <span>&bull;</span>
                  <span>{event.time}</span>
                </div>
              </div>
              <div className="event-action">
                <button
                  className="cyber-btn cyber-btn-outline"
                  onClick={() => handleRegister(event.title)}
                >
                  RSVP &#x2197;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
