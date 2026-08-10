import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/cinematicIntro.css";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicIntro() {
  const introRef = useRef(null);

  const videoOneRef = useRef(null);
  const videoTwoRef = useRef(null);

  const contentRef = useRef(null);
  const logoRef = useRef(null);
  const taglineRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* =========================================
         INITIAL VIDEO STATES
      ========================================= */

      gsap.set(videoOneRef.current, {
        opacity: 1,
        scale: 1.06,
      });

      gsap.set(videoTwoRef.current, {
        opacity: 0,
        scale: 1.04,
      });

      /* =========================================
         TEXT INITIAL STATE
         TEXT WILL STAY VISIBLE
      ========================================= */

      gsap.set(contentRef.current, {
        opacity: 1,
      });

      gsap.set(logoRef.current, {
        opacity: 0,
        y: 20,
      });

      gsap.set(taglineRef.current, {
        opacity: 0,
        y: 15,
      });

      gsap.set(hintRef.current, {
        opacity: 0,
      });

      /* =========================================
         TEXT ENTRANCE
      ========================================= */

      gsap.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 0.7,
        ease: "power3.out",
      });

      gsap.to(taglineRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 1.05,
        ease: "power3.out",
      });

      gsap.to(hintRef.current, {
        opacity: 1,
        duration: 0.9,
        delay: 1.8,
        ease: "power2.out",
      });

      /* =========================================
         CINEMATIC SCROLL
      ========================================= */

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: introRef.current,
          start: "top top",
          end: "+=2000",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      /* =========================================
         PHASE 1
         FIRST VIDEO
      ========================================= */

      timeline.to(
        videoOneRef.current,
        {
          scale: 1.10,
          duration: 0.30,
          ease: "none",
        },
        0
      );

      /* =========================================
         PHASE 2
         SECOND FIREFLY VIDEO ENTERS
      ========================================= */

      timeline.to(
        videoTwoRef.current,
        {
          opacity: 0.45,
          scale: 1,
          duration: 0.25,
          ease: "none",
        },
        0.24
      );

      /* =========================================
         PHASE 3
         FIRST VIDEO FADES
      ========================================= */

      timeline.to(
        videoOneRef.current,
        {
          opacity: 0,
          scale: 1.14,
          duration: 0.22,
          ease: "none",
        },
        0.42
      );

      /* =========================================
         PHASE 4
         SECOND VIDEO BECOMES MAIN VIDEO
      ========================================= */

      timeline.to(
        videoTwoRef.current,
        {
          opacity: 1,
          scale: 1.04,
          duration: 0.25,
          ease: "none",
        },
        0.42
      );

      /* =========================================
         PHASE 5
         SLOW CINEMATIC MOVEMENT
      ========================================= */

      timeline.to(
        videoTwoRef.current,
        {
          scale: 1.10,
          opacity: 0.95,
          duration: 0.38,
          ease: "none",
        },
        0.64
      );

      /* =========================================
         IMPORTANT:
         DO NOT FADE THE TEXT OUT.
         
         The text remains in front of the video.
      ========================================= */

      timeline.to(
        logoRef.current,
        {
          y: -5,
          duration: 0.35,
          ease: "none",
        },
        0.60
      );

      timeline.to(
        taglineRef.current,
        {
          y: -3,
          duration: 0.35,
          ease: "none",
        },
        0.60
      );

      /* =========================================
         PHASE 6
         FINAL CINEMATIC ZOOM
      ========================================= */

      timeline.to(
        videoTwoRef.current,
        {
          scale: 1.15,
          opacity: 0.88,
          duration: 0.28,
          ease: "none",
        },
        0.82
      );

      /*
        IMPORTANT:
        There is NO opacity: 0 animation on
        logoRef or taglineRef here.
        
        They remain visible for the entire
        cinematic experience.
      */

      timeline.to(
        hintRef.current,
        {
          opacity: 0,
          duration: 0.10,
          ease: "none",
        },
        0.86
      );

    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={introRef}
      className="cinematic-intro"
    >
      {/* FIRST FIREFLY VIDEO */}

      <video
        ref={videoOneRef}
        className="cinematic-intro-video"
        src="/assets/videos/e-waste-to-energy.mp4"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
      />

      {/* SECOND FIREFLY VIDEO */}

      <video
        ref={videoTwoRef}
        className="cinematic-intro-video cinematic-video-two"
        src="/assets/videos/circuit-transformation.mp4"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
      />

      {/* GLOW */}

      <div className="cinematic-vignette" />

      {/* TEXT */}

      <div
        ref={contentRef}
        className="cinematic-content"
      >
        <div
          ref={logoRef}
          className="codeutsava-mark"
        >
          CODEUTSAVA <span>10.0</span>
        </div>

        <div
          ref={taglineRef}
          className="codeutsava-tagline"
        >
          COMPUTING THE FUTURE,
          <br />
          <strong>SUSTAINABLY.</strong>
        </div>
      </div>

      {/* ENTER INDICATOR */}

      <div
        ref={hintRef}
        className="intro-enter"
      >
        <span>ENTER THE EXPERIENCE</span>
        <div className="intro-enter-line" />
      </div>
    </section>
  );
}