"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, CheckCircle2, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectPortalModalProps {
  project: Project | null;
  originRect: { top: number; left: number; width: number; height: number } | null;
  onClose: () => void;
}

/**
 * Newspaper Cutout Unfold Modal:
 * Animates clip-path from the clicked card's bounding box to full screen
 * with a subtle folded-paper shadow, and closes cleanly back to the card.
 */
export default function ProjectPortalModal({
  project,
  originRect,
  onClose,
}: ProjectPortalModalProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const getClipPathFromRect = () => {
    if (reducedMotion || !originRect || typeof window === "undefined") {
      return "inset(0% 0% 0% 0%)";
    }
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const topPct = Math.max(0, Math.min(95, (originRect.top / vh) * 100));
    const leftPct = Math.max(0, Math.min(95, (originRect.left / vw) * 100));
    const rightPct = Math.max(0, Math.min(95, ((vw - (originRect.left + originRect.width)) / vw) * 100));
    const bottomPct = Math.max(0, Math.min(95, ((vh - (originRect.top + originRect.height)) / vh) * 100));
    return `inset(${topPct.toFixed(2)}% ${rightPct.toFixed(2)}% ${bottomPct.toFixed(2)}% ${leftPct.toFixed(2)}%)`;
  };

  const closedClip = getClipPathFromRect();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="cutout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1612]/70 p-3 sm:p-6 backdrop-blur-xs"
        >
          {/* Newspaper Cutout Unfold Container */}
          <motion.div
            key={project.id}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: closedClip, opacity: 0.85, scale: 0.985 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: closedClip, opacity: 0.4, scale: 0.985 }
            }
            transition={{
              duration: reducedMotion ? 0.16 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="newsprint-canvas relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#1a1612] p-6 sm:p-8 text-[#1a1612] shadow-[0_24px_70px_rgba(26,22,18,0.52),inset_0_0_40px_rgba(120,88,46,0.22)]"
          >
            <div className="newsprint-grain pointer-events-none absolute inset-0" />

            {/* Header */}
            <div className="news-rule-b relative flex flex-wrap items-start justify-between gap-4 pb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1612]/70">
                  {project.category} &middot; {project.status}
                </p>
                <h2
                  className="mt-1 text-3xl font-black uppercase leading-tight text-[#1a1612] sm:text-4xl"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-base italic text-[#1a1612]/80">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="border border-[#1a1612] bg-[#efe6d5] p-2 text-[#1a1612] transition hover:bg-[#1a1612] hover:text-[#efe6d5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="relative mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-6 md:pr-6 md:news-rule-r space-y-4">
                <div>
                  <h3
                    className="news-rule-b pb-1 text-lg font-bold uppercase"
                    style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                  >
                    Case Overview
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.55] text-[#1a1612]">
                    {project.description}
                  </p>
                </div>

                <div className="news-rule-t pt-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
                    Tech Stack
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#1a1612]">
                    {project.stack.join("  ·  ")}
                  </p>
                </div>
              </div>

              <div className="md:col-span-6 space-y-4">
                <div>
                  <h3
                    className="news-rule-b flex items-center gap-2 pb-1 text-lg font-bold uppercase"
                    style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                  >
                    <Layers className="h-4 w-4" />
                    <span>Architecture</span>
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[15px] leading-[1.5] text-[#1a1612]">
                    {project.architecture.map((item) => (
                      <li key={item} className="news-rule-b pb-2 last:border-b-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3
                    className="news-rule-b flex items-center gap-2 pb-1 text-lg font-bold uppercase"
                    style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Highlights</span>
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-[15px] leading-[1.5] text-[#1a1612]">
                    {project.highlights.map((hl) => (
                      <li key={hl}>&rarr; {hl}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="news-rule-t relative mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
              <div className="flex flex-wrap gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#1a1612] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#efe6d5] hover:opacity-85"
                  >
                    <span>Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#1a1612] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1a1612] hover:bg-[#1a1612] hover:text-[#efe6d5]"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold uppercase tracking-widest text-[#1a1612]/70 hover:text-[#1a1612] cursor-pointer"
              >
                Close Cutout [ESC]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
