"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flame, X } from "lucide-react";

interface PaperBurnIntroProps {
  active: boolean;
  onComplete: () => void;
}

interface Harmonic {
  freq: number;
  amp: number;
  phase: number;
  speed: number;
}

interface EmberPocket {
  x: number;
  y: number;
  triggerAt: number;
  maxRadius: number;
  harmonics: Harmonic[];
}

interface EmberParticle {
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

const EMBER_COLORS = ["#ff4500", "#ff8c00", "#ffd166", "#ff6b1a"] as const;
const ASH_COLORS = ["#171412", "#24201d", "#0e0c0a", "#2e2824"] as const;

function createHarmonics(count: number, baseAmp: number): Harmonic[] {
  return Array.from({ length: count }, (_, i) => ({
    freq: i + 2,
    amp: baseAmp / (i * 0.62 + 1),
    phase: Math.random() * Math.PI * 2,
    speed: (Math.random() - 0.5) * 0.045,
  }));
}

function getOrganicRadius(
  angle: number,
  baseRadius: number,
  time: number,
  harmonics: Harmonic[]
): number {
  let offset = 0;
  for (let i = 0; i < harmonics.length; i++) {
    const h = harmonics[i];
    offset += Math.sin(angle * h.freq + h.phase + time * h.speed) * h.amp;
  }
  const scale = Math.min(1, baseRadius / 72);
  return Math.max(0, baseRadius + offset * scale);
}

function buildBurnPath(
  cx: number,
  cy: number,
  baseRadius: number,
  time: number,
  harmonics: Harmonic[],
  steps: number
): Path2D {
  const path = new Path2D();
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = getOrganicRadius(angle, baseRadius, time, harmonics);
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) {
      path.moveTo(px, py);
    } else {
      path.lineTo(px, py);
    }
  }
  path.closePath();
  return path;
}

function createNoisePattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  const tileSize = 128;
  const noiseCanvas = document.createElement("canvas");
  noiseCanvas.width = tileSize;
  noiseCanvas.height = tileSize;
  const nCtx = noiseCanvas.getContext("2d");
  if (!nCtx) return null;

  const imgData = nCtx.createImageData(tileSize, tileSize);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.random() > 0.5 ? 235 : 20;
    data[i] = v;
    data[i + 1] = Math.round(v * 0.92);
    data[i + 2] = Math.round(v * 0.78);
    data[i + 3] = Math.floor(Math.random() * 14);
  }
  nCtx.putImageData(imgData, 0, 0);
  return ctx.createPattern(noiseCanvas, "repeat");
}

function paintDossierSurface(
  offscreen: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number
): void {
  offscreen.width = Math.floor(width * dpr);
  offscreen.height = Math.floor(height * dpr);
  const ctx = offscreen.getContext("2d");
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Warm aged parchment / dark blueprint dossier base
  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.46,
    Math.min(width, height) * 0.06,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  bgGrad.addColorStop(0, "#241f1a");
  bgGrad.addColorStop(0.5, "#171411");
  bgGrad.addColorStop(1, "#0b0907");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle paper grain noise overlay
  const noisePattern = createNoisePattern(ctx);
  if (noisePattern) {
    ctx.fillStyle = noisePattern;
    ctx.fillRect(0, 0, width, height);
  }

  // Minor & major blueprint grid
  const minorStep = 36;
  const majorStep = minorStep * 4;

  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(222, 198, 160, 0.035)";
  ctx.beginPath();
  for (let x = 0; x <= width; x += minorStep) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = 0; y <= height; y += minorStep) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();

  ctx.strokeStyle = "rgba(222, 198, 160, 0.075)";
  ctx.beginPath();
  for (let x = 0; x <= width; x += majorStep) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = 0; y <= height; y += majorStep) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();

  // Architectural blueprint registration marks
  const margin = Math.max(24, Math.min(width, height) * 0.04);
  const bracket = 18;
  ctx.strokeStyle = "rgba(245, 196, 120, 0.22)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  // Top-left
  ctx.moveTo(margin, margin + bracket);
  ctx.lineTo(margin, margin);
  ctx.lineTo(margin + bracket, margin);
  // Top-right
  ctx.moveTo(width - margin - bracket, margin);
  ctx.lineTo(width - margin, margin);
  ctx.lineTo(width - margin, margin + bracket);
  // Bottom-left
  ctx.moveTo(margin, height - margin - bracket);
  ctx.lineTo(margin, height - margin);
  ctx.lineTo(margin + bracket, height - margin);
  // Bottom-right
  ctx.moveTo(width - margin - bracket, height - margin);
  ctx.lineTo(width - margin, height - margin);
  ctx.lineTo(width - margin, height - margin - bracket);
  ctx.stroke();

  // Crisp dossier typography
  const cx = width * 0.5;
  const cy = height * 0.48;
  const titleSize = Math.max(28, Math.min(54, Math.round(width * 0.045)));

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "rgba(245, 214, 162, 0.58)";
  ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
  ctx.fillText("JBSI // JASPREET BHATIA — 2026", cx, cy - titleSize * 0.92);

  ctx.fillStyle = "rgba(255, 247, 232, 0.94)";
  ctx.font = `800 ${titleSize}px ui-sans-serif, system-ui, -apple-system, sans-serif`;
  ctx.fillText("JASPREET BHATIA", cx, cy);

  ctx.fillStyle = "rgba(245, 158, 11, 0.82)";
  ctx.font = "500 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
  ctx.fillText("FULL-STACK AI DEVELOPER · CLOUD ENGINEER", cx, cy + titleSize * 0.82);

  ctx.restore();
}

