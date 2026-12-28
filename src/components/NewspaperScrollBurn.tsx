"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Flame } from "lucide-react";

const BURN_SCROLL_DISTANCE = 850;
const SKIP_TARGET_Y = 860;
const SEAM_SAMPLES = 44;

const EMBER_COLORS = ["#ff4500", "#ff8c00", "#ffd166", "#ff6b1a"] as const;
const ASH_COLORS = ["#171412", "#26211d", "#0e0c0a", "#332c27"] as const;

interface Point {
  x: number;
  y: number;
}

interface EmberSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  flutterPhase: number;
  flutterSpeed: number;
}

interface AshFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  vRot: number;
  curlPhase: number;
  curlSpeed: number;
  life: number;
  maxLife: number;
  color: string;
  hasEmberEdge: boolean;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFallbackSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lowCores =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;
  return reducedMotion || lowCores;
}

function getFallbackServerSnapshot(): boolean {
  return false;
}

/**
 * Computes organic multi-octave harmonic displacement along the burn seam.
 */
function seamNoise(t: number, time: number): number {
  const wave1 = Math.sin(t * 14.0 + time * 1.6) * 14;
  const wave2 = Math.sin(t * 31.0 - time * 2.3 + 1.4) * 7.5;
  const wave3 = Math.sin(t * 67.0 + time * 3.1 + 2.8) * 3.5;
  const wave4 = Math.cos(t * 113.0 - time * 1.9) * 1.8;
  return wave1 + wave2 + wave3 + wave4;
}

/**
 * Computes the jagged vertical burn front sweeping right-to-left across [0, W] x [0, H],
 * plus the CSS `clip-path: polygon(...)` string for the unburned left region.
 */
function computeBurnGeometry(
  width: number,
  height: number,
  progress: number,
  time: number
): {
  frontPoints: Point[];
  clipPath: string;
} {
  const margin = 56;
  const totalSpan = width + margin * 2;
  const baseX = width + margin - progress * totalSpan;

  if (baseX >= width + margin * 0.75) {
    return { frontPoints: [], clipPath: "none" };
  }

  if (baseX <= -margin * 0.75) {
    return { frontPoints: [], clipPath: "polygon(0px 0px, 0px 0px, 0px 0px)" };
  }

  const frontPoints: Point[] = [];
  for (let i = 0; i <= SEAM_SAMPLES; i++) {
    const t = i / SEAM_SAMPLES;
    const py = t * height;
    // Slight natural S-curve + jagged flame-edge noise like a burning sheet
    const curveBias = Math.sin(t * Math.PI) * -18 + (t - 0.5) * 28;
    const offset = seamNoise(t, time) * 1.15 + curveBias;
    const px = Math.min(width, Math.max(0, baseX + offset));
    frontPoints.push({ x: px, y: py });
  }

  const polygonPoints: Point[] = [
    { x: 0, y: 0 },
    ...frontPoints,
    { x: 0, y: height },
  ];

  const clipPath = `polygon(${polygonPoints
    .map((pt) => `${pt.x.toFixed(1)}px ${pt.y.toFixed(1)}px`)
    .join(", ")})`;

  return { frontPoints, clipPath };
}

