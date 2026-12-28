"use client";

import React, { useEffect, useRef, useState } from "react";

interface FireParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
  wobblePhase: number;
  wobbleSpeed: number;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
}

interface SmokeWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  decay: number;
}

export default function PaperBurnIntro({
  onComplete,
  flameIntensity = 1.15,
  mode = "intro",
  editionLabel,
}: {
  onComplete?: () => void;
  flameIntensity?: number;
  mode?: "intro" | "transition";
  editionLabel?: string;
}) {
  const isTransition = mode === "transition";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paperBuffer = document.createElement("canvas");
    const paperCtx = paperBuffer.getContext("2d")!;

    const MASK_SCALE = 0.5;
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d")!;
    let maskImgData: ImageData | null = null;
    let noiseField: Float32Array | null = null;
    let maskW = 0;
    let maskH = 0;

    function hash2D(x: number, y: number) {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    }

    function smoothNoise(x: number, y: number) {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);
      const a = hash2D(ix, iy);
      const b = hash2D(ix + 1, iy);
      const c = hash2D(ix, iy + 1);
      const d = hash2D(ix + 1, iy + 1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    }

    function fbm(x: number, y: number) {
      let value = 0;
      let amp = 0.52;
      let freq = 1;
      for (let i = 0; i < 4; i++) {
        value += amp * smoothNoise(x * freq, y * freq);
        freq *= 2.04;
        amp *= 0.48;
      }
      return value;
    }

    function rebuildNoiseField() {
      if (!maskW || !maskH) return;
      noiseField = new Float32Array(maskW * maskH);
      const seedOffset = Math.random() * 100;
      for (let gy = 0; gy < maskH; gy++) {
        for (let gx = 0; gx < maskW; gx++) {
          noiseField[gy * maskW + gx] = fbm(
            (gx / maskW) * 7.2 + seedOffset,
            (gy / maskH) * 5.6 + seedOffset
          );
        }
      }
    }

    function renderParchmentCover(w: number, h: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      paperBuffer.width = Math.round(w * dpr);
      paperBuffer.height = Math.round(h * dpr);
      paperCtx.save();
      paperCtx.scale(dpr, dpr);

      const bgGrad = paperCtx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, "#eadbc0");
      bgGrad.addColorStop(0.52, "#dcc8a4");
      bgGrad.addColorStop(1, "#c7b086");
      paperCtx.fillStyle = bgGrad;
      paperCtx.fillRect(0, 0, w, h);

      const vig = paperCtx.createRadialGradient(
        w * 0.45,
        h * 0.45,
        w * 0.15,
        w * 0.5,
        h * 0.5,
        w * 0.78
      );
      vig.addColorStop(0, "rgba(255, 250, 238, 0.25)");
      vig.addColorStop(0.7, "rgba(180, 148, 102, 0.08)");
      vig.addColorStop(1, "rgba(108, 78, 42, 0.34)");
      paperCtx.fillStyle = vig;
      paperCtx.fillRect(0, 0, w, h);

      for (let i = 0; i < 1600; i++) {
        const sx = hash2D(i, 1.3) * w;
        const sy = hash2D(i, 7.9) * h;
        paperCtx.fillStyle =
          i % 2 === 0 ? "rgba(62, 44, 24, 0.05)" : "rgba(255, 252, 244, 0.09)";
        paperCtx.fillRect(sx, sy, 1.4, 1.4);
      }

      const padX = Math.max(24, w * 0.055);
      const topY = Math.max(56, h * 0.11);

      paperCtx.strokeStyle = "rgba(23, 19, 16, 0.78)";
      paperCtx.lineWidth = 1.5;
      paperCtx.beginPath();
      paperCtx.moveTo(padX, topY);
      paperCtx.lineTo(w - padX, topY);
      paperCtx.stroke();

      paperCtx.fillStyle = "#171310";
      paperCtx.font = "600 12px serif";
      paperCtx.textBaseline = "bottom";
      paperCtx.fillText("THE DAILY PROPHET • SPECIAL EDITION", padX, topY - 8);

      const heroSize = Math.max(44, Math.min(110, w * 0.082));
      paperCtx.font = `italic 400 ${heroSize}px Georgia, serif`;
      paperCtx.textBaseline = "top";
      if (isTransition && editionLabel) {
        paperCtx.fillText("Turning to:", padX, h * 0.28);
        paperCtx.fillText(editionLabel, padX, h * 0.28 + heroSize * 1.02);
      } else {
        paperCtx.fillText("The Search Ends Here.", padX, h * 0.32);
      }

      paperCtx.font = `400 ${Math.max(16, w * 0.016)}px Georgia, serif`;
      paperCtx.fillStyle = "#3a2e22";
      paperCtx.fillText(
        isTransition
          ? "Igniting the next broadsheet edition..."
          : "Scroll to reveal Most Wanted: Full Stack AI Engineer…",
        padX,
        isTransition ? h * 0.28 + heroSize * 2.3 : h * 0.32 + heroSize * 1.35
      );

      paperCtx.restore();
    }

    const fireParticles: FireParticle[] = [];
    const embers: EmberParticle[] = [];
    const smokeWisps: SmokeWisp[] = [];

    let progress = 0;
    let targetProgress = isTransition ? 0.04 : 0;
    let isBurning = isTransition;
    let ignitionOrigin = { x: 0.86, y: 0.82 };
    let lastTime = performance.now();
    let timeSec = 0;
    let rafId = 0;

    function spawnFire(normX: number, normY: number, w: number, h: number) {
      const px = normX * w;
      const py = normY * h;

      if (fireParticles.length < 480 && Math.random() < 0.55 * flameIntensity) {
        fireParticles.push({
          x: px + (Math.random() - 0.5) * 14,
          y: py + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.6) * 28,
          vy: -65 - Math.random() * 135 * flameIntensity,
          size: (14 + Math.random() * 24) * Math.sqrt(flameIntensity),
          life: 1,
          decay: 0.028 + Math.random() * 0.032,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 7 + Math.random() * 6,
        });
      }

      if (embers.length < 240 && Math.random() < 0.35 * flameIntensity) {
        embers.push({
          x: px + (Math.random() - 0.5) * 16,
          y: py + (Math.random() - 0.5) * 16,
          vx: -18 - Math.random() * 48,
          vy: -75 - Math.random() * 145 * flameIntensity,
          size: (1.5 + Math.random() * 2.6) * Math.min(1.4, flameIntensity),
          life: 1,
          decay: 0.015 + Math.random() * 0.022,
        });
      }

      if (smokeWisps.length < 85 && Math.random() < 0.32) {
        smokeWisps.push({
          x: px + (Math.random() - 0.5) * 22,
          y: py - 14,
          vx: (Math.random() - 0.65) * 26,
          vy: -40 - Math.random() * 65,
          radius: 18 + Math.random() * 28,
          life: 1,
          decay: 0.01 + Math.random() * 0.012,
        });
      }
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextMaskW = Math.max(160, Math.round(w * MASK_SCALE));
      const nextMaskH = Math.max(120, Math.round(h * MASK_SCALE));
      if (nextMaskW !== maskW || nextMaskH !== maskH) {
        maskW = nextMaskW;
        maskH = nextMaskH;
        maskCanvas.width = maskW;
        maskCanvas.height = maskH;
        maskImgData = maskCtx.createImageData(maskW, maskH);
        rebuildNoiseField();
      }
      renderParchmentCover(w, h);
    }

    function drawVolumetricFire(dt: number) {
      for (let i = smokeWisps.length - 1; i >= 0; i--) {
        const s = smokeWisps[i];
        s.x += s.vx * dt + Math.sin(timeSec * 3.5 + i) * 0.5;
        s.y += s.vy * dt;
        s.radius += 16 * dt;
        s.life -= s.decay;
        if (s.life <= 0) {
          smokeWisps.splice(i, 1);
          continue;
        }
        ctx!.save();
        const smokeGrad = ctx!.createRadialGradient(
          s.x,
          s.y,
          1,
          s.x,
          s.y,
          s.radius
        );
        smokeGrad.addColorStop(0, `rgba(28, 22, 18, ${0.26 * s.life})`);
        smokeGrad.addColorStop(1, "rgba(28, 22, 18, 0)");
        ctx!.fillStyle = smokeGrad;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      ctx!.save();
      ctx!.globalCompositeOperation = "lighter";
      for (let i = fireParticles.length - 1; i >= 0; i--) {
        const f = fireParticles[i];
        f.wobblePhase += f.wobbleSpeed * dt;
        f.x += f.vx * dt + Math.sin(f.wobblePhase) * 1.15;
        f.y += f.vy * dt;
        f.life -= f.decay;
        if (f.life <= 0) {
          fireParticles.splice(i, 1);
          continue;
        }

        const curRadius = f.size * (0.35 + f.life * 0.85);
        const stretchY = 1.45 + (1 - f.life) * 0.65;

        ctx!.save();
        ctx!.translate(f.x, f.y);
        ctx!.scale(1, stretchY);

        const grad = ctx!.createRadialGradient(0, 0, 0, 0, 0, curRadius);
        if (f.life > 0.68) {
          grad.addColorStop(0, `rgba(255, 250, 215, ${0.72 * f.life})`);
          grad.addColorStop(0.4, `rgba(255, 165, 35, ${0.52 * f.life})`);
          grad.addColorStop(0.78, `rgba(225, 52, 8, ${0.24 * f.life})`);
          grad.addColorStop(1, "rgba(150, 15, 0, 0)");
        } else {
          grad.addColorStop(0, `rgba(255, 145, 25, ${0.55 * f.life})`);
          grad.addColorStop(0.55, `rgba(215, 42, 8, ${0.32 * f.life})`);
          grad.addColorStop(1, "rgba(120, 10, 0, 0)");
        }

        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(0, 0, curRadius, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }
      ctx!.restore();

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx * dt + Math.sin(timeSec * 9 + i) * 0.55;
        e.y += e.vy * dt;
        e.life -= e.decay;
        if (e.life <= 0) {
          embers.splice(i, 1);
          continue;
        }
        ctx!.save();
        ctx!.globalCompositeOperation = "lighter";
        ctx!.globalAlpha = Math.max(0, e.life);
        ctx!.fillStyle = e.life > 0.55 ? "#fff1a8" : "#ff6a1a";
        ctx!.shadowColor = "#ff5500";
        ctx!.shadowBlur = 10;
        ctx!.beginPath();
        ctx!.arc(e.x, e.y, e.size * e.life, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }
    }

    function loop(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      timeSec += dt;

      const w = window.innerWidth;
      const h = window.innerHeight;

      if (isBurning) {
        targetProgress = Math.min(
          1,
          targetProgress + dt * (isTransition ? 1.15 : 0.85)
        );
      }
      progress += (targetProgress - progress) * Math.min(1, dt * 11);

      ctx!.clearRect(0, 0, w, h);

      if (progress >= 0.996 && fireParticles.length === 0) {
        setDone(true);
        onComplete?.();
        return;
      }

      if (!isBurning && progress === 0) {
        ctx!.drawImage(paperBuffer, 0, 0, w, h);
        rafId = requestAnimationFrame(loop);
        return;
      }

      if (progress < 0.996 && maskImgData && noiseField) {
        const data = maskImgData.data;
        const maxDist = 1.58;
        const threshold = progress * maxDist;
        const flicker =
          Math.sin(timeSec * 14) * 0.011 + Math.cos(timeSec * 23) * 0.007;

        for (let gy = 0; gy < maskH; gy++) {
          const ny = gy / (maskH - 1);
          for (let gx = 0; gx < maskW; gx++) {
            const nx = gx / (maskW - 1);
            const idx = gy * maskW + gx;
            const nVal = noiseField[idx];
            const dx = nx - ignitionOrigin.x;
            const dy = ny - ignitionOrigin.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const diff = dist + (nVal - 0.5) * 0.34 + flicker - threshold;
            const pIdx = idx * 4;

            if (diff < -0.012) {
              data[pIdx] = 0;
              data[pIdx + 1] = 0;
              data[pIdx + 2] = 0;
              data[pIdx + 3] = 0;
            } else if (diff < 0.004) {
              const edgeAlpha = Math.max(
                0,
                Math.min(1, (diff + 0.012) / 0.016)
              );
              data[pIdx] = 255;
              data[pIdx + 1] = 115;
              data[pIdx + 2] = 20;
              data[pIdx + 3] = Math.round(edgeAlpha * 255);

              if (Math.random() < 0.018 * flameIntensity) {
                spawnFire(nx, ny, w, h);
              }
            } else if (diff < 0.022) {
              const charT = (diff - 0.004) / 0.018;
              data[pIdx] = Math.round(28 + charT * 36);
              data[pIdx + 1] = Math.round(18 + charT * 24);
              data[pIdx + 2] = Math.round(14 + charT * 18);
              data[pIdx + 3] = 255;
            } else if (diff < 0.052) {
              const heatT = (diff - 0.022) / 0.03;
              data[pIdx] = Math.round(64 + heatT * 191);
              data[pIdx + 1] = Math.round(42 + heatT * 213);
              data[pIdx + 2] = Math.round(32 + heatT * 223);
              data[pIdx + 3] = 255;
            } else {
              data[pIdx] = 255;
              data[pIdx + 1] = 255;
              data[pIdx + 2] = 255;
              data[pIdx + 3] = 255;
            }
          }
        }

        maskCtx.putImageData(maskImgData, 0, 0);
        ctx!.save();
        ctx!.imageSmoothingEnabled = true;
        ctx!.imageSmoothingQuality = "high";
        ctx!.drawImage(maskCanvas, 0, 0, w, h);
        ctx!.globalCompositeOperation = "source-atop";
        ctx!.drawImage(paperBuffer, 0, 0, w, h);
        ctx!.globalCompositeOperation = "multiply";
        ctx!.drawImage(maskCanvas, 0, 0, w, h);
        ctx!.restore();
      }

      drawVolumetricFire(dt);
      rafId = requestAnimationFrame(loop);
    }

    const startBurnOnScroll = () => {
      if (!isBurning) {
        isBurning = true;
        targetProgress = Math.max(targetProgress, 0.24);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        startBurnOnScroll();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("wheel", startBurnOnScroll, { passive: true });
    window.addEventListener("touchmove", startBurnOnScroll, { passive: true });
    window.addEventListener("scroll", startBurnOnScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("wheel", startBurnOnScroll);
      window.removeEventListener("touchmove", startBurnOnScroll);
      window.removeEventListener("scroll", startBurnOnScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [flameIntensity, onComplete, isTransition, editionLabel]);

  if (done) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 z-50 w-full h-full ${
        isTransition ? "pointer-events-none" : "pointer-events-auto cursor-crosshair"
      }`}
      aria-label="Paper burn intro animation"
    />
  );
}
