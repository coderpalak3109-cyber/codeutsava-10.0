import { useEffect, useRef, useCallback } from 'react';
import { runIntroAnimation, skipIntroAnimation } from '../animations/introAnimation';
import { useEcoMode } from '../context/EcoModeContext';
import IntroCircuitCanvas from './IntroCircuitCanvas';
import { siteContent } from '../data/content';

export default function IntroScreen({ onComplete, circuitRef }) {
  const timelineRef = useRef(null);
  const localCircuitRef = useRef(null);
  const activeCircuitRef = circuitRef || localCircuitRef;
  const { isLowEffects } = useEcoMode();
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();
    skipIntroAnimation(finish, activeCircuitRef);
  }, [finish, activeCircuitRef]);

  useEffect(() => {
    if (isLowEffects) {
      const timer = setTimeout(finish, 300);
      return () => clearTimeout(timer);
    }

    timelineRef.current = runIntroAnimation({
      onComplete: finish,
      circuitRef: activeCircuitRef,
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      timelineRef.current?.kill();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLowEffects, finish, activeCircuitRef, handleSkip]);

  if (isLowEffects) {
    return (
      <div className="intro-screen intro-screen--reduced" aria-hidden="true">
        <div className="intro-content">
          <h1 className="intro-title">
            <span className="intro-word">{siteContent.brand.name.toUpperCase()}</span>
            <span className="intro-version">{siteContent.brand.version}</span>
          </h1>
          <p className="intro-tagline">
            COMPUTING THE FUTURE,
            <br />
            SUSTAINABLY.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="intro-screen" role="dialog" aria-label="CodeUtsava intro">
      <IntroCircuitCanvas ref={activeCircuitRef} className="intro-circuit-canvas" />
      <div className="intro-boot-line" aria-hidden="true" />
      <div className="intro-content">
        <h1 className="intro-title">
          <span className="intro-word">{siteContent.brand.name.toUpperCase()}</span>
          <span className="intro-version">{siteContent.brand.version}</span>
        </h1>
        <p className="intro-tagline">
          COMPUTING THE FUTURE,
          <br />
          SUSTAINABLY.
        </p>
      </div>
      <button className="intro-skip btn-ghost" onClick={handleSkip} type="button">
        Skip Intro
      </button>
    </div>
  );
}