export default function NewspaperScrollBurn() {
  const useSimpleFallback = useSyncExternalStore(
    subscribeReducedMotion,
    getFallbackSnapshot,
    getFallbackServerSnapshot
  );

  const [isHidden, setIsHidden] = useState(false);
  const [isIgniting, setIsIgniting] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const igniteRafRef = useRef<number | null>(null);

  const cancelIgnite = useCallback(() => {
    if (igniteRafRef.current !== null) {
      cancelAnimationFrame(igniteRafRef.current);
      igniteRafRef.current = null;
      setIsIgniting(false);
    }
  }, []);

  const handleSkip = useCallback(() => {
    cancelIgnite();
    window.scrollTo({ top: SKIP_TARGET_Y, behavior: "smooth" });
  }, [cancelIgnite]);

  const handleIgnite = useCallback(() => {
    if (isIgniting) return;
    setIsIgniting(true);

    const startY = window.scrollY;
    const distance = Math.max(0, SKIP_TARGET_Y - startY);
    if (distance <= 2) {
      setIsIgniting(false);
      return;
    }

    const duration = Math.max(700, (distance / SKIP_TARGET_Y) * 1500);
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-in-out cubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo(0, startY + distance * eased);

      if (t < 1) {
        igniteRafRef.current = requestAnimationFrame(step);
      } else {
        igniteRafRef.current = null;
        setIsIgniting(false);
      }
    };

    igniteRafRef.current = requestAnimationFrame(step);
  }, [isIgniting]);

  // Cancel auto-ignite if the user manually interacts with scroll
  useEffect(() => {
    const onUserInterrupt = () => {
      if (igniteRafRef.current !== null) {
        cancelIgnite();
      }
    };
    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });
    return () => {
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      cancelIgnite();
    };
  }, [cancelIgnite]);

  // Main scroll-driven diagonal burn + canvas ember/ash loop
  useEffect(() => {
    const paperEl = paperRef.current;
    const canvas = canvasRef.current;
    const overlayEl = overlayRef.current;
    if (!paperEl || !overlayEl) return;

    let progress = Math.min(1, Math.max(0, window.scrollY / BURN_SCROLL_DISTANCE));
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const sparks: EmberSpark[] = [];
    const ashFlakes: AshFlake[] = [];
    const smokePuffs: SmokePuff[] = [];
    let rafId = 0;
    let animTime = 0;

    const syncVisibility = (y: number) => {
      const hidden = y >= BURN_SCROLL_DISTANCE;
      setIsHidden((prev) => (prev === hidden ? prev : hidden));
    };

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    if (!useSimpleFallback) {
      resizeCanvas();
    }

    const onScroll = () => {
      const y = window.scrollY;
      scrollVelocity = Math.abs(y - lastScrollY);
      lastScrollY = y;
      progress = Math.min(1, Math.max(0, y / BURN_SCROLL_DISTANCE));
      syncVisibility(y);

      if (useSimpleFallback) {
        paperEl.style.clipPath = "none";
        overlayEl.style.opacity = String(Math.max(0, 1 - progress));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });

    // Initial sync via rAF to avoid synchronous setState inside useEffect
    const initRaf = requestAnimationFrame(() => {
      syncVisibility(window.scrollY);
      if (useSimpleFallback) {
        overlayEl.style.opacity = String(Math.max(0, 1 - progress));
      }
    });

    if (useSimpleFallback) {
      return () => {
        cancelAnimationFrame(initRaf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", resizeCanvas);
      };
    }

    const ctx = canvas?.getContext("2d");

    const renderFrame = () => {
      animTime += 0.016;
      const w = window.innerWidth;
      const h = window.innerHeight;

      const { frontPoints, clipPath } = computeBurnGeometry(w, h, progress, animTime);
      paperEl.style.clipPath = clipPath;

      if (ctx && canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        if (frontPoints.length > 1 && progress > 0.002 && progress < 0.998) {
          // 1. Wide warm amber-sepia scorch halo into the unburned left paper
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x - 14, frontPoints[0].y);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x - 14, frontPoints[i].y);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(130, 58, 12, 0.52)";
          ctx.lineWidth = 38;
          ctx.stroke();
          ctx.restore();

          // 2. Dark charred carbon rim along the burning right edge
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x - 4, frontPoints[0].y);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x - 4, frontPoints[i].y);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(16, 11, 8, 0.96)";
          ctx.lineWidth = 14;
          ctx.stroke();
          ctx.restore();

          // 3. Tall, dense curling fire tongues licking up & right (pqper burn.jpg style)
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < frontPoints.length; i++) {
            const pt = frontPoints[i];
            const tNorm = i / Math.max(1, frontPoints.length - 1);
            const flicker =
              Math.sin(animTime * 12 + i * 1.9) * 0.35 +
              Math.cos(animTime * 18 - i * 2.5) * 0.25 +
              0.7;
            const flameH = (52 + Math.sin(tNorm * 10 + animTime * 5) * 26) * Math.max(0.5, flicker);
            const flameW = 16 + Math.sin(i * 2.3 + animTime * 7) * 5;
            const curlX = 14 + Math.sin(animTime * 9 + i * 1.4) * 10;

            const outerGrad = ctx.createLinearGradient(pt.x - 4, pt.y + 6, pt.x + curlX, pt.y - flameH);
            outerGrad.addColorStop(0, "rgba(255, 60, 0, 0.9)");
            outerGrad.addColorStop(0.45, "rgba(255, 145, 0, 0.72)");
            outerGrad.addColorStop(1, "rgba(255, 200, 60, 0)");

            ctx.beginPath();
            ctx.moveTo(pt.x - flameW * 0.65, pt.y + 6);
            ctx.quadraticCurveTo(pt.x - flameW * 0.25, pt.y - flameH * 0.5, pt.x + curlX, pt.y - flameH);
            ctx.quadraticCurveTo(pt.x + flameW * 0.9, pt.y - flameH * 0.4, pt.x + flameW * 0.85, pt.y + 6);
            ctx.closePath();
            ctx.fillStyle = outerGrad;
            ctx.fill();

            const innerH = flameH * 0.58;
            const innerW = flameW * 0.45;
            const innerGrad = ctx.createLinearGradient(pt.x, pt.y + 2, pt.x + curlX * 0.5, pt.y - innerH);
            innerGrad.addColorStop(0, "rgba(255, 252, 215, 0.96)");
            innerGrad.addColorStop(0.55, "rgba(255, 215, 95, 0.78)");
            innerGrad.addColorStop(1, "rgba(255, 150, 20, 0)");

            ctx.beginPath();
            ctx.moveTo(pt.x - innerW * 0.55, pt.y + 2);
            ctx.quadraticCurveTo(pt.x - innerW * 0.2, pt.y - innerH * 0.5, pt.x + curlX * 0.5, pt.y - innerH);
            ctx.quadraticCurveTo(pt.x + innerW * 0.8, pt.y - innerH * 0.4, pt.x + innerW * 0.7, pt.y + 2);
            ctx.closePath();
            ctx.fillStyle = innerGrad;
            ctx.fill();
          }

          // 4. Incandescent ember outer glow + white-gold core along the seam
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x, frontPoints[0].y);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x, frontPoints[i].y);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.shadowColor = "#ff4500";
          ctx.shadowBlur = 22;
          ctx.strokeStyle = "#ff7b1a";
          ctx.lineWidth = 6;
          ctx.stroke();

          ctx.shadowColor = "#fff3b0";
          ctx.shadowBlur = 10;
          ctx.strokeStyle = "#ffe89e";
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();

          // Spawn rising smoke wisps above the flames
          if (smokePuffs.length < 32 && Math.random() < 0.45) {
            const pt = frontPoints[Math.floor(Math.random() * frontPoints.length)];
            smokePuffs.push({
              x: pt.x + (Math.random() - 0.5) * 16,
              y: pt.y - 18 - Math.random() * 18,
              vx: -0.35 + (Math.random() - 0.5) * 0.5,
              vy: -0.8 - Math.random() * 1.1,
              radius: 10 + Math.random() * 16,
              life: 0,
              maxLife: 45 + Math.random() * 35,
            });
          }

          // Spawn rising ember sparks & ash flakes along the active burn front
          const activityBoost = Math.min(4, Math.floor(scrollVelocity * 0.12));
          const sparkSpawnCount = 1 + activityBoost;

          for (let s = 0; s < sparkSpawnCount; s++) {
            if (sparks.length < 110 && Math.random() < 0.72) {
              const pt = frontPoints[Math.floor(Math.random() * frontPoints.length)];
              sparks.push({
                x: pt.x + (Math.random() - 0.5) * 8,
                y: pt.y + (Math.random() - 0.5) * 8,
                vx: (Math.random() - 0.65) * 1.3,
                vy: -0.9 - Math.random() * 2.1,
                size: 1.2 + Math.random() * 2.4,
                life: 0,
                maxLife: 32 + Math.random() * 40,
                color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
                flutterPhase: Math.random() * Math.PI * 2,
                flutterSpeed: 0.08 + Math.random() * 0.1,
              });
            }
          }

          if (ashFlakes.length < 48 && Math.random() < 0.35 + activityBoost * 0.12) {
            const pt = frontPoints[Math.floor(Math.random() * frontPoints.length)];
            ashFlakes.push({
              x: pt.x + (Math.random() - 0.5) * 10,
              y: pt.y + (Math.random() - 0.5) * 10,
              vx: -0.4 - Math.random() * 0.9,
              vy: -0.5 - Math.random() * 1.4,
              width: 3 + Math.random() * 5,
              height: 2 + Math.random() * 3.5,
              rotation: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 0.09,
              curlPhase: Math.random() * Math.PI * 2,
              curlSpeed: 0.05 + Math.random() * 0.07,
              life: 0,
              maxLife: 55 + Math.random() * 55,
              color: ASH_COLORS[Math.floor(Math.random() * ASH_COLORS.length)],
              hasEmberEdge: Math.random() < 0.28,
            });
          }
        }

        scrollVelocity *= 0.85;

        // Update & draw rising smoke wisps
        for (let i = smokePuffs.length - 1; i >= 0; i--) {
          const puff = smokePuffs[i];
          puff.life += 1;
          if (puff.life >= puff.maxLife) {
            smokePuffs.splice(i, 1);
            continue;
          }
          puff.x += puff.vx;
          puff.y += puff.vy;
          puff.radius += 0.28;
          const alpha = (1 - puff.life / puff.maxLife) * 0.16;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = "#2b211b";
          ctx.beginPath();
          ctx.arc(puff.x, puff.y, puff.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Update & draw ash flakes
        for (let i = ashFlakes.length - 1; i >= 0; i--) {
          const flake = ashFlakes[i];
          flake.life += 1;
          if (flake.life >= flake.maxLife) {
            ashFlakes.splice(i, 1);
            continue;
          }
          flake.curlPhase += flake.curlSpeed;
          flake.x += flake.vx + Math.sin(flake.curlPhase) * 0.45;
          flake.y += flake.vy;
          flake.rotation += flake.vRot;

          const alpha = Math.max(0, 1 - flake.life / flake.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.translate(flake.x, flake.y);
          ctx.rotate(flake.rotation);
          ctx.fillStyle = flake.color;
          ctx.fillRect(-flake.width / 2, -flake.height / 2, flake.width, flake.height);
          if (flake.hasEmberEdge && flake.life < flake.maxLife * 0.45) {
            ctx.fillStyle = "#ff6b1a";
            ctx.fillRect(-flake.width / 2, -flake.height / 2, 1.5, flake.height);
          }
          ctx.restore();
        }

        // Update & draw glowing ember sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const spark = sparks[i];
          spark.life += 1;
          if (spark.life >= spark.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          spark.flutterPhase += spark.flutterSpeed;
          spark.x += spark.vx + Math.sin(spark.flutterPhase) * 0.5;
          spark.y += spark.vy;
          spark.vy *= 0.99;

          const alpha = Math.max(0, 1 - spark.life / spark.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = spark.color;
          ctx.shadowColor = spark.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(spark.x, spark.y, spark.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [useSimpleFallback]);

  return (
    <div
      ref={overlayRef}
      aria-hidden={isHidden}
      className={`fixed inset-0 z-50 pointer-events-none select-none transition-opacity duration-200 ${
        isHidden ? "opacity-0 invisible" : "opacity-100 visible"
      }`}
    >
      {/* Clipped Vintage Newspaper Broadsheet Layer (The Daily Chronicle Aesthetic) */}
      <div
        ref={paperRef}
        className="absolute inset-0 pointer-events-none overflow-hidden bg-[#cfb994] text-[#14110e] font-serif"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(246,232,204,0.55), rgba(168,140,98,0.42) 72%, rgba(74,56,34,0.72) 100%), repeating-linear-gradient(0deg, rgba(20,17,14,0.03) 0px, rgba(20,17,14,0.03) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(20,17,14,0.02) 0px, rgba(20,17,14,0.02) 1px, transparent 1px, transparent 4px)",
        }}
      >
        {/* Distressed dark newsprint edge vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 85px rgba(28, 20, 12, 0.72), inset 0 0 18px rgba(15, 11, 8, 0.85)",
          }}
        />

        {/* Broadsheet Content Container */}
        <div className="relative mx-auto flex h-full max-w-[1120px] flex-col justify-between px-3 py-2.5 sm:px-6 sm:py-3.5">
          {/* Top Masthead */}
          <header className="border-b-2 border-[#14110e] pb-1.5">
            <div className="grid grid-cols-12 items-center gap-2 border-b-2 border-[#14110e] pb-1.5">
              {/* Left Stamp Box */}
              <div className="col-span-3 hidden sm:flex items-center justify-center border border-[#14110e] bg-[#cbb38a]/70 px-2 py-1 text-center text-[10px] font-bold uppercase leading-[1.15] tracking-[0.12em]">
                CODE LIVES IN THE SHADOWS
              </div>

              {/* Center Blackletter Masthead */}
              <div className="col-span-12 sm:col-span-6 text-center">
                <h1
                  className="text-3xl leading-none tracking-normal text-[#14110e] sm:text-5xl md:text-[3.3rem]"
                  style={{ fontFamily: "var(--font-blackletter), Georgia, serif" }}
                >
                  The Daily Chronicle
                </h1>
              </div>

              {/* Right Crest + Location/Date */}
              <div className="col-span-3 hidden sm:flex flex-col items-center justify-center text-center">
                <svg viewBox="0 0 60 32" className="h-5 w-10 text-[#14110e]" fill="currentColor">
                  <rect x="0" y="0" width="60" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M0 0 L60 32 M60 0 L0 32 M30 0 L30 32 M0 16 L60 16" stroke="currentColor" strokeWidth="3.5" />
                </svg>
                <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.12em]">
                  JALANDHAR, IN &middot; DEC. 28, 2026
                </span>
              </div>
            </div>

            {/* Sub-bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1c1712] sm:text-[10.5px]">
              <span>AI SYSTEMS &nbsp;/&nbsp; CLOUD &nbsp;/&nbsp; FULL-STACK &nbsp;/&nbsp; AUTOMATION &nbsp;/&nbsp; JBSI</span>
              <span>VOL. 142 &nbsp; NO. 38</span>
            </div>
          </header>

          {/* Middle Hero 3-Column Section */}
          <div className="my-1.5 grid flex-1 grid-cols-1 gap-2.5 overflow-hidden md:grid-cols-12 md:gap-3">
            {/* Left Column (3 cols): Stacked Headline + Quote + Story + Black Box */}
            <div className="flex flex-col justify-between md:col-span-3">
              <div>
                <h2
                  className="text-3xl uppercase leading-[0.88] tracking-tight text-[#14110e] sm:text-4xl lg:text-[2.75rem]"
                  style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
                >
                  JASPREET
                  <br />
                  BHATIA
                </h2>
                <p
                  className="mt-1 text-base uppercase leading-[1.05] text-[#14110e] sm:text-lg"
                  style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
                >
                  &ldquo;A BUILDER OF HIS WORD.&rdquo;
                </p>

                <h3 className="mt-1.5 text-xs font-black leading-tight text-[#14110e] sm:text-sm">
                  The Rise of Autonomous AI
                </h3>
                <p className="mt-1 text-[10.5px] leading-[1.32] text-[#1c1712] sm:text-[11px]">
                  Jalandhar&apos;s sharpest full-stack AI architect, Jaspreet Bhatia, continues to ship
                  production cloud platforms, RAG pipelines, and developer tooling built for scale.
                </p>
              </div>

              {/* Solid Black Quote Box + Monochrome Emblem */}
              <div className="mt-2 bg-[#14110e] px-2.5 py-2 text-center text-[#dfd0b4]">
                <p
                  className="text-sm uppercase leading-[1.1] tracking-wide sm:text-base"
                  style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
                >
                  CODE IS NOT GIVEN.
                  <br />
                  IT&apos;S ENGINEERED.
                </p>
                {/* Vintage Razor / Chip Emblem */}
                <svg viewBox="0 0 80 28" className="mx-auto mt-1.5 h-5 w-14 text-[#dfd0b4]" fill="currentColor">
                  <path d="M8 3 H72 V9 A3 3 0 0 0 72 19 V25 H8 V19 A3 3 0 0 0 8 9 Z M20 11 H28 V17 H20 Z M36 10 H44 V18 H36 Z M52 11 H60 V17 H52 Z" fillRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* Center Column (6 cols): Dramatic Monochrome Portrait */}
            <div className="relative min-h-[190px] overflow-hidden border-2 border-[#14110e] bg-[#1a1612] md:col-span-6">
              <Image
                src="/profile-downloads.webp"
                alt="Jaspreet Bhatia (JBSI) monochrome portrait"
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover object-top grayscale contrast-125 brightness-95 sepia-[0.28]"
                priority
              />
              {/* Atmospheric charcoal & smoke gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 52% 38%, transparent 32%, rgba(15,12,9,0.68) 100%), linear-gradient(180deg, rgba(20,16,12,0.18) 0%, transparent 30%, rgba(15,12,9,0.55) 100%)",
                }}
              />
            </div>

            {/* Right Column (3 cols): Bold Quote + 2 Mini Photo Boxes */}
            <div className="hidden md:flex flex-col justify-between md:col-span-3">
              <div>
                <blockquote
                  className="text-lg uppercase leading-[1.05] text-[#14110e] lg:text-[1.25rem]"
                  style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
                >
                  &ldquo;I&apos;M NOT A CODER OF HYPE. I&apos;M AN ARCHITECT OF SYSTEMS.&rdquo;
                </blockquote>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#29231c]">
                  &mdash; JASPREET BHATIA
                </p>
              </div>

              {/* Mini Panel 1 */}
              <div className="mt-1.5">
                <div className="relative h-20 w-full overflow-hidden border border-[#14110e] bg-[#1c1814]">
                  <Image
                    src="/profile-downloads.webp"
                    alt="Curator AI dispatch"
                    fill
                    sizes="220px"
                    className="object-cover object-top grayscale contrast-125 brightness-85 sepia-[0.3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110e]/75 via-transparent to-transparent" />
                </div>
                <p className="mt-0.5 text-[10px] font-black uppercase tracking-wide">CURATOR AI.</p>
                <p className="text-[9.5px] leading-tight text-[#29231c]">
                  Multi-platform RAG &amp; knowledge curation engineered for speed.
                </p>
              </div>

              {/* Mini Panel 2 */}
              <div className="mt-1.5">
                <div className="relative h-20 w-full overflow-hidden border border-[#14110e] bg-[#1c1814]">
                  <Image
                    src="/profile-downloads.webp"
                    alt="Foodzie dispatch"
                    fill
                    sizes="220px"
                    className="object-cover object-center grayscale contrast-125 brightness-85 sepia-[0.35] scale-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110e]/70 via-transparent to-transparent" />
                </div>
                <p className="mt-0.5 text-[10px] font-black uppercase tracking-wide">FOODZIE PLATFORM.</p>
                <p className="text-[9.5px] leading-tight text-[#29231c]">
                  Campus commerce built with Next.js &amp; real-time order pipelines.
                </p>
              </div>
            </div>
          </div>

          {/* Lower 3-Panel Row */}
          <div className="hidden sm:grid grid-cols-12 gap-2.5 border-t-2 border-[#14110e] pt-1.5">
            {/* Left Wide Panel */}
            <div className="col-span-5 border-r border-[#14110e] pr-2.5">
              <div className="relative h-20 w-full overflow-hidden border border-[#14110e] bg-[#1a1612]">
                <Image
                  src="/profile-downloads.webp"
                  alt="The JBSI Stack"
                  fill
                  sizes="360px"
                  className="object-cover object-[50%_22%] grayscale contrast-125 brightness-85 sepia-[0.28]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#14110e]/60 via-transparent to-[#14110e]/60" />
              </div>
              <p className="mt-1 text-[11px] font-black uppercase tracking-wide">THE JBSI STACK</p>
              <p className="text-[9.5px] leading-tight text-[#29231c]">
                Python &middot; Next.js &middot; FastAPI &middot; LangChain &middot; Docker &middot; AWS.
              </p>
            </div>

            {/* Center Emblem + City Quote */}
            <div className="col-span-2 flex flex-col items-center justify-center border-r border-[#14110e] px-1.5 text-center">
              <svg viewBox="0 0 60 32" className="h-6 w-12 text-[#14110e]" fill="currentColor">
                <rect x="0" y="0" width="60" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <path d="M0 0 L60 32 M60 0 L0 32 M30 0 L30 32 M0 16 L60 16" stroke="currentColor" strokeWidth="3.5" />
              </svg>
              <p className="mt-1 text-[9.5px] font-black uppercase tracking-wider">JALANDHAR</p>
              <p className="mt-0.5 text-[8px] leading-[1.15] text-[#29231c]">
                A CITY OF BUILDERS,
                <br />
                A BREED OF ENGINEERS,
                <br />
                HOME TO SBBSU &amp; JBSI.
              </p>
              <p
                className="mt-1 text-[11px] uppercase leading-[1.05] text-[#14110e]"
                style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
              >
                &ldquo;BY ORDER OF THE JBSI CHRONICLE.&rdquo;
              </p>
            </div>

            {/* Right Wide Panel */}
            <div className="col-span-5 pl-0.5">
              <div className="relative h-20 w-full overflow-hidden border border-[#14110e] bg-[#1a1612]">
                <Image
                  src="/profile-downloads.webp"
                  alt="O7 Services and SBBSU"
                  fill
                  sizes="360px"
                  className="object-cover object-top grayscale contrast-125 brightness-85 sepia-[0.35]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110e]/75 via-transparent to-transparent" />
              </div>
              <p className="mt-1 text-[11px] font-black uppercase tracking-wide">O7 SERVICES &amp; SBBSU</p>
              <p className="text-[9.5px] leading-tight text-[#29231c]">
                Not just code. A movement in AI &amp; cloud engineering.
              </p>
            </div>
          </div>

          {/* Bottom Solid Black Banner + Interactive Controls */}
          <footer className="mt-1.5 flex flex-wrap items-center justify-between gap-2 bg-[#14110e] px-3 py-1.5 text-[#cbb38a]">
            <div className="flex items-center gap-3">
              <span
                className="text-xl uppercase tracking-[0.06em] sm:text-3xl"
                style={{ fontFamily: "var(--font-condensed), Impact, sans-serif" }}
              >
                JASPREET BHATIA
              </span>
              <svg viewBox="0 0 80 28" className="hidden sm:block h-5 w-12 -rotate-12 text-[#cbb38a]" fill="currentColor">
                <path d="M8 3 H72 V9 A3 3 0 0 0 72 19 V25 H8 V19 A3 3 0 0 0 8 9 Z M20 11 H28 V17 H20 Z M36 10 H44 V18 H36 Z M52 11 H60 V17 H52 Z" fillRule="evenodd" />
              </svg>
              <span className="hidden md:inline text-[10px] font-bold uppercase tracking-[0.35em] text-[#dfd0b4]">
                BUILD &nbsp; FOREVER
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <span className="hidden lg:inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#cbb38a]/80 mr-1">
                <ArrowDown className="h-3 w-3 animate-bounce" /> Scroll
              </span>
              <button
                type="button"
                onClick={handleIgnite}
                disabled={isIgniting}
                className="inline-flex items-center gap-1.5 border border-[#cbb38a] bg-[#cbb38a] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#14110e] transition hover:bg-[#ff4500] hover:border-[#ff4500] hover:text-white disabled:opacity-60 cursor-pointer"
              >
                <Flame className="h-3 w-3" />
                <span>{isIgniting ? "Burning..." : "Ignite"}</span>
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1 border border-[#cbb38a]/70 bg-transparent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#cbb38a] transition hover:bg-[#cbb38a] hover:text-[#14110e] cursor-pointer"
              >
                <span>Skip</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Burn Seam & Particle Canvas Layer */}
      {!useSimpleFallback && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
        />
      )}
    </div>
  );
}
