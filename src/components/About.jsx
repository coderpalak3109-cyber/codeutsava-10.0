import { useRef } from 'react';
import { siteContent } from '../data/content';

export default function About() {
  const sectionRef = useRef(null);

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="about-circuit-bg" aria-hidden="true" />
      <div className="container">
        <header className="section-header about-header">
          <span className="section-label">01</span>
          <h2 className="section-title">{siteContent.about.title}</h2>
          <p className="section-subtitle">{siteContent.about.subtitle}</p>
        </header>

        <div className="about-grid">
          <div className="about-visual">
            <div className="about-visual-stage">
              <div className="about-transform about-transform--circuit">
                <svg viewBox="0 0 200 120" className="about-transform-svg" aria-hidden="true">
                  <path d="M20,60 H60 V30 H100 V60 H140 V90 H180" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="60" cy="30" r="4" fill="currentColor" />
                  <circle cx="100" cy="60" r="4" fill="currentColor" />
                  <circle cx="140" cy="90" r="4" fill="currentColor" />
                </svg>
                <span className="about-transform-label">Circuit</span>
              </div>
              <div className="about-transform-arrow" aria-hidden="true">→</div>
              <div className="about-transform about-transform--compute">
                <svg viewBox="0 0 200 120" className="about-transform-svg" aria-hidden="true">
                  <rect x="60" y="35" width="80" height="50" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M75,55 H125 M75,65 H110" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                </svg>
                <span className="about-transform-label">Efficiency</span>
              </div>
              <div className="about-transform-arrow" aria-hidden="true">→</div>
              <div className="about-transform about-transform--green">
                <svg viewBox="0 0 200 120" className="about-transform-svg" aria-hidden="true">
                  <path d="M100,90 Q100,60 80,45 Q100,55 100,30 Q100,55 120,45 Q100,60 100,90" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="100" cy="30" r="5" fill="currentColor" opacity="0.8" />
                </svg>
                <span className="about-transform-label">Green Tech</span>
              </div>
            </div>
            <p className="about-visual-caption">Technology + Responsibility</p>
          </div>

          <div className="about-content-col">
            <div className="about-text">
              {siteContent.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-stats">
              {siteContent.about.stats.map((stat) => (
                <div className="about-stat card" key={stat.label}>
                  <span className="about-stat-value">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
