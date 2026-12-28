"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function NetflixCustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spotlight = spotlightRef.current;

    if (!dot || !ring) return;

    gsap.set([dot, ring], {
      scale: 0.5,
      opacity: 0,
      transformOrigin: "50% 50%",
    });

    const xToDot = gsap.quickTo(dot, "x", {
      duration: 0.05,
      ease: "power2.out",
    });
    const yToDot = gsap.quickTo(dot, "y", {
      duration: 0.05,
      ease: "power2.out",
    });

    const xToRing = gsap.quickTo(ring, "x", {
      duration: 0.15,
      ease: "power3.out",
    });
    const yToRing = gsap.quickTo(ring, "y", {
      duration: 0.15,
      ease: "power3.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      xToDot(x - 6);
      yToDot(y - 6);
      xToRing(x - 24);
      yToRing(y - 24);

      if (spotlight) {
        spotlight.style.transform = `translate3d(${x - 350}px, ${y - 350}px, 0)`;
      }
    };

    const handleMouseEnter = () => {
      gsap.to([dot, ring], {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
      if (spotlight) gsap.to(spotlight, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], {
        opacity: 0,
        scale: 0.5,
        duration: 0.3,
        ease: "power2.inOut",
      });
      if (spotlight) gsap.to(spotlight, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-[700px] w-[700px] rounded-full opacity-0 blur-[100px] transition-opacity duration-300 md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(229,9,20,0.2) 0%, rgba(229,9,20,0.06) 45%, transparent 75%)",
        }}
      />

      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-3 w-3 rounded-full bg-red-600 shadow-[0_0_15px_#E50914] md:block"
      />

      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-12 w-12 items-center justify-center rounded-full border border-red-600/60 backdrop-blur-[1px] md:flex"
      />
    </>
  );
}
