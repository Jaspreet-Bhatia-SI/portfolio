"use client";

import React, { useEffect, useRef, useState } from "react";

interface BroadsheetTransitionProps {
  activeKey: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Reusable Broadsheet 3D Page Fold + Subtle Ink Press transition wrapper.
 * - Outgoing view: perspective(1800px), transform-origin: left center, rotates to rotateY(-92deg)
 *   with a moving crease shadow gradient and slight ink-bleed fade (320ms cubic-bezier(0.22, 1, 0.36, 1)).
 * - Incoming view: settles from rotateY(18deg) scale(0.985) to rotateY(0deg) scale(1).
 * - SVG <feTurbulence> + <feDisplacementMap> ink-dissolve mask runs ONLY during active transition
 *   and is removed once settled so text remains razor-sharp.
 * - Respects prefers-reduced-motion: reduce (fast opacity crossfade).
 */
export default function BroadsheetTransition({
  activeKey,
  children,
  className = "",
}: BroadsheetTransitionProps) {
  const [displayedKey, setDisplayedKey] = useState(activeKey);
  const [displayedNode, setDisplayedNode] = useState<React.ReactNode>(children);
  const [outgoingNode, setOutgoingNode] = useState<React.ReactNode | null>(null);
  const [phase, setPhase] = useState<"idle" | "folding" | "settling">("idle");
  const [reducedMotion, setReducedMotion] = useState(false);

  const prevKeyRef = useRef(activeKey);
  const prevNodeRef = useRef<React.ReactNode>(children);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (activeKey === prevKeyRef.current) {
      setDisplayedNode(children);
      prevNodeRef.current = children;
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    setOutgoingNode(prevNodeRef.current);
    setDisplayedKey(activeKey);
    setDisplayedNode(children);
    prevKeyRef.current = activeKey;
    prevNodeRef.current = children;

    if (reducedMotion) {
      setPhase("settling");
      timerRef.current = setTimeout(() => {
        setOutgoingNode(null);
        setPhase("idle");
      }, 160);
      return;
    }

    setPhase("folding");
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("settling");
      });
    });

    timerRef.current = setTimeout(() => {
      setOutgoingNode(null);
      setPhase("idle");
    }, 340);

    return () => {
      cancelAnimationFrame(raf);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeKey, children, reducedMotion]);

  const isTransitioning = phase !== "idle";

  return (
    <div className={`relative w-full ${className}`} style={{ perspective: "1800px" }}>
      {/* SVG Burn/Ink Displacement Filter — active only during transition */}
      {isTransitioning && !reducedMotion && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="broadsheet-ink-burn">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.03"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={phase === "folding" ? 10 : 0}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Outgoing View: 3D Page Fold left + moving crease shadow */}
      {outgoingNode && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          style={{
            transformOrigin: "left center",
            willChange: isTransitioning ? "transform, opacity" : "auto",
            transition: reducedMotion
              ? "opacity 150ms ease"
              : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            transform: reducedMotion
              ? "none"
              : phase === "settling"
                ? "perspective(1800px) rotateY(-92deg)"
                : "perspective(1800px) rotateY(0deg)",
            opacity: phase === "settling" ? 0 : 1,
            filter: !reducedMotion && phase === "folding" ? "url(#broadsheet-ink-burn)" : "none",
          }}
        >
          {outgoingNode}
          {/* Moving crease shadow gradient */}
          {!reducedMotion && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(26,22,18,0.28) 0%, rgba(26,22,18,0.08) 32%, transparent 65%)",
                opacity: phase === "settling" ? 1 : 0,
                transition: "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          )}
        </div>
      )}

      {/* Incoming View: Settles from rotateY(18deg) scale(0.985) -> rotateY(0deg) scale(1) */}
      <div
        key={displayedKey}
        style={{
          transformOrigin: "left center",
          willChange: isTransitioning ? "transform, opacity" : "auto",
          transition: reducedMotion
            ? "opacity 150ms ease"
            : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          transform: reducedMotion
            ? "none"
            : phase === "folding"
              ? "perspective(1800px) rotateY(18deg) scale(0.985)"
              : "perspective(1800px) rotateY(0deg) scale(1)",
          opacity: phase === "folding" ? (reducedMotion ? 0 : 0.72) : 1,
        }}
      >
        {displayedNode}
      </div>
    </div>
  );
}
