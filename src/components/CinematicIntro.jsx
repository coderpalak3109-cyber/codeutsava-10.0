import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/cinematicIntro.css";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicIntro() {
  const introRef = useRef(null);

  const videoOneRef = useRef(null);
  const videoTwoRef = useRef(null);

  const logoRef = useRef(null);
  const taglineRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ==========================================
      // INITIAL VIDEO STATES
      // ==========================================

      gsap.set(videoOneRef.current, {
        opacity: 1,
        scale: 1,
      });

      gsap.set(videoTwoRef.current, {
        opacity: 0,
        scale: 1.03,
      });

      // ==========================================
      // TEXT ENTERS ONCE
      // THEN STAYS VISIBLE
      // ==========================================

      gsap.fromTo(
        logoRef.current,
        {
          opacity: 0,
          y: 25,
          letterSpacing: "0.30em",
        },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.18em",
          duration: 1.5,
          delay: 0.7,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        taglineRef.current,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 1.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        hintRef.current,
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 1.8,
          ease: "power2.out",
        }
      );

      // ==========================================
      // CINEMATIC SCROLL
      // ==========================================

      const sequence = gsap.timeline({
        scrollTrigger: {
          trigger: introRef.current,

          start: "top top",

          // Long cinematic experience
          end: "+=2200",

          scrub: 1.2,

          pin: true,

          anticipatePin: 1,

          invalidateOnRefresh: true,
        },
      });

      // ==========================================
      // PHASE 1
      // FIRST FIREFLY VIDEO
      // ==========================================

      sequence.to(
        videoOneRef.current,
        {
          scale: 1.08,
          duration: 0.30,
          ease: "none",
        },
        0
      );

      // ==========================================
      // PHASE 2
      // SECOND FIREFLY VIDEO ENTERS
      // ==========================================

      sequence.to(
        videoTwoRef.current,
        {
          opacity: 0.45,
          scale: 1,
          duration: 0.25,
          ease: "none",
        },
        0.25
      );

      // ==========================================
      // PHASE 3
      // FIRST VIDEO LEAVES
      // ==========================================

      sequence.to(
        videoOneRef.current,
        {
          opacity: 0,
          scale: 1.12,
          duration: 0.22,
          ease: "none",
        },
        0.42
      );

      // ==========================================
      // PHASE 4
      // SECOND VIDEO BECOMES DOMINANT
      // ==========================================

      sequence.to(
        videoTwoRef.current,
        {
          opacity: 1,
          scale: 1.04,
          duration: 0.25,
          ease: "none",
        },
        0.42
      );

      // ==========================================
      // PHASE 5
      // SECOND VIDEO SLOW CINEMATIC ZOOM
      // ==========================================

      sequence.to(
        videoTwoRef.current,
        {
          scale: 1.10,
          opacity: 0.92,
          duration: 0.40,
          ease: "none",
        },
        0.65
      );

      // ==========================================
      // IMPORTANT
      //
      // NO TEXT FADE OUT HERE.
      //
      // The CodeUtsava heading and tagline remain
      // visible throughout the entire cinematic
      // video sequence.
      // ==========================================

      // Give the text only a very subtle movement
      // so it feels cinematic without disappearing.

      sequence.to(
        logoRef.current,
        {
          y: -5,
          duration: 0.5,
          ease: "none",
        },
        0.55
      );

      sequence.to(
        taglineRef.current,
        {
          y: -3,
          duration: 0.5,
          ease: "none",
        },
        0.55
      );

      // ==========================================
      // PHASE 6
      // FINAL CINEMATIC MOMENT
      //
      // VIDEO STILL VISIBLE
      // TEXT STILL VISIBLE
      // ==========================================

      sequence.to(
        videoTwoRef.current,
        {
          scale: 1.14,
          opacity: 0.88,
          duration: 0.30,
          ease: "none",
        },
        0.78
      );

      // ==========================================
      // KEEP EVERYTHING STABLE UNTIL THE END
      // ==========================================

      sequence.to(
        videoTwoRef.current,
        {
          scale: 1.16,
          opacity: 0.82,
          duration: 0.18,
          ease: "none",
        },
        0.90
      );

      // ==========================================
      // NO TEXT FADE.
      //
      // When the pinned cinematic section ends,
      // the entire intro naturally leaves the screen.
      // ==========================================
    }, introRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={introRef}
      className="cinematic-intro"
    >
      {/* ==========================================
          FIRST FIREFLY VIDEO
      ========================================== */}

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

      {/* ==========================================
          SECOND FIREFLY VIDEO
      ========================================== */}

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

      {/* ==========================================
          CINEMATIC VIGNETTE
      ========================================== */}

      <div className="cinematic-vignette" />

      {/* ==========================================
          CODEUTSAVA FOREGROUND
      ========================================== */}

      <div className="cinematic-content">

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

      {/* ==========================================
          ENTER INDICATOR
      ========================================== */}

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