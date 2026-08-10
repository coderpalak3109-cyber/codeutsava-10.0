import { useState, useRef } from 'react';
import { siteContent } from '../data/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const listRef = useRef(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(index);
    }
  };

  return (
    <section id="faq" className="faq section">
      <div className="faq-grove-bg" aria-hidden="true" />
      <div className="container">
        <header className="section-header">
          <span className="section-label">06</span>
          <h2 className="section-title">{siteContent.faqs.title}</h2>
          <p className="section-subtitle">{siteContent.faqs.subtitle}</p>
        </header>

        <div className="faq-grove-label">Knowledge Grove</div>

        <div className="faq-list" ref={listRef}>
          {siteContent.faqs.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                key={item.question}
              >
                <button
                  className="faq-question"
                  onClick={() => toggle(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  aria-expanded={isOpen}
                  type="button"
                >
                  <span className="faq-node" aria-hidden="true" />
                  <span className="faq-question-text">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div className="faq-answer" aria-hidden={!isOpen}>
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="faq-contact">
          Got more questions? Reach out to{' '}
          <a href={`mailto:${siteContent.faqs.contact}`}>{siteContent.faqs.contact}</a>
        </p>
      </div>
    </section>
  );
}
