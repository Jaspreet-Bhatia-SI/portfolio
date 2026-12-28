"use client";

import React from "react";
import { Flame, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onReplayBurn: () => void;
}

export default function Navbar({ onReplayBurn }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/70 bg-zinc-950/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 group transition-all duration-200 hover:scale-[1.02]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-black tracking-tight text-zinc-950 shadow-md">
            {PROFILE.brand}
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-bold tracking-tight text-zinc-100 leading-none">
              {PROFILE.name}
            </p>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              AI &amp; Cloud Engineer
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <a href="#projects" className="hover:text-zinc-100 transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-zinc-100 transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-zinc-100 transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-zinc-100 transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onReplayBurn}
            title="Replay Paper Burn Intro"
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 px-3 py-2 text-xs font-mono text-amber-400 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Flame className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Paper Burn</span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 px-3.5 py-2 text-xs font-bold tracking-tight transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Hire / Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
