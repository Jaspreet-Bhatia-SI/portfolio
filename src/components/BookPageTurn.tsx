"use client";

import React, { useEffect, useState } from "react";

interface BookPageTurnProps {
  editionLabel: string;
  onComplete?: () => void;
}

/**
 * Tactile 3D book/broadsheet page-turn overlay that flips a parchment sheet
 * from the center spine (50% horizontal) to reveal the incoming edition.
 * Non-blocking (pointer-events-none) and respects prefers-reduced-motion.
 */
export default function BookPageTurn({
  editionLabel,
  onComplete,
}: BookPageTurnProps) {
  const [phase, setPhase] = useState<"start" | "turning" | "done">("start");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      const t = setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, 180);
      return () => clearTimeout(t);
    }

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("turning");
      });
    });

    const timer = setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 680);

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(timer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#eadbc0]/40 transition-opacity duration-150"
        style={{ opacity: phase === "start" ? 1 : 0 }}
      />
    );
  }

  const isTurning = phase === "turning";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ perspective: "2400px", transformStyle: "preserve-3d" }}
    >
      {/* Center Spine Crease Shadow */}
      <div
        className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(23,19,16,0.22) 48%, rgba(23,19,16,0.34) 50%, rgba(23,19,16,0.2) 52%, transparent 100%)",
          opacity: isTurning ? 0.35 : 0.9,
        }}
      />

      {/* Cast Shadow on Left Page as the Turning Sheet Lands */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 transition-opacity duration-600"
        style={{
          background:
            "linear-gradient(270deg, rgba(23,19,16,0.26) 0%, rgba(23,19,16,0.08) 40%, transparent 100%)",
          opacity: isTurning ? 0 : 0.6,
        }}
      />

      {/* Turning Right-Half Page Pivoting from the Middle Spine (left center) */}
      <div
        className="absolute inset-y-0 left-1/2 w-1/2"
        style={{
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
          transform: isTurning ? "rotateY(-180deg)" : "rotateY(0deg)",
          transition:
            "transform 650ms cubic-bezier(0.32, 0.08, 0.24, 1)",
          willChange: "transform",
        }}
      >
        {/* Front Face of the Turning Page */}
        <div
          className="absolute inset-0 flex flex-col justify-between border-l border-[#1a1612]/25 p-6 sm:p-12"
          style={{
            backfaceVisibility: "hidden",
            background:
              "linear-gradient(90deg, #d8c5a0 0%, #eadbc0 12%, #e6d4b3 82%, #cfb990 100%)",
            boxShadow: isTurning
              ? "-18px 0 36px rgba(23,19,16,0.28)"
              : "-4px 0 12px rgba(23,19,16,0.12)",
          }}
        >
          {/* Spine Gutter Shading */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16"
            style={{
              background:
                "linear-gradient(90deg, rgba(23,19,16,0.2) 0%, rgba(23,19,16,0.05) 45%, transparent 100%)",
            }}
          />

          <div className="relative border-b border-[#1a1612]/40 pb-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#1a1612]/70">
            The Daily Prophet &bull; Broadsheet Spread
          </div>

          <div className="relative my-auto space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#1a1612]/60">
              Turning Page
            </p>
            <h3
              className="text-2xl italic text-[#1a1612] sm:text-4xl"
              style={{
                fontFamily: "var(--font-editorial-display), Georgia, serif",
              }}
            >
              {editionLabel}
            </h3>
            <div className="space-y-2 pt-3 opacity-35">
              <div className="h-[1px] w-4/5 bg-[#1a1612]" />
              <div className="h-[1px] w-3/4 bg-[#1a1612]" />
              <div className="h-[1px] w-5/6 bg-[#1a1612]" />
            </div>
          </div>

          <div className="relative border-t border-[#1a1612]/35 pt-2 text-[10px] uppercase tracking-[0.2em] text-[#1a1612]/60">
            Page Turn &rarr;
          </div>
        </div>

        {/* Back Face of the Turning Page (Revealed past -90deg) */}
        <div
          className="absolute inset-0 flex flex-col justify-between border-r border-[#1a1612]/25 p-6 sm:p-12"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background:
              "linear-gradient(270deg, #d8c5a0 0%, #eadbc0 14%, #e2cfa9 85%, #cbb489 100%)",
            boxShadow: "14px 0 30px rgba(23,19,16,0.22)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16"
            style={{
              background:
                "linear-gradient(270deg, rgba(23,19,16,0.18) 0%, rgba(23,19,16,0.04) 45%, transparent 100%)",
            }}
          />

          <div className="relative border-b border-[#1a1612]/40 pb-2 text-right text-[10px] font-bold uppercase tracking-[0.26em] text-[#1a1612]/70">
            {editionLabel}
          </div>

          <div className="relative my-auto space-y-2 opacity-30">
            <div className="h-[1px] w-full bg-[#1a1612]" />
            <div className="h-[1px] w-5/6 bg-[#1a1612]" />
            <div className="h-[1px] w-4/5 bg-[#1a1612]" />
            <div className="h-[1px] w-3/4 bg-[#1a1612]" />
          </div>

          <div className="relative border-t border-[#1a1612]/35 pt-2 text-right text-[10px] uppercase tracking-[0.2em] text-[#1a1612]/60">
            JBSI Archive
          </div>
        </div>
      </div>
    </div>
  );
}
