"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";

export interface SilkHeroWrapperProps {
  children: React.ReactNode;
  className?: string;
}

interface SpringAxis {
  val: number;
  vel: number;
  target: number;
}

const STIFFNESS = 0.085;
const DAMPING = 0.82;
const SETTLE_THRESHOLD = 0.004;

function subscribeCapability(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const coarseQuery = window.matchMedia("(pointer: coarse)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  coarseQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);
  return () => {
    coarseQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getCanAnimateSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const lowCores =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !(lowCores || coarsePointer || reducedMotion);
}

function getServerSnapshot(): boolean {
  return false;
}

function stepSpring(axis: SpringAxis): boolean {
  const force = (axis.target - axis.val) * STIFFNESS;
  axis.vel = (axis.vel + force) * DAMPING;
  axis.val += axis.vel;

  const isSettled =
    Math.abs(axis.target - axis.val) < SETTLE_THRESHOLD &&
    Math.abs(axis.vel) < SETTLE_THRESHOLD;
  if (isSettled) {
    axis.val = axis.target;
    axis.vel = 0;
  }
  return !isSettled;
}

export default function SilkHeroWrapper({
  children,
  className = "",
}: SilkHeroWrapperProps) {
  const canAnimate = useSyncExternalStore(
    subscribeCapability,
    getCanAnimateSnapshot,
    getServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const silkRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rectDirtyRef = useRef<boolean>(true);

  const springsRef = useRef<{
    rotateX: SpringAxis;
    rotateY: SpringAxis;
    skewX: SpringAxis;
    translateY: SpringAxis;
    sheenX: SpringAxis;
    sheenY: SpringAxis;
    sheenOpacity: SpringAxis;
  }>({
    rotateX: { val: 0, vel: 0, target: 0 },
    rotateY: { val: 0, vel: 0, target: 0 },
    skewX: { val: 0, vel: 0, target: 0 },
    translateY: { val: 0, vel: 0, target: 0 },
    sheenX: { val: 50, vel: 0, target: 50 },
    sheenY: { val: 30, vel: 0, target: 30 },
    sheenOpacity: { val: 0, vel: 0, target: 0 },
  });

  useEffect(() => {
    if (!canAnimate) return;

    rectDirtyRef.current = true;

    const updateRect = () => {
      if (containerRef.current) {
        rectRef.current = containerRef.current.getBoundingClientRect();
      }
      rectDirtyRef.current = false;
    };

    const tick = () => {
      const s = springsRef.current;
      const moving =
        stepSpring(s.rotateX) ||
        stepSpring(s.rotateY) ||
        stepSpring(s.skewX) ||
        stepSpring(s.translateY) ||
        stepSpring(s.sheenX) ||
        stepSpring(s.sheenY) ||
        stepSpring(s.sheenOpacity);

      if (silkRef.current) {
        silkRef.current.style.transform = `perspective(1200px) rotateX(${s.rotateX.val.toFixed(3)}deg) rotateY(${s.rotateY.val.toFixed(3)}deg) skewX(${s.skewX.val.toFixed(3)}deg) translateY(${s.translateY.val.toFixed(2)}px)`;
      }

      if (sheenRef.current) {
        const sx = s.sheenX.val.toFixed(2);
        const sy = s.sheenY.val.toFixed(2);
        sheenRef.current.style.background = `radial-gradient(640px circle at ${sx}% ${sy}%, rgba(245, 158, 11, 0.09), rgba(251, 146, 60, 0.04) 36%, transparent 70%)`;
        sheenRef.current.style.opacity = s.sheenOpacity.val.toFixed(3);
      }

      if (moving) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (rectDirtyRef.current || !rectRef.current) {
        updateRect();
      }
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const nx = (e.clientX / vw - 0.5) * 2;
      const ny = (e.clientY / vh - 0.5) * 2;

      const s = springsRef.current;
      s.rotateX.target = -ny * 3.0;
      s.rotateY.target = nx * 3.8;
      s.skewX.target = -nx * 1.1;
      s.translateY.target = ny * 4.5;

      const rect = rectRef.current;
      if (rect && rect.width > 0 && rect.height > 0) {
        const relX = ((e.clientX - rect.left) / rect.width) * 100;
        const relY = ((e.clientY - rect.top) / rect.height) * 100;
        s.sheenX.target = Math.max(-10, Math.min(110, relX));
        s.sheenY.target = Math.max(-10, Math.min(110, relY));
      }
      s.sheenOpacity.target = 1;

      startLoop();
    };

    const handleMouseLeave = () => {
      const s = springsRef.current;
      s.rotateX.target = 0;
      s.rotateY.target = 0;
      s.skewX.target = 0;
      s.translateY.target = 0;
      s.sheenOpacity.target = 0;
      startLoop();
    };

    const markDirty = () => {
      rectDirtyRef.current = true;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("blur", handleMouseLeave, { passive: true });
    window.addEventListener("resize", markDirty, { passive: true });
    window.addEventListener("scroll", markDirty, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      resizeObserver = new ResizeObserver(markDirty);
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
      window.removeEventListener("resize", markDirty);
      window.removeEventListener("scroll", markDirty);
      if (resizeObserver) resizeObserver.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [canAnimate]);

  if (!canAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative ${className}`.trim()}>
      <div
        ref={silkRef}
        className="relative will-change-transform"
        style={{
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0"
        />
        {children}
      </div>
    </div>
  );
}