export default function PaperBurnIntro({ active, onComplete }: PaperBurnIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paperCanvas = document.createElement("canvas");
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const syncCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      paintDossierSurface(paperCanvas, width, height, dpr);
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);

    let originX = width * 0.5;
    let originY = height * 0.48;
    const maxRadius = Math.hypot(width, height) * 0.74;

    const mainHarmonics = createHarmonics(9, 18);

    // Secondary ember pockets that ignite ahead of or beside the main front
    const pockets: EmberPocket[] = Array.from({ length: 4 }, (_, idx) => {
      const angle = (idx / 4) * Math.PI * 2 + Math.random() * 0.9;
      const dist = Math.min(width, height) * (0.14 + Math.random() * 0.14);
      return {
        x: originX + Math.cos(angle) * dist,
        y: originY + Math.sin(angle) * dist,
        triggerAt: 0.16 + idx * 0.08,
        maxRadius: 95 + Math.random() * 75,
        harmonics: createHarmonics(6, 10),
      };
    });

    const embers: EmberParticle[] = [];
    const ashFlakes: AshFlake[] = [];

    let progress = 0;
    let accelerated = false;
    let animId = 0;
    let fadeTimeoutId = 0;
    const startTime = performance.now();
    const delayMs = 420;
    const burnDurationMs = 1950;

    const handleClick = (e: MouseEvent) => {
      if (progress < 0.18) {
        originX = e.clientX;
        originY = e.clientY;
      } else {
        pockets.push({
          x: e.clientX,
          y: e.clientY,
          triggerAt: progress,
          maxRadius: 140,
          harmonics: createHarmonics(6, 11),
        });
      }
      accelerated = true;
    };
    canvas.addEventListener("click", handleClick);

    const spawnParticlesAlongEdge = (
      cx: number,
      cy: number,
      baseR: number,
      time: number,
      harmonics: Harmonic[],
      emberCount: number,
      ashCount: number
    ) => {
      for (let s = 0; s < emberCount; s++) {
        const angle = Math.random() * Math.PI * 2;
        const r = getOrganicRadius(angle, baseR, time, harmonics);
        embers.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -Math.random() * 2.5 - 0.7,
          size: Math.random() * 2.4 + 0.9,
          life: 0,
          maxLife: 24 + Math.random() * 28,
          color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
          flutterPhase: Math.random() * Math.PI * 2,
          flutterSpeed: 0.12 + Math.random() * 0.12,
        });
      }

      for (let a = 0; a < ashCount; a++) {
        const angle = Math.random() * Math.PI * 2;
        const r = getOrganicRadius(angle, baseR, time, harmonics);
        ashFlakes.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -Math.random() * 1.6 - 0.45,
          width: 3.5 + Math.random() * 5,
          height: 2 + Math.random() * 3.5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.11,
          curlPhase: Math.random() * Math.PI * 2,
          curlSpeed: 0.08 + Math.random() * 0.1,
          life: 0,
          maxLife: 42 + Math.random() * 36,
          color: ASH_COLORS[Math.floor(Math.random() * ASH_COLORS.length)],
          hasEmberEdge: Math.random() < 0.35,
        });
      }
    };

    const drawLayeredBurnPaths = (paths: Path2D[]) => {
      if (paths.length === 0) return;

      // 1. Wide warm sepia scorch gradient on the paper
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      ctx.strokeStyle = "rgba(125, 58, 16, 0.24)";
      ctx.lineWidth = 44;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);

      ctx.strokeStyle = "rgba(92, 36, 10, 0.42)";
      ctx.lineWidth = 26;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);

      // 2. Dark carbonized char rim
      ctx.strokeStyle = "rgba(20, 12, 8, 0.92)";
      ctx.lineWidth = 13;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);

      ctx.strokeStyle = "#080504";
      ctx.lineWidth = 6;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);
      ctx.restore();

      // 3. Punch out burned regions using destination-out
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      for (let i = 0; i < paths.length; i++) ctx.fill(paths[i]);
      ctx.restore();

      // 4. Bright incandescent ember glow along the burn boundary
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      ctx.shadowColor = "#ff4500";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "#ff4500";
      ctx.lineWidth = 4.2;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);

      ctx.shadowColor = "#ff8c00";
      ctx.shadowBlur = 8;
      ctx.strokeStyle = "#ff8c00";
      ctx.lineWidth = 2.2;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 1.05;
      for (let i = 0; i < paths.length; i++) ctx.stroke(paths[i]);
      ctx.restore();
    };

    const render = (now: number) => {
      const elapsed = now - startTime;
      const activeElapsed = Math.max(0, elapsed - delayMs);
      const speedMult = accelerated ? 1.9 : 1;
      progress = Math.min(1, (activeElapsed * speedMult) / burnDurationMs);

      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const baseRadius = eased * maxRadius;
      const noiseTime = elapsed * 0.022;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Draw cached parchment/blueprint dossier surface
      ctx.drawImage(paperCanvas, 0, 0, width, height);

      const activePaths: Path2D[] = [];

      if (baseRadius > 1) {
        activePaths.push(
          buildBurnPath(originX, originY, baseRadius, noiseTime, mainHarmonics, 148)
        );

        if (progress < 0.93) {
          spawnParticlesAlongEdge(
            originX,
            originY,
            baseRadius,
            noiseTime,
            mainHarmonics,
            4,
            2
          );
        }
      }

      for (let i = 0; i < pockets.length; i++) {
        const pocket = pockets[i];
        if (progress <= pocket.triggerAt) continue;

        const localT = Math.min(1, (progress - pocket.triggerAt) / 0.34);
        const pocketRadius = (1 - Math.pow(1 - localT, 2)) * pocket.maxRadius;
        if (pocketRadius <= 1) continue;

        activePaths.push(
          buildBurnPath(pocket.x, pocket.y, pocketRadius, noiseTime, pocket.harmonics, 64)
        );

        if (localT < 0.92 && progress < 0.92) {
          spawnParticlesAlongEdge(
            pocket.x,
            pocket.y,
            pocketRadius,
            noiseTime,
            pocket.harmonics,
            1,
            1
          );
        }
      }

      drawLayeredBurnPaths(activePaths);

      // Dark curling ash flakes drifting upward
      for (let i = ashFlakes.length - 1; i >= 0; i--) {
        const f = ashFlakes[i];
        f.life++;
        const alpha = 1 - f.life / f.maxLife;
        if (alpha <= 0) {
          ashFlakes.splice(i, 1);
          continue;
        }

        f.curlPhase += f.curlSpeed;
        f.x += f.vx + Math.sin(f.curlPhase) * 0.45;
        f.y += f.vy;
        f.vy -= 0.012;
        f.rotation += f.vRot;

        const curlScaleX = 0.35 + Math.abs(Math.cos(f.curlPhase)) * 0.65;

        ctx.save();
        ctx.globalAlpha = alpha * 0.88;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.scale(curlScaleX, 1);

        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.moveTo(-f.width * 0.5, -f.height * 0.35);
        ctx.quadraticCurveTo(0, -f.height * 0.7, f.width * 0.5, -f.height * 0.2);
        ctx.lineTo(f.width * 0.4, f.height * 0.45);
        ctx.quadraticCurveTo(-f.width * 0.1, f.height * 0.65, -f.width * 0.5, f.height * 0.25);
        ctx.closePath();
        ctx.fill();

        if (f.hasEmberEdge && alpha > 0.35) {
          ctx.strokeStyle = "#ff4500";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Floating incandescent ember sparks
      for (let i = embers.length - 1; i >= 0; i--) {
        const p = embers[i];
        p.life++;
        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) {
          embers.splice(i, 1);
          continue;
        }

        p.flutterPhase += p.flutterSpeed;
        p.x += p.vx + Math.sin(p.flutterPhase) * 0.35;
        p.y += p.vy;
        p.vy -= 0.025;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (progress < 1) {
        animId = requestAnimationFrame(render);
      } else {
        setFadingOut(true);
        fadeTimeoutId = window.setTimeout(() => {
          setFadingOut(false);
          onCompleteRef.current();
        }, 250);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.clearTimeout(fadeTimeoutId);
      window.removeEventListener("resize", syncCanvasSize);
      canvas.removeEventListener("click", handleClick);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Paper burn intro transition"
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-pointer" />

      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-amber-300/85 bg-zinc-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/25 shadow-sm">
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          Click anywhere to ignite/accelerate
        </span>
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-200 bg-zinc-900/85 hover:bg-zinc-800 backdrop-blur-md px-3.5 py-2 rounded-full border border-zinc-700/60 shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Skip
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
