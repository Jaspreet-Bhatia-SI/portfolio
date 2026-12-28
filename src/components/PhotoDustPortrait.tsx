"use client";

import React, { useEffect, useRef, useState } from "react";

interface DustParticle {
  /** Base X/Y in CSS pixels on the canvas */
  x: number;
  y: number;
  /** Sampled RGB color */
  r: number;
  g: number;
  b: number;
  /** Base particle size in CSS pixels */
  size: number;
  /** Normalized diagonal wave threshold (0 = top-right, 1 = bottom-left) */
  wavePos: number;
  /** Organic edge jitter */
  jitter: number;
  /** Up-right drift velocity multipliers */
  vx: number;
  vy: number;
  /** Curl / turbulence phase & amplitude */
  curlFreq: number;
  curlAmp: number;
  curlPhase: number;
  /** Rotation angle and spin speed */
  angle: number;
  spin: number;
  /** Ember glow affinity (0..1) */
  emberMix: number;
}

interface AmbientMote {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  phase: number;
  alpha: number;
}

interface PhotoDustPortraitProps {
  src?: string;
  alt?: string;
  scrollStartPx?: number;
  scrollRangePx?: number;
  className?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Deterministic fast pseudo-random for consistent particle behavior */
function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export default function PhotoDustPortrait({
  src = "/profile-cutout.png",
  alt = "Jaspreet Bhatia portrait",
  scrollStartPx = 850,
  scrollRangePx = 520,
  className = "",
}: PhotoDustPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isDisposed = false;
    let rafId = 0;
    let imgLoaded = false;

    // Offscreen canvases for crisp portrait masking during dispersion
    const sampleCanvas = document.createElement("canvas");
    const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");

    const img = new window.Image();
    img.decoding = "async";

    let width = container.clientWidth || 360;
    let height = container.clientHeight || 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let particles: DustParticle[] = [];
    let motes: AmbientMote[] = [];

    // Smoothly interpolated scroll progress
    let targetProgress = clamp(
      (window.scrollY - scrollStartPx) / scrollRangePx,
      0,
      1
    );
    let currentProgress = targetProgress;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const createAmbientMotes = (w: number, h: number): AmbientMote[] => {
      const count = 28;
      const list: AmbientMote[] = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 0.8 + Math.random() * 1.8,
          speedY: 8 + Math.random() * 14,
          speedX: (Math.random() - 0.35) * 6,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.16 + Math.random() * 0.38,
        });
      }
      return list;
    };

    const getDrawRect = (w: number, h: number, imgW: number, imgH: number) => {
      const scale = Math.min(w / imgW, h / imgH) * 1.02;
      const dw = imgW * scale;
      const dh = imgH * scale;
      const dx = (w - dw) * 0.5;
      const dy = h - dh + 4;
      return { dx, dy, dw, dh };
    };

    const buildParticles = () => {
      if (!imgLoaded || !sampleCtx || width <= 0 || height <= 0) return;

      sampleCanvas.width = Math.max(1, Math.round(width));
      sampleCanvas.height = Math.max(1, Math.round(height));
      sampleCtx.clearRect(0, 0, sampleCanvas.width, sampleCanvas.height);

      const { dx, dy, dw, dh } = getDrawRect(
        sampleCanvas.width,
        sampleCanvas.height,
        img.naturalWidth,
        img.naturalHeight
      );
      sampleCtx.drawImage(img, dx, dy, dw, dh);

      const imageData = sampleCtx.getImageData(
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height
      );
      const data = imageData.data;
      const sw = sampleCanvas.width;
      const sh = sampleCanvas.height;

      // First pass: estimate opaque pixel count to pick a clean grid step targeting ~2,500–4,500 particles
      let opaqueEstimate = 0;
      const probeStep = 4;
      for (let y = 0; y < sh; y += probeStep) {
        for (let x = 0; x < sw; x += probeStep) {
          const alpha = data[(y * sw + x) * 4 + 3];
          if (alpha > 28) opaqueEstimate++;
        }
      }

      const estimatedOpaquePixels = opaqueEstimate * probeStep * probeStep;
      const targetCount = 3400;
      const step = clamp(
        Math.round(Math.sqrt(Math.max(1, estimatedOpaquePixels) / targetCount)),
        2,
        10
      );

      const nextParticles: DustParticle[] = [];
      for (let y = 0; y < sh; y += step) {
        for (let x = 0; x < sw; x += step) {
          const idx = (y * sw + x) * 4;
          const a = data[idx + 3];
          if (a < 32) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const nx = x / sw;
          const ny = y / sh;
          // Top-right (nx=1, ny=0) => wavePos=0; Bottom-left (nx=0, ny=1) => wavePos=1
          const diag = (nx + (1 - ny)) * 0.5;
          const wavePos = 1 - diag;

          const h1 = hash2D(x, y);
          const h2 = hash2D(y + 17.3, x + 5.1);
          const h3 = hash2D(x * 0.7, y * 1.3);

          nextParticles.push({
            x,
            y,
            r,
            g,
            b,
            size: Math.max(1.6, step * (0.62 + h1 * 0.35)),
            wavePos,
            jitter: (h2 - 0.5) * 0.16,
            vx: 55 + h1 * 135,
            vy: -(45 + h2 * 125),
            curlFreq: 2.5 + h3 * 4.5,
            curlAmp: 10 + h1 * 26,
            curlPhase: h2 * Math.PI * 2,
            angle: h3 * Math.PI * 2,
            spin: (h1 - 0.5) * 5.5,
            emberMix: 0.25 + h3 * 0.75,
          });
        }
      }

      // If dense portraits exceed 4,500 particles, thin deterministically to stay in 2,500–4,500
      if (nextParticles.length > 4500) {
        const stride = nextParticles.length / 4200;
        const thinned: DustParticle[] = [];
        for (let i = 0; i < 4200; i++) {
          thinned.push(nextParticles[Math.floor(i * stride)]);
        }
        particles = thinned;
      } else {
        particles = nextParticles;
      }
    };

    const resizeCanvas = () => {
      if (!container || !canvas) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;

      motes = createAmbientMotes(width, height);
      if (imgLoaded) {
        buildParticles();
      }
    };

    const drawPortraitMasked = (t: number) => {
      if (!maskCtx || !imgLoaded) return;

      const { dx, dy, dw, dh } = getDrawRect(
        width,
        height,
        img.naturalWidth,
        img.naturalHeight
      );

      if (t <= 0.005) {
        ctx.drawImage(img, dx, dy, dw, dh);
        return;
      }

      if (t >= 0.96) {
        return;
      }

      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.clearRect(0, 0, width, height);
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.drawImage(img, dx, dy, dw, dh);

      // Diagonal wave mask: top-right (width, 0) dissolves first -> bottom-left (0, height) last
      maskCtx.globalCompositeOperation = "destination-in";
      const grad = maskCtx.createLinearGradient(width, 0, 0, height);
      const waveFront = t * 1.28;
      const feather = 0.24;
      const clearEnd = clamp(waveFront - feather, 0, 1);
      const solidStart = clamp(waveFront + 0.06, 0, 1);

      grad.addColorStop(0, "rgba(0, 0, 0, 0)");
      if (clearEnd > 0) {
        grad.addColorStop(clearEnd, "rgba(0, 0, 0, 0)");
      }
      if (solidStart < 1) {
        grad.addColorStop(solidStart, "rgba(0, 0, 0, 1)");
      }
      grad.addColorStop(1, solidStart >= 1 ? "rgba(0, 0, 0, 0)" : "rgba(0, 0, 0, 1)");

      maskCtx.fillStyle = grad;
      maskCtx.fillRect(0, 0, width, height);

      ctx.drawImage(maskCanvas, 0, 0, width, height);
    };

    const drawAmbientMotes = (timeSec: number, dt: number, dispersionT: number) => {
      const moteIntensity = 1 - dispersionT * 0.4;
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.speedY * dt;
        m.x += (m.speedX + Math.sin(timeSec * 1.3 + m.phase) * 7) * dt;

        if (m.y < -8) {
          m.y = height + 8;
          m.x = Math.random() * width;
        }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.1 + m.phase);
        const alpha = m.alpha * pulse * moteIntensity;
        if (alpha <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawDispersedParticles = (t: number) => {
      if (t <= 0.005 || particles.length === 0) return;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const threshold = p.wavePos * 0.78 + p.jitter;
        const localT = clamp((t * 1.28 - threshold) / 0.42, 0, 1);

        if (localT <= 0.001 || localT >= 0.995) continue;

        // Smooth ease-out dispersion with curl turbulence
        const ease = 1 - Math.pow(1 - localT, 2.2);
        const curlX =
          Math.sin(localT * p.curlFreq + p.curlPhase) * p.curlAmp * localT;
        const curlY =
          Math.cos(localT * p.curlFreq * 0.85 + p.curlPhase) *
          p.curlAmp *
          0.65 *
          localT;

        const px = p.x + p.vx * ease + curlX;
        const py = p.y + p.vy * ease + curlY;

        if (px < -24 || px > width + 24 || py < -24 || py > height + 24) {
          continue;
        }

        // Fade in briefly at detachment, then fade out cleanly
        const fadeIn = clamp(localT * 5, 0, 1);
        const fadeOut = Math.pow(1 - localT, 1.45);
        const alpha = fadeIn * fadeOut;
        if (alpha <= 0.015) continue;

        // Shift color toward warm amber/orange ember as particle travels
        const emberT = clamp(localT * 1.15 * p.emberMix, 0, 0.9);
        const cr = Math.round(lerp(p.r, 251, emberT));
        const cg = Math.round(lerp(p.g, 168, emberT));
        const cb = Math.round(lerp(p.b, 48, emberT));

        const scale = lerp(1, 0.45, localT);
        const halfSize = p.size * scale * 0.5;
        const rot = p.angle + p.spin * localT;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.fillRect(-halfSize, -halfSize, halfSize * 2, halfSize * 2);

        // Subtle warm ember core on select particles
        if (p.emberMix > 0.68 && localT > 0.12 && localT < 0.78) {
          ctx.globalAlpha = alpha * 0.55;
          ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
          ctx.fillRect(
            -halfSize * 0.55,
            -halfSize * 0.55,
            halfSize * 1.1,
            halfSize * 1.1
          );
        }
        ctx.restore();
      }
    };

    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      if (isDisposed) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now / 1000;

      // Smoothly ease currentProgress toward targetProgress
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * Math.min(1, dt * 12);
      } else {
        currentProgress = targetProgress;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (imgLoaded) {
        if (prefersReducedMotion) {
          // Gentle opacity fade for reduced motion preference
          const { dx, dy, dw, dh } = getDrawRect(
            width,
            height,
            img.naturalWidth,
            img.naturalHeight
          );
          ctx.save();
          ctx.globalAlpha = lerp(1, 0.15, currentProgress);
          ctx.drawImage(img, dx, dy, dw, dh);
          ctx.restore();
        } else {
          drawAmbientMotes(timeSec, dt, currentProgress);
          drawPortraitMasked(currentProgress);
          drawDispersedParticles(currentProgress);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleScroll = () => {
      targetProgress = clamp(
        (window.scrollY - scrollStartPx) / scrollRangePx,
        0,
        1
      );
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    img.onload = () => {
      if (isDisposed) return;
      imgLoaded = true;
      setIsLoaded(true);
      resizeCanvas();
    };
    img.src = src;

    resizeCanvas();
    resizeObserver.observe(container);
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", handleMotionChange);
      resizeObserver.disconnect();
    };
  }, [src, scrollStartPx, scrollRangePx]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className={`relative aspect-square w-full overflow-hidden rounded-2xl bg-[#09090d] ${className}`}
    >
      {/* Atmospheric obsidian & warm amber studio rim-light backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(circle at 52% 38%, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.08) 38%, rgba(9, 9, 13, 0) 70%)",
            "radial-gradient(circle at 78% 18%, rgba(251, 191, 36, 0.14) 0%, transparent 48%)",
            "radial-gradient(circle at 20% 80%, rgba(249, 115, 22, 0.08) 0%, transparent 55%)",
            "linear-gradient(180deg, #0c0c12 0%, #07070a 100%)",
          ].join(", "),
        }}
      />

      {/* Subtle studio rim-light halo behind subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-amber-500/15 blur-[56px]"
      />

      {/* Interactive scroll-driven dust canvas */}
      <canvas
        ref={canvasRef}
        className={`relative z-10 block h-full w-full transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Bottom studio vignette for badge legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-zinc-950/85 via-zinc-950/10 to-transparent"
      />
    </div>
  );
}
