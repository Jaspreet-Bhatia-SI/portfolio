"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Layers,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { Project } from "@/data/portfolio";

interface ProjectPortalModalProps {
  project: Project | null;
  originRect: { top: number; left: number; width: number; height: number } | null;
  onClose: () => void;
}

export default function ProjectPortalModal({
  project,
  originRect,
  onClose,
}: ProjectPortalModalProps) {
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

  // Compute initial transform origin from the clicked card's viewport coordinates
  const getInitialTransform = () => {
    if (!originRect || typeof window === "undefined") {
      return { scale: 0.2, x: 0, y: 0, borderRadius: "9999px", opacity: 0 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardCenterX = originRect.left + originRect.width / 2;
    const cardCenterY = originRect.top + originRect.height / 2;
    return {
      x: cardCenterX - vw / 2,
      y: cardCenterY - vh / 2,
      scale: Math.max(0.15, Math.min(originRect.width / vw, 0.45)),
      borderRadius: "48px",
      opacity: 0.2,
    };
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="portal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-zinc-950/85 backdrop-blur-xl"
        >
          {/* Expanding Portal Vortex Ring */}
          <motion.div
            initial={{ scale: 0.1, opacity: 0.9 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ scale: 0.2, opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed w-[420px] h-[420px] rounded-full border-2"
            style={{
              borderColor: project.accent,
              boxShadow: `0 0 80px 20px ${project.accentGlow}, inset 0 0 60px ${project.accentGlow}`,
            }}
          />

          {/* Portal Zoom Container */}
          <motion.div
            key={project.id}
            initial={getInitialTransform()}
            animate={{
              x: 0,
              y: 0,
              scale: 1,
              borderRadius: "28px",
              opacity: 1,
            }}
            exit={getInitialTransform()}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 26,
              mass: 0.85,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-900/95 border border-zinc-800/80 shadow-[0_24px_80px_rgba(0,0,0,0.65)] p-6 sm:p-8 md:p-10"
          >
            {/* Ambient Portal Glow */}
            <div
              className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl opacity-35"
              style={{ background: project.accent }}
            />

            {/* Header */}
            <div className="relative flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-zinc-800/80">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold"
                    style={{
                      backgroundColor: `${project.accent}18`,
                      color: project.accent,
                      border: `1px solid ${project.accent}40`,
                    }}
                  >
                    <Sparkles className="w-3 h-3" />
                    {project.category}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider ${
                      project.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-zinc-50">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
                  {project.tagline}
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close project portal"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-300 text-xs font-mono uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Exit Portal</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
              {/* Left 2 Columns: Overview + Architecture */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Overview
                  </h3>
                  <p className="text-zinc-200 leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    <Layers className="w-3.5 h-3.5" style={{ color: project.accent }} />
                    System Architecture
                  </h3>
                  <ul className="space-y-2.5">
                    {project.architecture.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-2xl bg-zinc-950/60 border border-zinc-800/60 text-sm text-zinc-300"
                      >
                        <span
                          className="mt-1 w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: project.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Stack, Highlights, Links */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-xl bg-zinc-800/70 border border-zinc-700/50 text-xs font-mono text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {project.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: project.accent }}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl font-semibold text-sm text-zinc-950 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ backgroundColor: project.accent }}
                    >
                      <span>Launch Live App</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl font-semibold text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700/60 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View Source on GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
