import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/siteAtmosphere.css";

gsap.registerPlugin(ScrollTrigger);

export default function SiteAtmosphere() {
  const videoRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* -----------------------------------------
         INITIAL STATE
      ----------------------------------------- */

      gsap.set(videoRef.current, {
        opacity: 0.34,
        scale: 1.02,
      });

      gsap.set(glowRef.current, {
        opacity: 0.65,
      });


      /* -----------------------------------------
         CONTINUOUS SLOW MOVEMENT
      ----------------------------------------- */

      gsap.to(videoRef.current, {
        scale: 1.08,
        duration: 20,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });


      /* -----------------------------------------
         SCROLL ATMOSPHERE
      ----------------------------------------- */

      gsap.to(videoRef.current, {
        opacity: 0.42,
        ease: "none",

        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });


      /* -----------------------------------------
         GREEN GLOW INTENSITY
      ----------------------------------------- */

      gsap.to(glowRef.current, {
        opacity: 0.9,

        scrollTrigger: {
          trigger: ".about",
          start: "top 85%",
          end: "bottom 20%",
          scrub: 1,
        },
      });

    });

    return () => ctx.revert();
  }, []);


  return (
    <div
      className="site-atmosphere"
      aria-hidden="true"
    >

      <video
        ref={videoRef}
        className="site-atmosphere-video"
        src="/assets/videos/green-computing-ecosystem.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div
        ref={glowRef}
        className="site-atmosphere-green-glow"
      />

      <div className="site-atmosphere-vignette" />

    </div>
  );
}