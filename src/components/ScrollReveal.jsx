import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  children,
  className = "",
  direction = "up",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const element = ref.current;

      const directions = {
        up: { y: 70, x: 0 },
        down: { y: -70, x: 0 },
        left: { y: 0, x: -70 },
        right: { y: 0, x: 70 },
      };

      const start = directions[direction] || directions.up;

      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: start.y,
          x: start.x,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            end: "top 55%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}