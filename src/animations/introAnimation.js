import gsap from 'gsap';

export function runIntroAnimation({ onComplete, circuitRef }) {
  const tl = gsap.timeline({
    onComplete,
    defaults: { ease: 'power2.inOut' },
  });

  const circuit = circuitRef?.current;

  tl.set('.intro-screen', { opacity: 1, pointerEvents: 'auto', visibility: 'visible' })
    .set('.intro-content', { opacity: 0 })
    .set('.intro-boot-line', { scaleX: 0, opacity: 0 })

    // Phase 1: Digital boot-up
    .to(circuit ? { boot: 1 } : {}, {
      boot: 1,
      duration: 0.4,
      onUpdate: function () {
        circuit?.setBoot(this.targets()[0].boot);
      },
    })
    .to('.intro-boot-line', { scaleX: 1, opacity: 1, duration: 0.5 }, 0.1)
    .to(circuit ? { progress: 0.3 } : {}, {
      progress: 0.3,
      duration: 0.8,
      onUpdate: function () {
        circuit?.setProgress(this.targets()[0].progress);
      },
    }, 0.2)

    // Phase 2: Fragments converge
    .to(circuit ? { progress: 0.65 } : {}, {
      progress: 0.65,
      duration: 1.0,
      onUpdate: function () {
        circuit?.setProgress(this.targets()[0].progress);
      },
    })
    .to(circuit ? { morph: 0.5 } : {}, {
      morph: 0.5,
      duration: 0.8,
      onUpdate: function () {
        circuit?.setMorph(this.targets()[0].morph);
      },
    }, '-=0.6')

    // Phase 3: Circuit becomes ecosystem
    .to(circuit ? { morph: 1 } : {}, {
      morph: 1,
      duration: 0.7,
      onUpdate: function () {
        circuit?.setMorph(this.targets()[0].morph);
      },
    })
    .to(circuit ? { progress: 1 } : {}, {
      progress: 1,
      duration: 0.5,
      onUpdate: function () {
        circuit?.setProgress(this.targets()[0].progress);
      },
    }, '-=0.3')

    // Phase 4: Reveal title
    .to('.intro-content', { opacity: 1, duration: 0.3 }, '-=0.2')
    .from('.intro-title .intro-word', {
      opacity: 0,
      y: 24,
      letterSpacing: '0.35em',
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.1')
    .from('.intro-version', {
      opacity: 0,
      scale: 0.85,
      duration: 0.5,
      ease: 'back.out(1.4)',
    }, '-=0.3')
    .from('.intro-tagline', {
      opacity: 0,
      y: 12,
      duration: 0.5,
      ease: 'power2.out',
    }, '-=0.2')

    // Phase 5: Ecosystem expands into hero
    .to(circuit ? { expand: 1 } : {}, {
      expand: 1,
      duration: 0.8,
      ease: 'power2.inOut',
      onUpdate: function () {
        circuit?.setExpand(this.targets()[0].expand);
      },
    }, '+=0.4')
    .to('.intro-content', { opacity: 0, y: -20, duration: 0.5 }, '-=0.5')
    .to('.hero-ecosystem-bg', { opacity: 1, duration: 0.6 }, '-=0.4')
    .to('.intro-screen', {
      opacity: 0,
      duration: 0.7,
      onComplete: () => {
        gsap.set('.intro-screen', { pointerEvents: 'none', visibility: 'hidden' });
      },
    }, '-=0.3');

  return tl;
}

export function skipIntroAnimation(onComplete, circuitRef) {
  gsap.killTweensOf('.intro-screen, .intro-particles, .intro-title, .intro-tagline, .intro-content, .intro-boot-line, .hero-ecosystem-bg');

  const circuit = circuitRef?.current;
  circuit?.setProgress(1);
  circuit?.setMorph(1);
  circuit?.setExpand(1);
  circuit?.setBoot(1);

  gsap.set('.hero-ecosystem-bg', { opacity: 1 });

  gsap.to('.intro-screen', {
    opacity: 0,
    duration: 0.25,
    onComplete: () => {
      gsap.set('.intro-screen', { pointerEvents: 'none', visibility: 'hidden' });
      onComplete?.();
    },
  });
}

export function runHeroEntrance(reducedMotion = false) {
  if (reducedMotion) {
    gsap.set([
      '.hero-badge', '.hero-title', '.hero-tagline',
      '.hero-description', '.hero-actions',
    ], { opacity: 1, y: 0 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });

  tl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.5 })
    .from('.hero-title', { opacity: 0, y: 35, duration: 0.7 }, '-=0.25')
    .from('.hero-tagline', { opacity: 0, y: 22, duration: 0.55 }, '-=0.35')
    .from('.hero-description', { opacity: 0, y: 18, duration: 0.5 }, '-=0.25')
    .from('.hero-actions', { opacity: 0, y: 18, duration: 0.5 }, '-=0.2');

  return tl;
}
