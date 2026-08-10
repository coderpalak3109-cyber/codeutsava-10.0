import { useState, useEffect, useRef } from 'react';
import { siteContent } from '../data/content';
import { useEcoMode } from '../context/EcoModeContext';

export default function Timeline() {
  const [activeId, setActiveId] = useState(siteContent.timeline.events[0].id);
  const wrapperRef = useRef(null);
  const { isLowEffects } = useEcoMode();
  const events = siteContent.timeline.events;

  useEffect(() => {
    if (isLowEffects) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.eventId;
            if (id) setActiveId(id);
          }
        });
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: 0.5 }
    );

    const eventEls = wrapperRef.current?.querySelectorAll('.timeline-event');
    eventEls?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isLowEffects]);

  return (
    <section id="timeline" className="timeline section">
      <div className="container">
        <header className="section-header">
          <span className="section-label">04</span>
          <h2 className="section-title">{siteContent.timeline.title}</h2>
          <p className="section-subtitle">{siteContent.timeline.subtitle}</p>
        </header>

        <div className="timeline-wrapper" ref={wrapperRef}>
          <svg className="timeline-branch" viewBox="0 0 40 600" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="timeline-branch-path"
              d="M20,10 Q20,80 20,120 T20,240 T20,360 T20,480 T20,590"
              fill="none"
              stroke="rgba(0,255,136,0.15)"
              strokeWidth="2"
              strokeDasharray="600"
              strokeDashoffset="600"
            />
          </svg>

          <div className="timeline-events">
            {events.map((event, index) => (
              <button
                key={event.id}
                data-event-id={event.id}
                className={`timeline-event ${
                  activeId === event.id ? 'timeline-event--active' : ''
                }`}
                onClick={() => setActiveId(event.id)}
                onFocus={() => setActiveId(event.id)}
                type="button"
                aria-expanded={activeId === event.id}
              >
                <div className="timeline-node">
                  <span className="timeline-node-ring" aria-hidden="true" />
                  <span className="timeline-node-dot" />
                  <span className="timeline-node-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="timeline-event-content card">
                  <time className="timeline-date">{event.date}</time>
                  <h3 className="timeline-event-title">{event.title}</h3>
                  <p className="timeline-event-desc">{event.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
