"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function NetflixAbout() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRefs.current,
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      cardRefs.current.forEach((card) => {
        if (!card) return;
        const listener = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        };
        card.addEventListener("mousemove", listener);
        cleanups.push(() => card.removeEventListener("mousemove", listener));
      });
    }, sectionRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen w-full select-none flex-col justify-center overflow-hidden bg-[#050505] px-6 py-32 text-white md:px-12"
    >
      <div className="pointer-events-none absolute left-10 top-1/4 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-[500px] w-[500px] rounded-full bg-red-900/10 blur-[160px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-16">
        <div className="flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 rounded border border-red-600/40 bg-black/80 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white shadow-2xl backdrop-blur-2xl">
            <span className="h-2 w-2 animate-ping rounded-full bg-red-600" />
            <span className="font-bold text-red-500">EPISODE 01</span>
            <span className="text-white/40">|</span>
            <span>ABOUT THE ENGINEER</span>
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-white md:text-6xl">
            EPISODE SYNOPSIS <br />
            <span className="bg-gradient-to-r from-red-500 via-rose-600 to-red-700 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(229,9,20,0.4)]">
              ORIGIN &amp; VISION.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1 */}
          <div
            ref={addToRefs}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#141414]/90 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-red-600/60 md:col-span-7 md:p-12"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)",
              }}
            />
            <div className="pointer-events-none absolute right-0 top-0 p-8 font-mono text-7xl font-black text-white/5">
              01
            </div>

            <div className="relative z-10 space-y-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-red-500">
                Cast &amp; Background
              </h3>
              <p className="text-lg font-medium leading-relaxed text-white/90 md:text-xl">
                I am{" "}
                <span className="font-bold text-white drop-shadow">
                  {PROFILE.name}
                </span>
                , a B.Tech CSE (AI &amp; ML) engineer at SBBSU and Part-Time Web
                Developer &amp; Maintainer building production systems under{" "}
                <strong className="text-white">JBSI</strong>.
              </p>
              <p className="text-sm font-light leading-relaxed text-white/60 md:text-base">
                {PROFILE.bio}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 pt-8">
              <span className="rounded border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80">
                AI &amp; Agentic Systems
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80">
                Full-Stack Architecture
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80">
                Cloud &amp; Linux Hosting
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div
            ref={addToRefs}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#141414]/90 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-red-600/60 md:col-span-5 md:p-12"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)",
              }}
            />
            <div className="pointer-events-none absolute right-0 top-0 p-8 font-mono text-7xl font-black text-white/5">
              02
            </div>

            <div className="relative z-10 space-y-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-red-500">
                Milestones &amp; Accolades
              </h3>
              <ul className="space-y-3.5 text-sm font-light text-white/80">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-red-500">&#8250;</span>
                  <span>
                    Creator of <strong className="text-white">Curator AI</strong>{" "}
                    (Web &amp; CLI), <strong className="text-white">Foodzie.store</strong>, and{" "}
                    <strong className="text-white">Chat with PDF RAG</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-red-500">&#8250;</span>
                  <span>
                    Part-Time <strong className="text-white">Web Developer &amp; Maintainer</strong> managing PHP, MySQL, phpMyAdmin &amp; Plesk hosting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-red-500">&#8250;</span>
                  <span>
                    <strong className="text-white">AI &amp; ML (Dec 2025 – May 2026)</strong> and{" "}
                    <strong className="text-white">Cloud &amp; Linux (2026)</strong>{" "}
                    Trainee at O7 Services.
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 pt-6 font-mono text-xs text-white/40">
              // SEASON_01 HIGHLIGHTS
            </div>
          </div>

          {/* Card 3 */}
          <div
            ref={addToRefs}
            className="group relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#141414]/90 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-red-600/60 md:col-span-12 md:flex-row md:p-12"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)",
              }}
            />

            <div className="relative z-10 space-y-2 text-left">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-red-500">
                Production Tech Stack
              </h3>
              <p className="text-base font-semibold text-white md:text-lg">
                Equipped with industry-grade instruments for robust scaling.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3">
              {[
                "Python",
                "Next.js",
                "React",
                "FastAPI",
                "LangChain",
                "ChromaDB",
                "MySQL",
                "Docker",
                "Linux / Plesk",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white shadow-inner transition-all hover:scale-105 hover:border-red-600/40 hover:bg-red-600/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
