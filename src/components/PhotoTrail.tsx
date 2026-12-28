"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

export interface PhotoTrailProps {
  enabled?: boolean;
}

type TrailCard =
  | {
      kind: "photo";
      src: string;
      alt: string;
      label: string;
    }
  | {
      kind: "project";
      title: string;
      subtitle: string;
      accent: string;
      badge: string;
    };

interface DroppedItem {
  id: number;
  x: number;
  y: number;
  tilt: number;
  card: TrailCard;
}

const TRAIL_CARDS: TrailCard[] = [
  {
    kind: "photo",
    src: "/profile.jpg",
    alt: "Jaspreet Bhatia",
    label: "JBSI",
  },
  {
    kind: "project",
    title: "Curator AI",
    subtitle: "Multi-Agent RAG",
    accent: "from-amber-500/25 via-orange-500/15 to-zinc-950",
    badge: "AI AGENT",
  },
  {
    kind: "photo",
    src: "/profile-cutout.png",
    alt: "Jaspreet Bhatia cutout",
    label: "BUILDER",
  },
  {
    kind: "project",
    title: "Foodzie",
    subtitle: "Smart Culinary OS",
    accent: "from-orange-500/25 via-amber-500/15 to-zinc-950",
    badge: "FULL-STACK",
  },
  {
    kind: "project",
    title: "File Compressor",
    subtitle: "Huffman Engine",
    accent: "from-amber-400/20 via-yellow-500/10 to-zinc-950",
    badge: "SYSTEMS",
  },
  {
    kind: "project",
    title: "Chat with PDF",
    subtitle: "ChromaDB + LLM",
    accent: "from-rose-500/20 via-amber-500/15 to-zinc-950",
    badge: "VECTOR RAG",
  },
];

const DISTANCE_THRESHOLD = 100;
const LIFETIME_MS = 850;
const MAX_ITEMS = 7;
const SCROLL_ACTIVATION_Y = 160;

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

function subscribeScrollPastIntro(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollPastIntroSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.scrollY > SCROLL_ACTIVATION_Y;
}

function getFalseSnapshot(): boolean {
  return false;
}

export default function PhotoTrail({ enabled }: PhotoTrailProps) {
  const canAnimate = useSyncExternalStore(
    subscribeCapability,
    getCanAnimateSnapshot,
    getFalseSnapshot
  );

  const scrolledPastIntro = useSyncExternalStore(
    subscribeScrollPastIntro,
    getScrollPastIntroSnapshot,
    getFalseSnapshot
  );

  const isActive = canAnimate && (enabled !== undefined ? enabled : scrolledPastIntro);

  const [items, setItems] = useState<DroppedItem[]>([]);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const nextIdRef = useRef<number>(1);
  const cardIndexRef = useRef<number>(0);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!isActive) {
      lastPosRef.current = null;
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      if (!lastPosRef.current) {
        lastPosRef.current = { x, y };
        return;
      }

      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      if (Math.hypot(dx, dy) < DISTANCE_THRESHOLD) {
        return;
      }

      lastPosRef.current = { x, y };

      const id = nextIdRef.current++;
      const card = TRAIL_CARDS[cardIndexRef.current % TRAIL_CARDS.length];
      cardIndexRef.current++;
      const tilt = ((id * 37) % 21) - 10;

      setItems((prev) => {
        const next = [...prev, { id, x, y, tilt, card }];
        return next.length > MAX_ITEMS ? next.slice(next.length - MAX_ITEMS) : next;
      });

      const timerId = window.setTimeout(() => {
        timersRef.current.delete(timerId);
        setItems((prev) => prev.filter((item) => item.id !== id));
      }, LIFETIME_MS);

      timersRef.current.add(timerId);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const timers = timersRef.current;
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, [isActive]);

  if (!isActive && items.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
    >
      <style>{`
        @keyframes jbsiPhotoTrailFade {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.72) rotate(var(--trail-tilt));
          }
          16% {
            opacity: 0.96;
            transform: translate(-50%, -50%) scale(1) rotate(var(--trail-tilt));
          }
          100% {
            opacity: 0;
            transform: translate(-50%, calc(-50% + 14px)) scale(0.66) rotate(var(--trail-tilt));
          }
        }
      `}</style>

      {items.map((item) => (
        <div
          key={item.id}
          className="absolute w-24 h-28 rounded-2xl border border-amber-500/30 bg-zinc-950/95 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_18px_rgba(245,158,11,0.12)] overflow-hidden will-change-transform"
          style={
            {
              left: `${item.x}px`,
              top: `${item.y}px`,
              "--trail-tilt": `${item.tilt}deg`,
              animation: `jbsiPhotoTrailFade ${LIFETIME_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`,
            } as React.CSSProperties
          }
        >
          {item.card.kind === "photo" ? (
            <div className="relative w-full h-full bg-zinc-900">
              <Image
                src={item.card.src}
                alt={item.card.alt}
                fill
                sizes="96px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent px-2 py-1">
                <span className="block text-[9px] font-mono tracking-wider text-amber-300">
                  {item.card.label}
                </span>
              </div>
            </div>
          ) : (
            <div
              className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${item.card.accent} p-2.5`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-mono font-semibold tracking-widest text-amber-400">
                  JBSI
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              </div>

              <div className="space-y-1">
                <span className="inline-block rounded bg-amber-500/15 border border-amber-500/25 px-1.5 py-0.5 text-[7px] font-mono text-amber-300">
                  {item.card.badge}
                </span>
                <p className="text-[11px] font-bold leading-tight text-zinc-100">
                  {item.card.title}
                </p>
                <p className="text-[9px] leading-tight text-zinc-400">
                  {item.card.subtitle}
                </p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
