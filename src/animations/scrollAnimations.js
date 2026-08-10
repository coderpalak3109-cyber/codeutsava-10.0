import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations(isLowEffects) {
  if (isLowEffects) return () => {};

  const triggers = [];

  /*
   * =====================================================
   * HELPER
   * =====================================================
   */

  const addTrigger = (trigger) => {
    if (trigger) triggers.push(trigger);
  };

  /*
   * =====================================================
   * GLOBAL GREEN-COMPUTING PROGRESS
   *
   * This creates one continuous visual progression
   * through the website instead of treating every
   * section as an isolated animation.
   * =====================================================
   */

  gsap.set(document.documentElement, {
    "--morph-progress": 0,
    "--green-energy-progress": 0,
  });

  const globalProgress = gsap.to(document.documentElement, {
    "--morph-progress": 1,
    "--green-energy-progress": 1,
    ease: "none",
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
    },
  });

  addTrigger(globalProgress.scrollTrigger);

  /*
   * =====================================================
   * ABOUT
   *
   * Circuit → Computing → Green Computing
   * =====================================================
   */

  /*
   * IMPORTANT:
   * Keep the About section itself visible.
   * The content will animate INTO view instead of
   * remaining hidden if ScrollTrigger starts late.
   */

  gsap.set(".about", {
    opacity: 1,
    visibility: "visible",
  });

  gsap.set(
    ".about-header, .about-visual-stage, .about-text p, .about-stat",
    {
      opacity: 1,
      visibility: "visible",
    }
  );

  /*
   * About visual entrance
   */

  const aboutVisual = gsap.from(".about-visual-stage", {
    opacity: 0,
    scale: 0.94,
    y: 35,
    duration: 1,
    ease: "power3.out",

    /*
     * Prevent GSAP from applying the FROM state
     * immediately before ScrollTrigger activates.
     */
    immediateRender: false,

    scrollTrigger: {
      trigger: ".about",
      start: "top 72%",
      toggleActions: "play none none reverse",
    },
  });

  addTrigger(aboutVisual.scrollTrigger);

  /*
   * About visual transformation
   *
   * Circuit → Efficiency → Green Tech
   */

  gsap.set(".about-transform--circuit", {
    opacity: 1,
    scale: 1,
  });

  gsap.set(".about-transform--compute", {
    opacity: 0.25,
    scale: 0.92,
  });

  gsap.set(".about-transform--green", {
    opacity: 0.25,
    scale: 0.92,
  });

  const aboutMorph = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-visual-stage",
      start: "top 78%",
      end: "bottom 25%",
      scrub: 1,
    },
  });

  aboutMorph
    .to(
      ".about-transform--circuit",
      {
        opacity: 0.3,
        scale: 0.92,
        ease: "none",
      },
      0
    )
    .to(
      ".about-transform--compute",
      {
        opacity: 1,
        scale: 1,
        ease: "none",
      },
      0.3
    )
    .to(
      ".about-transform--green",
      {
        opacity: 1,
        scale: 1,
        ease: "none",
      },
      0.65
    );

  addTrigger(aboutMorph.scrollTrigger);

  /*
   * About content stagger
   */

  const aboutContent = gsap.from(
    ".about-header, .about-stat, .about-text p",
    {
      opacity: 0,
      y: 35,
      duration: 0.7,
      stagger: 0.09,
      ease: "power3.out",

      /*
       * IMPORTANT:
       * Don't hide the About content before its
       * ScrollTrigger becomes active.
       */
      immediateRender: false,

      scrollTrigger: {
        trigger: ".about-grid",
        start: "top 78%",
        toggleActions: "play none none reverse",
      },
    }
  );

  addTrigger(aboutContent.scrollTrigger);

  /*
   * Refresh after the cinematic intro so that
   * ScrollTrigger calculates the About position
   * correctly.
   */

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  /*
   * =====================================================
   * ABOUT → BEYOND TRANSITION
   *
   * The previous section visually moves away while
   * the next section begins entering.
   * =====================================================
   */

  const aboutExit = gsap.to(".about", {
    y: -35,
    opacity: 0.75,
    ease: "none",
    scrollTrigger: {
      trigger: ".about",
      start: "bottom 75%",
      end: "bottom 20%",
      scrub: 1,
    },
  });

  addTrigger(aboutExit.scrollTrigger);

  /*
   * =====================================================
   * BEYOND THE SCREEN
   * =====================================================
   */

  const beyondHeader = gsap.from(".beyond-header", {
    opacity: 0,
    y: 35,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".beyond-screen",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });

  addTrigger(beyondHeader.scrollTrigger);

  /*
   * Beyond stages
   */

  gsap.set(".beyond-stage", {
    opacity: 0.35,
    y: 18,
    scale: 0.98,
  });

  const beyondStages = gsap.to(".beyond-stage", {
    opacity: 1,
    y: 0,
    scale: 1,
    stagger: 0.12,
    duration: 0.7,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".beyond-track",
      start: "top 72%",
      toggleActions: "play none none reverse",
    },
  });

  addTrigger(beyondStages.scrollTrigger);

  /*
   * =====================================================
   * SPONSORS
   *
   * Cards appear like connected nodes rather than
   * simply fading in.
   * =====================================================
   */

  const sponsorCards = gsap.utils.toArray(".sponsor-card");

  sponsorCards.forEach((card, i) => {
    const animation = gsap.fromTo(
      card,
      {
        opacity: 0,
        y: 35,
        scale: 0.94,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        delay: i * 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      }
    );

    addTrigger(animation.scrollTrigger);
  });

  /*
   * Gentle sponsor floating effect
   *
   * Only after the cards have appeared.
   */

  sponsorCards.forEach((card, i) => {
    gsap.to(card, {
      y: -5,
      duration: 2.5 + i * 0.15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.12,
    });
  });

  /*
   * =====================================================
   * SPONSORS → TIMELINE
   *
   * The transition becomes more vertical and structured.
   * =====================================================
   */

  const sponsorsExit = gsap.to(".sponsors", {
    y: -30,
    opacity: 0.8,
    ease: "none",
    scrollTrigger: {
      trigger: ".sponsors",
      start: "bottom 75%",
      end: "bottom 25%",
      scrub: 1,
    },
  });

  addTrigger(sponsorsExit.scrollTrigger);

  /*
   * =====================================================
   * TIMELINE
   * =====================================================
   */

  gsap.utils.toArray(".timeline-event").forEach((event, i) => {
    const reveal = gsap.fromTo(
      event,
      {
        opacity: 0,
        x: -25,
        scale: 0.97,
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.6,
        delay: i * 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: event,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      }
    );

    addTrigger(reveal.scrollTrigger);

    /*
     * Active timeline node
     */

    const trigger = ScrollTrigger.create({
      trigger: event,
      start: "top 72%",
      onEnter: () => {
        event.classList.add("timeline-event--scroll-active");
      },
      onLeaveBack: () => {
        event.classList.remove("timeline-event--scroll-active");
      },
    });

    triggers.push(trigger);
  });

  /*
   * Timeline branch line draws as the user scrolls.
   */

  const pathProgress = gsap.to(".timeline-branch-path", {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".timeline-wrapper",
      start: "top 65%",
      end: "bottom 38%",
      scrub: 1,
    },
  });

  addTrigger(pathProgress.scrollTrigger);

  /*
   * =====================================================
   * GUIDELINES
   * =====================================================
   */

  gsap.utils.toArray(".guideline-card").forEach((card, i) => {
    const reveal = gsap.fromTo(
      card,
      {
        opacity: 0,
        y: 30,
        scale: 0.97,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        delay: i * 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      }
    );

    addTrigger(reveal.scrollTrigger);
  });

  /*
   * =====================================================
   * FAQ
   *
   * Calmer animation to give the page visual rhythm.
   * =====================================================
   */

  gsap.utils.toArray(".faq-item").forEach((item, i) => {
    const reveal = gsap.fromTo(
      item,
      {
        opacity: 0,
        x: -18,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        delay: i * 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );

    addTrigger(reveal.scrollTrigger);
  });

  /*
   * =====================================================
   * FOOTER
   * =====================================================
   */

  const footer = gsap.from(".footer", {
    opacity: 0,
    y: 25,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".footer",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
  });

  addTrigger(footer.scrollTrigger);

  /*
   * =====================================================
   * REFRESH
   * =====================================================
   */

  ScrollTrigger.refresh();

  /*
   * =====================================================
   * CLEANUP
   * =====================================================
   */

  return () => {
    triggers.forEach((trigger) => {
      trigger?.kill();
    });

    ScrollTrigger.getAll().forEach((trigger) => {
      trigger.kill();
    });
  };
}