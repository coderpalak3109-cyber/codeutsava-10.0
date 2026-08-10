import { useEffect, useRef } from 'react';
import { siteContent } from '../data/content';
import { useEcoMode } from '../context/EcoModeContext';

const STAGES = [
  { id: 'device', label: 'Old Device', icon: '▣' },
  { id: 'components', label: 'Components', icon: '◈' },
  { id: 'ewaste', label: 'E-Waste', icon: '◇' },
  { id: 'recycling', label: 'Recycling', icon: '↻' },
  { id: 'materials', label: 'Recovered', icon: '◉' },
  { id: 'future', label: 'New Tech', icon: '✦' },
];

export default function BeyondTheScreen() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const { isLowEffects } = useEcoMode();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const stages = track.querySelectorAll('.beyond-stage');
    const flowLine = track.querySelector('.beyond-flow-line');

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1,
        (window.innerHeight * 0.5 - rect.top) / (rect.height - window.innerHeight * 0.3)
      ));

      track.style.setProperty('--beyond-progress', progress);

      stages.forEach((stage, i) => {
        const threshold = i / Math.max(stages.length - 1, 1);
        stage.classList.toggle('beyond-stage--active', progress >= threshold - 0.04);
      });

      if (flowLine) {
        flowLine.style.setProperty('--flow-progress', progress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [isLowEffects]);

  return (
    <section id="beyond" className="beyond-screen section" ref={sectionRef}>
      <div className="beyond-bg-pattern" aria-hidden="true" />
      <div className="container">
        <header className="section-header beyond-header">
          <span className="section-label">{siteContent.beyond.label}</span>
          <h2 className="section-title">{siteContent.beyond.title}</h2>
          <p className="section-subtitle">{siteContent.beyond.subtitle}</p>
        </header>

        <div className="beyond-track" ref={trackRef}>
          <div className="beyond-flow-line" aria-hidden="true">
            <div className="beyond-flow-active" />
          </div>

          <div className="beyond-stages">
            {STAGES.map((stage, index) => (
              <div className="beyond-stage" key={stage.id} style={{ '--stage-index': index }}>
                <div className="beyond-stage-node">
                  <span className="beyond-stage-icon">{stage.icon}</span>
                </div>
                <span className="beyond-stage-label">{stage.label}</span>
              </div>
            ))}
          </div>

          <div className="beyond-visual" aria-hidden="true">
            <svg className="beyond-lifecycle-svg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
              <g className="beyond-svg-device">
                <rect x="160" y="40" width="80" height="120" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="172" y="52" width="56" height="72" rx="2" fill="rgba(0,255,136,0.08)" stroke="none" />
                <circle cx="200" cy="138" r="4" fill="currentColor" opacity="0.5" />
              </g>
              <g className="beyond-svg-parts">
                <rect className="beyond-part beyond-part--1" x="120" y="60" width="20" height="20" rx="2" />
                <rect className="beyond-part beyond-part--2" x="260" y="80" width="16" height="16" rx="2" />
                <circle className="beyond-part beyond-part--3" cx="200" cy="170" r="8" />
                <path className="beyond-part beyond-part--4" d="M140,100 L180,100 L180,120 L140,120 Z" />
              </g>
              <g className="beyond-svg-recycle">
                <path d="M200,100 Q160,100 140,130 Q120,160 160,160" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M200,100 Q240,100 260,130 Q280,160 240,160" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              </g>
              <g className="beyond-svg-network">
                <line x1="100" y1="100" x2="200" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <line x1="200" y1="80" x2="300" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <line x1="150" y1="140" x2="250" y2="140" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <circle cx="100" cy="100" r="5" fill="currentColor" />
                <circle cx="200" cy="80" r="6" fill="currentColor" />
                <circle cx="300" cy="100" r="5" fill="currentColor" />
                <circle cx="150" cy="140" r="4" fill="currentColor" />
                <circle cx="250" cy="140" r="4" fill="currentColor" />
              </g>
            </svg>
          </div>
        </div>

        <p className="beyond-message">{siteContent.beyond.message}</p>
      </div>
    </section>
  );
}
