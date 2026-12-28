"use client";

import React, { useEffect, useRef, useState } from "react";

interface BookSpreadReaderProps {
  totalPages: number;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  enabled: boolean;
  paused?: boolean;
  jumpTrigger?: { index: number; seq: number } | null;
  renderPage: (index: number) => React.ReactNode;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Native scroll-driven 3D Broadsheet Center-Fold reader.
 * Window scrollY directly drives a crisp 3D horizontal fold from the center crease
 * (bottom half swings toward the viewer 0deg -> 180deg onto the top half).
 */
export default function BookSpreadReader({
  totalPages,
  activeIndex,
  onActiveIndexChange,
  enabled,
  paused = false,
  jumpTrigger,
  renderPage,
}: BookSpreadReaderProps) {
  const [bookPos, setBookPos] = useState(activeIndex);
  const [reducedMotion, setReducedMotion] = useState(false);

  const currentPosRef = useRef(activeIndex);
  const targetPosRef = useRef(activeIndex);
  const lastReportedIdxRef = useRef(activeIndex);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled || !jumpTrigger) return;
    const next = clamp(jumpTrigger.index, 0, totalPages - 1);
    const vh = window.innerHeight || 1;
    window.scrollTo({
      top: next * vh,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [jumpTrigger, totalPages, enabled, reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const syncFromScroll = () => {
      if (paused) return;
      const vh = window.innerHeight || 1;
      targetPosRef.current = clamp(window.scrollY / vh, 0, totalPages - 1);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (paused) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const vh = window.innerHeight || 1;
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        const next = clamp(
          Math.round(targetPosRef.current) + 1,
          0,
          totalPages - 1
        );
        window.scrollTo({ top: next * vh, behavior: "smooth" });
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        const prev = clamp(
          Math.round(targetPosRef.current) - 1,
          0,
          totalPages - 1
        );
        window.scrollTo({ top: prev * vh, behavior: "smooth" });
      }
    };

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    let rafId = 0;
    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      if (Math.abs(diff) > 0.0006) {
        currentPosRef.current += diff * (reducedMotion ? 1 : 0.28);
        setBookPos(currentPosRef.current);
      } else if (currentPosRef.current !== targetPosRef.current) {
        currentPosRef.current = targetPosRef.current;
        setBookPos(currentPosRef.current);
      }

      const rounded = clamp(
        Math.round(currentPosRef.current),
        0,
        totalPages - 1
      );
      if (rounded !== lastReportedIdxRef.current) {
        lastReportedIdxRef.current = rounded;
        onActiveIndexChange(rounded);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, paused, totalPages, onActiveIndexChange, reducedMotion]);

  const baseIdx = clamp(Math.floor(bookPos), 0, totalPages - 1);
  const nextIdx = clamp(baseIdx + 1, 0, totalPages - 1);
  const t = bookPos - baseIdx;
  const isFolding = !reducedMotion && t >= 0.003 && baseIdx < nextIdx;
  const arch = Math.sin(t * Math.PI);

  return (
    <>
      {/* Native Scroll Track: scroll position directly controls 3D fold 1:1 */}
      {enabled && (
        <div
          aria-hidden="true"
          style={{ height: `${totalPages * 100}vh` }}
          className="w-full"
        />
      )}

      {/* Fixed 3D Broadsheet Viewport */}
      <div className="fixed inset-0 z-10 h-screen w-screen overflow-hidden">
        {!isFolding ? (
          <div className="relative z-10 h-full w-full overflow-y-auto pb-14">
            {renderPage(clamp(Math.round(bookPos), 0, totalPages - 1))}
          </div>
        ) : (
          <div
            className="relative z-10 h-full w-full"
            style={{
              perspective: "1150px",
              perspectiveOrigin: "50% 50%",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Top Half Static Base: Top 50% of Current Page */}
            <div className="newsprint-canvas pointer-events-none absolute inset-x-0 top-0 z-0 h-1/2 overflow-hidden">
              <div className="h-[200%] w-full overflow-hidden pb-14">
                {renderPage(baseIdx)}
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(0deg, rgba(20,16,12,${
                    0.46 * arch
                  }) 0%, rgba(20,16,12,${0.14 * arch}) 45%, transparent 85%)`,
                }}
              />
            </div>

            {/* Bottom Half Static Base: Bottom 50% of Next Page */}
            <div className="newsprint-canvas pointer-events-none absolute inset-x-0 top-1/2 z-0 h-1/2 overflow-hidden">
              <div className="h-[200%] w-full -translate-y-1/2 overflow-hidden pb-14">
                {renderPage(nextIdx)}
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, rgba(20,16,12,${
                    0.5 * Math.max(0, 1 - t * 1.15)
                  }) 0%, rgba(20,16,12,${
                    0.18 * Math.max(0, 1 - t)
                  }) 45%, transparent 85%)`,
                }}
              />
            </div>

            {/* Horizontal Center Fold Crease Shadow (underneath folding flap) */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-12 -translate-y-1/2"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(20,16,12,0.16) 30%, rgba(20,16,12,0.45) 50%, rgba(20,16,12,0.16) 70%, transparent 100%)",
              }}
            />

            {/* 3D Folding Broadsheet Flap Pivoting from the Horizontal Center */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-1/2"
              style={{
                transformOrigin: "center top",
                transformStyle: "preserve-3d",
                transform: `translateZ(2px) rotateX(${t * 180}deg)`,
                willChange: "transform",
              }}
            >
              {/* Front Face: Bottom 50% of Current Page */}
              <div
                className="newsprint-canvas absolute inset-0 overflow-hidden border-t border-[#1a1612]/35 border-b-2 border-b-[#1a1612]/50"
                style={{
                  backfaceVisibility: "hidden",
                  boxShadow: `0 18px 40px rgba(20, 16, 12, ${0.38 * arch})`,
                }}
              >
                <div className="h-[200%] w-full -translate-y-1/2 overflow-hidden pb-14">
                  {renderPage(baseIdx)}
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, rgba(20,16,12,${
                      0.06 + arch * 0.14
                    }) 0%, rgba(255,250,238,${
                      arch * 0.2
                    }) 55%, rgba(20,16,12,${0.12 * arch}) 100%)`,
                  }}
                />
              </div>

              {/* Back Face: Top 50% of Next Page */}
              <div
                className="newsprint-canvas absolute inset-0 overflow-hidden border-b border-[#1a1612]/35 border-t-2 border-t-[#1a1612]/50"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateX(180deg)",
                  boxShadow: `0 -18px 40px rgba(20, 16, 12, ${0.38 * arch})`,
                }}
              >
                <div className="h-[200%] w-full overflow-hidden pb-14">
                  {renderPage(nextIdx)}
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(0deg, rgba(20,16,12,${
                      0.06 + arch * 0.14
                    }) 0%, rgba(255,250,238,${
                      arch * 0.2
                    }) 55%, rgba(20,16,12,${0.12 * arch}) 100%)`,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
