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
 * Computes the jagged diagonal burn front points for `x + y = d` within `[0, W] x [0, H]`,
 * plus the CSS `clip-path: polygon(...)` string for the unburned bottom-right region.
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
  const margin = 48;
  const totalSpan = width + height + margin * 2;
  const d = -margin + progress * totalSpan;

  if (d <= 0) {
    return { frontPoints: [], clipPath: "none" };
  }

  if (d >= width + height + margin) {
    return { frontPoints: [], clipPath: "polygon(0px 0px, 0px 0px, 0px 0px)" };
  }

  const startX = d <= height ? 0 : d - height;
  const startY = d <= height ? d : height;
  const endX = d <= width ? d : width;
  const endY = d <= width ? 0 : d - width;

  const frontPoints: Point[] = [];
  const invSqrt2 = Math.SQRT1_2;

  for (let i = 0; i <= SEAM_SAMPLES; i++) {
    const t = i / SEAM_SAMPLES;
    const baseX = startX + (endX - startX) * t;
    const baseY = startY + (endY - startY) * t;

    // Taper noise at endpoints so boundary vertices stay anchored cleanly on viewport edges
    const edgeTaper = Math.sin(t * Math.PI);
    const offset = seamNoise(t, time) * edgeTaper;

    const px = Math.min(width, Math.max(0, baseX + offset * invSqrt2));
    const py = Math.min(height, Math.max(0, baseY + offset * invSqrt2));
    frontPoints.push({ x: px, y: py });
  }

  const polygonPoints: Point[] = [...frontPoints];

  // Close the unburned bottom-right region clockwise
  if (d <= width) {
    polygonPoints.push({ x: width, y: 0 });
  }
  polygonPoints.push({ x: width, y: height });
  if (d <= height) {
    polygonPoints.push({ x: 0, y: height });
  }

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
          // 1. Warm sepia scorch halo into the unburned newsprint
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x + 12, frontPoints[0].y + 12);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x + 12, frontPoints[i].y + 12);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(92, 52, 24, 0.34)";
          ctx.lineWidth = 28;
          ctx.stroke();
          ctx.restore();

          // 2. Dark charred carbon rim
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x + 4, frontPoints[0].y + 4);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x + 4, frontPoints[i].y + 4);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = "rgba(22, 16, 12, 0.92)";
          ctx.lineWidth = 11;
          ctx.stroke();
          ctx.restore();

          // 3. Incandescent ember outer glow
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(frontPoints[0].x, frontPoints[0].y);
          for (let i = 1; i < frontPoints.length; i++) {
            ctx.lineTo(frontPoints[i].x, frontPoints[i].y);
          }
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.shadowColor = "#ff4500";
          ctx.shadowBlur = 18;
          ctx.strokeStyle = "#ff6b1a";
          ctx.lineWidth = 4.5;
          ctx.stroke();

          // 4. White-gold hot core along the burn edge
          ctx.shadowColor = "#ffd166";
          ctx.shadowBlur = 8;
          ctx.strokeStyle = "#ffd166";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();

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
      {/* Clipped Vintage Newspaper Broadsheet Layer */}
      <div
        ref={paperRef}
        className="absolute inset-0 pointer-events-none overflow-hidden bg-[#f2e6cf] text-[#1c1917] font-serif"
        style={{
          backgroundImage:
            "radial-gradient(circle at 22% 18%, rgba(255,250,235,0.45), transparent 55%), radial-gradient(circle at 80% 85%, rgba(168,136,92,0.22), transparent 60%), repeating-linear-gradient(0deg, rgba(28,25,23,0.018) 0px, rgba(28,25,23,0.018) 1px, transparent 1px, transparent 3px)",
        }}
      >
        {/* Subtle aged paper vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 90px rgba(92, 68, 38, 0.28)",
          }}
        />

        {/* Broadsheet Content Container */}
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-4 py-4 sm:px-8 sm:py-6">
          {/* Top Masthead */}
          <header className="border-b-4 border-double border-[#1c1917] pb-2 sm:pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c1917]/70 pb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#292524] sm:text-xs">
              <span>EST. 2026</span>
              <span>VOL. IV — AI &amp; CLOUD EDITION</span>
              <span>PRICE: OPEN SOURCE</span>
            </div>

            <div className="py-2 text-center sm:py-3">
              <h1 className="text-3xl font-black uppercase tracking-[0.08em] text-[#1c1917] sm:text-5xl md:text-6xl">
                THE JBSI CHRONICLE
              </h1>
              <p className="mt-1 text-[10px] italic tracking-widest text-[#44403c] sm:text-xs">
                &ldquo;ALL THE INTELLIGENT SYSTEMS FIT TO DEPLOY&rdquo; &middot; JALANDHAR &middot; CLOUD &amp; BEYOND
              </p>
            </div>
          </header>

          {/* Main Newspaper Grid */}
          <div className="my-3 grid flex-1 grid-cols-1 gap-4 overflow-hidden md:grid-cols-12 md:gap-6">
            {/* Lead Story (Left 7 cols on desktop) */}
            <article className="flex flex-col justify-between border-b border-[#1c1917]/40 pb-3 md:col-span-7 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <div>
                <div className="mb-1.5 inline-block border border-[#1c1917] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em]">
                  SPECIAL DISPATCH &middot; LEAD STORY
                </div>
                <h2 className="text-xl font-black leading-[1.08] tracking-tight text-[#1c1917] sm:text-3xl lg:text-[2.15rem]">
                  JASPREET BHATIA ARCHITECTS AUTONOMOUS AI &amp; CLOUD ECOSYSTEM
                </h2>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#44403c]">
                  By Staff Technology Correspondent &middot; Special Report
                </p>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
                {/* Vintage Halftone Portrait */}
                <figure className="sm:col-span-5">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden border-2 border-[#1c1917] bg-[#d6c7ad] p-1">
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src="/profile.jpg"
                        alt="Jaspreet Bhatia (JBSI) vintage portrait"
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover grayscale contrast-125 sepia-[.25]"
                        priority
                      />
                    </div>
                  </div>
                  <figcaption className="mt-1.5 border-b border-[#1c1917]/30 pb-1 text-[10px] italic leading-tight text-[#44403c]">
                    Fig 1. Jaspreet Bhatia (JBSI), Full-Stack AI &amp; Cloud Engineer, pictured at his terminal.
                  </figcaption>
                </figure>

                {/* Lead Copy */}
                <div className="space-y-2.5 text-xs leading-relaxed text-[#292524] sm:col-span-7 sm:text-[13px]">
                  <p className="first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-black first-letter:leading-none first-letter:text-[#1c1917]">
                    In a decisive leap beyond conventional web engineering, developer Jaspreet Bhatia has
                    unveiled a cohesive suite of autonomous AI agents, retrieval-augmented pipelines, and
                    cloud-native platforms built for real-world scale.
                  </p>
                  <p className="hidden sm:block">
                    Combining deterministic backend orchestration with modern generative reasoning, his
                    work bridges developer tooling, campus commerce, and multi-platform knowledge curation
                    under the JBSI banner.
                  </p>
                  <div className="border-t border-b border-[#1c1917]/40 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">
                    Scroll down to ignite &amp; reveal the modern interactive portfolio &rarr;
                  </div>
                </div>
              </div>
            </article>

            {/* Right 5 cols: 3-Column / Stacked Editorial Dispatches */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-5 md:grid-cols-1 md:gap-3">
              {/* Article 1: Curator AI & Foodzie */}
              <article className="border-b border-[#1c1917]/35 pb-2.5">
                <h3 className="text-sm font-black uppercase tracking-wide text-[#1c1917] sm:text-base">
                  Curator AI &amp; Foodzie Launch
                </h3>
                <p className="mt-1 text-xs leading-snug text-[#292524]">
                  <strong>Curator AI</strong> synthesizes multi-platform learning paths with vector
                  retrieval, while <strong>Foodzie</strong> modernizes campus food ordering with
                  real-time vendor discovery and streamlined checkout.
                </p>
              </article>

              {/* Article 2: O7 Services & SBBSU */}
              <article className="border-b border-[#1c1917]/35 pb-2.5">
                <h3 className="text-sm font-black uppercase tracking-wide text-[#1c1917] sm:text-base">
                  O7 Services &amp; SBBSU Dispatch
                </h3>
                <p className="mt-1 text-xs leading-snug text-[#292524]">
                  Pursuing <strong>B.Tech CSE (AI/ML)</strong> at <strong>SBBSU</strong>, Bhatia
                  completed intensive <strong>AI/ML &amp; Cloud Computing</strong> training with{" "}
                  <strong>O7 Services</strong>, delivering production-grade cloud deployments.
                </p>
              </article>

              {/* Article 3: Classifieds & Tech Stack */}
              <article className="border border-[#1c1917] bg-[#e9dac0]/65 p-2.5">
                <div className="mb-1 border-b border-[#1c1917] pb-0.5 text-[10px] font-black uppercase tracking-[0.2em]">
                  CLASSIFIEDS &amp; TECH STACK
                </div>
                <p className="text-[11px] font-semibold leading-relaxed text-[#1c1917]">
                  AVAILABLE FOR DEPLOYMENT: Python &middot; Next.js &middot; FastAPI &middot;
                  LangChain &middot; ChromaDB &middot; Docker &middot; AWS.
                </p>
                <p className="mt-1 text-[10px] italic text-[#44403c]">
                  Inquire within for full-stack AI systems &amp; cloud architecture.
                </p>
              </article>
            </div>
          </div>

          {/* Bottom Rule + Scroll Prompt + Interactive Controls */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1c1917] pt-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#292524]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              <span>Scroll to burn page</span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={handleIgnite}
                disabled={isIgniting}
                className="inline-flex items-center gap-1.5 border border-[#1c1917] bg-[#1c1917] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f2e6cf] transition hover:bg-[#ff4500] hover:border-[#ff4500] hover:text-white disabled:opacity-60 cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>{isIgniting ? "Burning..." : "Ignite"}</span>
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1 border border-[#1c1917] bg-[#f2e6cf] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1c1917] transition hover:bg-[#1c1917] hover:text-[#f2e6cf] cursor-pointer"
              >
                <span>Skip to Modern Site</span>
                <ArrowRight className="h-3.5 w-3.5" />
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
