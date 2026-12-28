"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const expertiseData = [
  {
    number: "01",
    title: "AI & Agentic Systems",
    text: "Building autonomous RAG agents, ChromaDB vector pipelines, Groq/Ollama inference engines, and custom CLI/web AI tools.",
    tag: "INTELLIGENCE & RAG",
    gradient: "from-[#1f0a0c] via-[#121212] to-[#0a0a0a]",
  },
  {
    number: "02",
    title: "Full-Stack Web Engineering",
    text: "Crafting responsive, high-fidelity web platforms with Next.js, React, TypeScript, Tailwind CSS, FastAPI, PHP, and MySQL.",
    tag: "FRONTEND & BACKEND",
    gradient: "from-[#1a0809] via-[#111111] to-[#090909]",
  },
  {
    number: "03",
    title: "Cloud, Linux & Web Hosting",
    text: "Deploying and maintaining production web servers using Linux, NGINX, Plesk, phpMyAdmin, Docker, and Vercel.",
    tag: "DEVOPS & INFRASTRUCTURE",
    gradient: "from-[#220a0d] via-[#131313] to-[#0a0a0a]",
  },
  {
    number: "04",
    title: "CLI & Developer Tooling",
    text: "Engineering fast terminal CLIs, FFmpeg media processing pipelines, and multi-codec file compression utilities.",
    tag: "SYSTEMS & TOOLING",
    gradient: "from-[#1d090b] via-[#101010] to-[#080808]",
  },
];

export default function NetflixExpertise() {
  const containerRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;

        gsap.to(card, {
          scale: 0.92 - index * 0.025,
          y: -15 - index * 8,
          filter: "blur(6px)",
          opacity: 0.4,
          scrollTrigger: {
            trigger: card,
            start: `top ${90 + index * 20}px`,
            end: "bottom top",
            scrub: true,
          },
        });
      });

      cards.forEach((card) => {
        if (!card) return;
        const listener = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        };
        card.addEventListener("mousemove", listener);
        cleanups.push(() => card.removeEventListener("mousemove", listener));
      });
    }, containerRef);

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
      id="expertise"
      ref={containerRef}
      className="relative w-full select-none overflow-hidden bg-[#050505] px-6 py-20 text-white md:px-12"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-12">
        <div className="flex flex-col justify-between gap-6 pb-2 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded border border-red-600/40 bg-black/80 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white shadow-xl backdrop-blur-xl">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-600" />
              <span className="font-bold text-red-500">EPISODE 02</span>
              <span className="text-white/40">|</span>
              <span>CORE COMPETENCIES</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
              DIRECTOR&apos;S CUT <br />
              <span className="bg-gradient-to-r from-red-500 via-rose-600 to-red-700 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(229,9,20,0.35)]">
                TECHNICAL CAPABILITIES.
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-xs font-light leading-relaxed text-white/60 md:text-sm">
            Merging full-stack engineering, Linux infrastructure, and AI
            integrations into production-ready platforms.
          </p>
        </div>

        <div className="relative flex flex-col gap-8 pb-20">
          {expertiseData.map((item, index) => (
            <div
              key={item.number}
              ref={addToRefs}
              className={`sticky group flex min-h-[230px] w-full transform-gpu flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.gradient} p-6 shadow-[0_20px_45px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all hover:border-red-600/50 md:min-h-[250px] md:p-8`}
              style={{
                zIndex: index + 1,
                top: `${95 + index * 16}px`,
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.18), transparent 70%)",
                }}
              />

              <div className="absolute left-1/2 top-0 z-10 h-[2px] w-28 -translate-x-1/2 bg-gradient-to-r from-transparent via-red-600 to-transparent" />

              <div className="relative z-10 mb-4 flex w-full items-center justify-between">
                <span className="rounded border border-red-600/25 bg-red-600/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">
                  {item.tag}
                </span>
                <span className="font-mono text-2xl font-black text-white/20 md:text-3xl">
                  {item.number}
                </span>
              </div>

              <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-black leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-red-500 md:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-xs font-light leading-relaxed text-white/70 md:text-sm">
                    {item.text}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 z-10 h-1.5 w-1.5 rounded-full bg-red-600 transition-all group-hover:shadow-[0_0_10px_#E50914]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
