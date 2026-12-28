"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flame, X } from "lucide-react";

interface PaperBurnIntroProps {
  active: boolean;
  onComplete: () => void;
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
}

export default function PaperBurnIntro({ active, onComplete }: PaperBurnIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Ignition origin (center of viewport)
    let originX = width * 0.5;
    let originY = height * 0.48;
    const maxRadius = Math.hypot(width, height) * 0.72;

    // Pre-generate organic angular noise harmonics for the burn front
    const harmonics = Array.from({ length: 7 }, (_, i) => ({
      freq: i + 2,
      amp: 14 / (i * 0.65 + 1),
      phase: Math.random() * Math.PI * 2,
      speed: (Math.random() - 0.5) * 0.04,
    }));

    const embers: EmberParticle[] = [];
    const emberColors = ["#ff4d00", "#ff7b00", "#ffb703", "#ffe169"];

    let progress = 0;
    const startTime = performance.now();
    const delayMs = 450; // Brief moment to see the dossier cover before ignition
    const burnDurationMs = 1750;

    // Allow user click to relocate ignition or accelerate burn
    let accelerated = false;
    const handleClick = (e: MouseEvent) => {
      if (progress < 0.15) {
        originX = e.clientX;
        originY = e.clientY;
      }
      accelerated = true;
    };
    canvas.addEventListener("click", handleClick);

    const getBurnRadius = (angle: number, baseR: number, t: number) => {
      let offset = 0;
      for (const h of harmonics) {
        offset += Math.sin(angle * h.freq + h.phase + t * h.speed) * h.amp;
      }
      return Math.max(0, baseR + offset * Math.min(1, baseR / 80));
    };

    const drawPaperTexture = () => {
      // Dark warm parchment / blueprint dossier surface
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, "#1c1917");
      grad.addColorStop(0.55, "#141210");
      grad.addColorStop(1, "#0a0908");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle paper fiber lines & blueprint grid
      ctx.strokeStyle = "rgba(214, 195, 165, 0.04)";
      ctx.lineWidth = 1;
      const step = 44;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Dossier typography on the paper before it burns away
      ctx.save();
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(245, 222, 179, 0.16)";
      ctx.font = "700 12px monospace";
      ctx.fillText("JBSI // ENGINEERING DOSSIER — 2026", width / 2, height / 2 - 42);

      ctx.fillStyle = "rgba(255, 248, 235, 0.85)";
      ctx.font = "800 clamp(28px, 4vw, 48px) sans-serif";
      ctx.fillText("JASPREET BHATIA", width / 2, height / 2);

      ctx.fillStyle = "rgba(245, 158, 11, 0.75)";
      ctx.font = "500 13px monospace";
      ctx.fillText("FULL-STACK AI DEVELOPER · CLOUD ENGINEER", width / 2, height / 2 + 32);
      ctx.restore();
    };

    const render = (now: number) => {
      const elapsed = now - startTime;
      const activeElapsed = Math.max(0, elapsed - delayMs);
      const speedMult = accelerated ? 1.85 : 1;
      progress = Math.min(1, (activeElapsed * speedMult) / burnDurationMs);

      // Ease-in-out cubic for organic acceleration
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const baseRadius = eased * maxRadius;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw the intact paper layer
      ctx.save();
      drawPaperTexture();

      // 2. Carve out the burned hole using destination-out
      if (baseRadius > 1) {
        const steps = 140;
        const path = new Path2D();
        for (let i = 0; i <= steps; i++) {
          const angle = (i / steps) * Math.PI * 2;
          const r = getBurnRadius(angle, baseRadius, elapsed * 0.02);
          const px = originX + Math.cos(angle) * r;
          const py = originY + Math.sin(angle) * r;
          if (i === 0) path.moveTo(px, py);
          else path.lineTo(px, py);
        }
        path.closePath();

        // Outer scorch halo on the paper
        ctx.save();
        ctx.strokeStyle = "rgba(120, 53, 15, 0.65)";
        ctx.lineWidth = 26;
        ctx.stroke(path);

        ctx.strokeStyle = "rgba(15, 10, 8, 0.95)";
        ctx.lineWidth = 12;
        ctx.stroke(path);
        ctx.restore();

        // Punch transparent hole
        ctx.globalCompositeOperation = "destination-out";
        ctx.fill(path);
        ctx.globalCompositeOperation = "source-over";

        // Glowing ember edge right along the burn boundary
        ctx.save();
        ctx.shadowColor = "#ff6b00";
        ctx.shadowBlur = 20;
        ctx.strokeStyle = "#ff5500";
        ctx.lineWidth = 4.5;
        ctx.stroke(path);

        ctx.shadowBlur = 8;
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 1.6;
        ctx.stroke(path);
        ctx.restore();

        // Spawn ember sparks along the active burn ring
        if (progress < 0.92) {
          for (let s = 0; s < 5; s++) {
            const angle = Math.random() * Math.PI * 2;
            const r = getBurnRadius(angle, baseRadius, elapsed * 0.02);
            embers.push({
              x: originX + Math.cos(angle) * r,
              y: originY + Math.sin(angle) * r,
              vx: (Math.random() - 0.5) * 1.6,
              vy: -Math.random() * 2.4 - 0.6,
              size: Math.random() * 2.6 + 1,
              life: 0,
              maxLife: 24 + Math.random() * 26,
              color: emberColors[Math.floor(Math.random() * emberColors.length)],
            });
          }
        }
      }
      ctx.restore();

      // 3. Draw floating ember particles
      for (let i = embers.length - 1; i >= 0; i--) {
        const p = embers[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.02;
        p.life++;
        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) {
          embers.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (progress < 1) {
        animId = requestAnimationFrame(render);
      } else {
        setFadingOut(true);
        setTimeout(() => {
          setFadingOut(false);
          onComplete();
        }, 250);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("click", handleClick);
    };
  }, [active, onComplete]);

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
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-amber-300/80 bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/20">
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          Click anywhere to accelerate burn
        </span>
        <button
          onClick={onComplete}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-200 bg-zinc-900/85 hover:bg-zinc-800 backdrop-blur-md px-3.5 py-2 rounded-full border border-zinc-700/60 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Skip
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
