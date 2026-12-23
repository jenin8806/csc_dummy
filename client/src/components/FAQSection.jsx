import React, { useState } from 'react';

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      q: 'Do I need prior cybersecurity or CTF experience to join?',
      a: 'Not at all. We welcome students at all skill levels—from beginners learning Linux and Python to experienced competitive players. We host beginner-friendly onboarding bootcamps every semester.'
    },
    {
      q: 'What resources do club members receive?',
      a: 'Members get access to our dedicated university lab sandbox, sponsored TryHackMe & HackTheBox VIP vouchers, mentorship from alumni in cybersecurity companies, and funding for national CTF finals.'
    },
    {
      q: 'How does the cohort recruitment process work?',
      a: 'Recruitment consists of an introductory puzzle or interest submission, followed by a casual interaction where we evaluate your curiosity, problem-solving mindset, and dedication to learn.'
    },
    {
      q: 'Can students from branches outside of CSE / IT apply?',
      a: 'Absolutely. Cybersecurity intersects with hardware (EC/EE), robotics (Mechanical/Mechatronics), mathematics, and policy. Any passionate ITNU student is welcome.'
    }
  ];

  const toggleFAQ = (idx) => {
    setActiveIndex(activeIndex === idx ? -1 : idx);
  };

  return (
    <section className="faq-section reveal-on-scroll" id="faq">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">INFORMATION // 07</span>
          <h2 className="section-title">
            Frequently Asked <span style={{ color: 'var(--accent-primary)' }}>Questions</span>
          </h2>
          <p className="section-subtitle">
            Common questions regarding induction, tracks, and student opportunities.
          </p>
        </div>

        <div className="faq-accordion">
          {faqs.map((faq, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isActive ? 'active' : ''}`}>
                <div className="faq-question" onClick={() => toggleFAQ(idx)}>
                  <span>{faq.q}</span>
                  <i className={`fa-solid fa-chevron-${isActive ? 'up' : 'down'}`} style={{ fontSize: '12px', color: 'var(--text-dim)' }} />
                </div>
                {isActive && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
