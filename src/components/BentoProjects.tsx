"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Orbit } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";

interface BentoProjectsProps {
  onSelectProject: (
    project: Project,
    rect: { top: number; left: number; width: number; height: number }
  ) => void;
}

const CATEGORIES = ["All", "AI & ML", "Full-Stack", "CLI & Tools"] as const;

export default function BentoProjects({ onSelectProject }: BentoProjectsProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCardClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    project: Project
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onSelectProject(project, {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });
  };

  return (
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Filter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-amber-400">
              <Orbit className="w-3.5 h-3.5" />
              Interactive Project Portals
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-50">
              Selected Engineering Work
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl">
              Click any project card to trigger a <span className="text-zinc-200 font-medium">Portal Zoom</span> into its architecture, stack, and live links.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                    isActive
                      ? "bg-zinc-100 text-zinc-950 font-bold shadow-sm"
                      : "bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, index) => {
            const isFeatured = project.featured && activeCategory === "All";
            return (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={(e) => handleCardClick(e, project)}
                className={`group relative text-left rounded-3xl bg-zinc-900/75 border border-zinc-800/80 p-6 sm:p-7 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:border-zinc-700 ${
                  isFeatured && index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                {/* Portal Hover Ring Glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-300"
                  style={{ background: project.accent }}
                />

                {/* Top Meta */}
                <div className="relative flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-semibold"
                      style={{
                        backgroundColor: `${project.accent}18`,
                        color: project.accent,
                        border: `1px solid ${project.accent}35`,
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {project.status}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400 group-hover:text-zinc-100 transition-colors">
                    Portal
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="relative space-y-2 mb-6">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-50 group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                {/* Stack Pills */}
                <div className="relative flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-zinc-950/80 border border-zinc-800/80 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="px-2.5 py-1 rounded-lg bg-zinc-950/60 text-[11px] font-mono text-zinc-500">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Bottom Portal Accent Line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
                  }}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
