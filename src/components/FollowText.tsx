"use client";

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from "react";

export interface FollowTextProps {
  text: string;
  className?: string;
  letterClassName?: string;
}

interface LetterState {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  tz: number;
}

const LERP_FACTOR = 0.14;
const SETTLE_EPSILON = 0.02;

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

export default function FollowText({
  text,
  className = "",
  letterClassName = "",
}: FollowTextProps) {
  const canAnimate = useSyncExternalStore(
    subscribeCapability,
    getCanAnimateSnapshot,
    getServerSnapshot
  );

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statesRef = useRef<LetterState[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const rafRef = useRef<number | null>(null);
  const rectsDirtyRef = useRef<boolean>(true);

  const tokens = useMemo(() => text.split(/(\s+)/), [text]);

  useEffect(() => {
    if (!canAnimate) return;

    rectsDirtyRef.current = true;

    const measureLetters = () => {
      const els = letterRefs.current;
      const states = statesRef.current;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (!states[i]) {
          states[i] = { cx: 0, cy: 0, rx: 0, ry: 0, tz: 0 };
        }
        states[i].cx = rect.left + rect.width * 0.5;
        states[i].cy = rect.top + rect.height * 0.5;
      }
      rectsDirtyRef.current = false;
    };

    const tick = () => {
      if (rectsDirtyRef.current) {
        measureLetters();
      }

      const els = letterRefs.current;
      const states = statesRef.current;
      const { x: mx, y: my, active } = mouseRef.current;
      let needsAnotherFrame = false;

      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const st = states[i];
        if (!el || !st) continue;

        let targetRx = 0;
        let targetRy = 0;
        let targetTz = 0;

        if (active) {
          const dx = mx - st.cx;
          const dy = my - st.cy;
          const dist = Math.hypot(dx, dy);
          const nx = Math.max(-1, Math.min(1, dx / 220));
          const ny = Math.max(-1, Math.min(1, dy / 220));
          const proximity = Math.max(0, 1 - dist / 340);

          targetRy = nx * 24;
          targetRx = -ny * 20;
          targetTz = proximity * 14;
        }

        st.rx += (targetRx - st.rx) * LERP_FACTOR;
        st.ry += (targetRy - st.ry) * LERP_FACTOR;
        st.tz += (targetTz - st.tz) * LERP_FACTOR;

        if (
          Math.abs(targetRx - st.rx) > SETTLE_EPSILON ||
          Math.abs(targetRy - st.ry) > SETTLE_EPSILON ||
          Math.abs(targetTz - st.tz) > SETTLE_EPSILON
        ) {
          needsAnotherFrame = true;
        } else {
          st.rx = targetRx;
          st.ry = targetRy;
          st.tz = targetTz;
        }

        el.style.transform = `perspective(600px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) translateZ(${st.tz.toFixed(2)}px)`;
      }

      if (needsAnotherFrame || active) {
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
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
      startLoop();
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      startLoop();
    };

    const markDirty = () => {
      rectsDirtyRef.current = true;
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
  }, [canAnimate, text]);

  if (!canAnimate) {
    return <span className={className}>{text}</span>;
  }

  let charCounter = 0;

  return (
    <span
      ref={containerRef}
      aria-label={text}
      className={`inline ${className}`.trim()}
    >
      {tokens.map((token, tokenIdx) => {
        if (/^\s+$/.test(token)) {
          return (
            <span key={`ws-${tokenIdx}`} aria-hidden="true">
              {token}
            </span>
          );
        }

        const chars = Array.from(token);
        return (
          <span
            key={`word-${tokenIdx}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const idx = charCounter++;
              return (
                <span
                  key={`char-${tokenIdx}-${charIdx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className={`inline-block will-change-transform ${letterClassName}`.trim()}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
