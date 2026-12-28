"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="py-16 sm:py-20 border-t border-zinc-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-zinc-900/80 border border-zinc-800/80 p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.25)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
                Let&apos;s Collaborate
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-50">
                Ready to build something impactful?
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
                I&apos;m open to full-time engineering roles, AI/ML collaborations,
                and high-impact product builds. Reach out directly anytime.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3.5 text-sm font-bold text-zinc-950 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center rounded-2xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/60 p-3.5 text-zinc-200 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-950/80 hover:bg-zinc-800 border border-zinc-800 px-4 py-3 text-xs font-mono uppercase tracking-wider text-zinc-200 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-950/80 hover:bg-zinc-800 border border-zinc-800 px-4 py-3 text-xs font-mono uppercase tracking-wider text-zinc-200 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <LinkedInIcon className="w-4 h-4 text-sky-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© 2026 {PROFILE.brand} Technologies · {PROFILE.name}</p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
