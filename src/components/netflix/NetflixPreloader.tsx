"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function NetflixPreloader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.set(preloaderRef.current, { autoAlpha: 1 })
      .fromTo(
        contentRef.current,
        { scale: 0.95, opacity: 0, filter: "blur(8px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.75,
          ease: "power3.out",
        }
      )
      .to(contentRef.current, {
        scale: 1.05,
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.35,
        ease: "power2.in",
        delay: 0.45,
      })
      .to(preloaderRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[90] flex select-none items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-4">
        <div className="h-2.5 w-2.5 animate-ping rounded-full bg-red-600" />
        <h1
          className="text-center text-2xl font-black uppercase tracking-[0.3em] text-white md:text-3xl"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          JASPREET BHATIA
        </h1>
      </div>
    </div>
  );
}
