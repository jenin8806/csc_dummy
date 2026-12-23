import React, { useState } from 'react';
import clubLogo from '../assets/optimized/logo.webp';
import { Minus, Plus } from 'lucide-react';

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(-1);

  const faqs = [
    {
      q: 'How can I contact the club?',
      a: <a href="mailto:csc.nu@nirmauni.ac.in">Email csc.nu@nirmauni.ac.in</a>
    },
    {
      q: 'Are there any prerequisites to participate?',
      a: 'No. We welcome beginners and run workshops that start with the basics.'
    },
    {
      q: 'What activities does the club organize?',
      a: 'We run workshops, Capture the Flag competitions, and guest talks throughout the academic year.'
    },
    {
      q: 'Is there a membership fee?',
      a: 'No. Membership and club events are free.'
    }
  ];

  const toggleFAQ = (idx) => {
    setActiveIndex((current) => current === idx ? -1 : idx);
  };

  return (
    <section className="faq-section reveal-on-scroll" id="faq">
      <div className="section-container">
        <header className="section-header">
          <h2 className="section-title">Frequently asked <span className="highlight-cyan">questions</span></h2>
        </header>

        <div className="faq-accordion faq-chat">
          {faqs.map((faq, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isActive ? 'active' : ''}`}>
                <button type="button" className="faq-question" aria-expanded={isActive} aria-controls={`faq-answer-${idx}`} onClick={() => toggleFAQ(idx)}>
                  <span>{faq.q}</span>
                  {isActive
                    ? <Minus className="faq-toggle-icon" size={19} aria-hidden="true" />
                    : <Plus className="faq-toggle-icon" size={19} aria-hidden="true" />}
                </button>
                <div className="faq-answer-panel" id={`faq-answer-${idx}`} hidden={!isActive}>
                  <div className="faq-answer-inner">
                    <img src={clubLogo} width="34" height="34" alt="CSC" loading="eager" />
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

