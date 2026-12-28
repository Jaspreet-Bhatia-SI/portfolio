"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import PhotoDustPortrait from "@/components/PhotoDustPortrait";
import SilkHeroWrapper from "@/components/SilkHeroWrapper";
import FollowText from "@/components/FollowText";
import { PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <SilkHeroWrapper>
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-1.5 text-xs font-mono text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to AI &amp; Full-Stack Roles
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 px-3.5 py-1.5 text-xs font-mono text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-50 leading-[1.06]">
              <FollowText text="Building " />
              <FollowText
                text="autonomous AI"
                letterClassName="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent"
              />
              <FollowText text=" & scalable cloud products." />
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              Hey, I&apos;m <strong className="text-zinc-100">{PROFILE.name}</strong> ({PROFILE.brand}) —{" "}
              {PROFILE.education}. {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-zinc-950 shadow-[0_8px_30px_rgba(245,158,11,0.22)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Project Portals</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <LinkedInIcon className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Profile Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-3xl bg-zinc-900/75 border border-zinc-800/80 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.25)] backdrop-blur-md">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl bg-[#09090d]">
                <PhotoDustPortrait
                  src="/profile-cutout.png"
                  alt="Jaspreet Bhatia"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-amber-300">
                      Founder @ JBSI
                    </p>
                    <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                  </div>
                  <span className="rounded-xl bg-zinc-950/70 backdrop-blur-md border border-zinc-700/60 px-2.5 py-1 text-[11px] font-mono text-zinc-200">
                    28+ Repos
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 py-2.5 px-2">
                  <p className="text-lg font-black text-zinc-100">6+</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Flagships
                  </p>
                </div>
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 py-2.5 px-2">
                  <p className="text-lg font-black text-amber-400">AI/ML</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Focus
                  </p>
                </div>
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 py-2.5 px-2">
                  <p className="text-lg font-black text-emerald-400">Cloud</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Deploy
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </SilkHeroWrapper>
  );
}
