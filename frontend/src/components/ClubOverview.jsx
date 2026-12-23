import React from 'react';

export default function ClubOverview() {
  return (
    <section id="club-overview" aria-labelledby="club-overview-title">
      <div className="section-container">
        <header className="section-header club-intro">
          <h2 className="section-title" id="club-overview-title">
            What is <span className="copper-text">CSC?</span>
          </h2>
          <p>CSC is Nirma University’s student-led Cyber Security Club. We learn to protect systems by testing them together.</p>
        </header>
        <div className="club-goals">
          <div className="club-goal">
            <h3>Our Vision</h3>
            <p>A campus where every student can spot a security risk and help others stay safe.</p>
          </div>
          <div className="club-goal">
            <h3>Our Mission</h3>
            <p>Give students a place to practise cybersecurity through guided labs, team challenges and talks with professionals.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
