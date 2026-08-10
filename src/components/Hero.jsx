import { useEffect } from 'react';
import { siteContent } from '../data/content';
import { runHeroEntrance } from '../animations/introAnimation';
import { useEcoMode } from '../context/EcoModeContext';
import { scrollToSection } from '../utils/scrollTo';
import EcosystemCanvas from './EcosystemCanvas';

export default function Hero({ introComplete }) {
  const { isLowEffects } = useEcoMode();

  useEffect(() => {
    if (introComplete) {
      runHeroEntrance(isLowEffects);
    }
  }, [isLowEffects, introComplete]);

  return (
    <section id="hero" className="hero section">
      <EcosystemCanvas
        className={`hero-ecosystem-bg ${introComplete || isLowEffects ? 'hero-ecosystem-bg--visible' : ''}`}
        variant="hero"
        fullBleed
        paused={!introComplete && !isLowEffects}
      />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-badge">{siteContent.brand.subtitle}</span>
          <h1 className="hero-title">
            {siteContent.brand.name}
            <span className="hero-version">{siteContent.brand.version}</span>
          </h1>
          <p className="hero-tagline">
            COMPUTING THE FUTURE,
            <br />
            SUSTAINABLY.
          </p>
          <p className="hero-description">{siteContent.hero.description}</p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('about')}
              type="button"
            >
              {siteContent.hero.cta}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('timeline')}
              type="button"
            >
              {siteContent.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
