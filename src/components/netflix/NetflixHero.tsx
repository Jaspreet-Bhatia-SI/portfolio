"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PROFILE } from "@/data/portfolio";

const developerRoles = [
  "FEATURE FILM // FULL-STACK ARCHITECT",
  "ORIGINAL SERIES // AI & ML SPECIALIST",
  "BLOCKBUSTER // AUTONOMOUS AI AGENTS",
  "ACCLAIMED // CLOUD & LINUX ENGINEER",
];

export default function NetflixHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    const headerEl = section.querySelector("header");

    if (headerEl) {
      tl.fromTo(headerEl, { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });
    }
    tl.fromTo(
      content.querySelectorAll(".hero-anim-item"),
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.12 },
      "-=0.7"
    ).fromTo(
      card,
      { scale: 0.75, opacity: 0, rotationY: 35, rotationX: -15 },
      {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        rotationX: 0,
        duration: 1.4,
        ease: "back.out(1.2)",
      },
      "-=0.9"
    );

    const xTilt = gsap.quickTo(card, "rotationY", {
      duration: 0.4,
      ease: "power3.out",
    });
    const yTilt = gsap.quickTo(card, "rotationX", {
      duration: 0.4,
      ease: "power3.out",
    });
    const glareX = gsap.quickTo(glareRef.current, "x", {
      duration: 0.3,
      ease: "power2.out",
    });
    const glareY = gsap.quickTo(glareRef.current, "y", {
      duration: 0.3,
      ease: "power2.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${
          y - 300
        }px, 0)`;
      }

      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 16;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 16;

      xTilt(rotateY);
      yTilt(rotateX);

      glareX(x - cardRect.left - cardRect.width / 2);
      glareY(y - cardRect.top - cardRect.height / 2);
    };

    const handleMouseEnter = () => {
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
      }
    };

    const handleMouseLeave = () => {
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
      }
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      tl.kill();
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full select-none flex-col justify-between overflow-hidden bg-[#050505] md:h-screen md:cursor-none"
    >
      <style>{`
        @keyframes netflixMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-netflix-marquee {
          display: flex;
          width: max-content;
          animation: netflixMarquee 35s linear infinite;
        }
      `}</style>

      {/* Background Gradient & Marquee */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-black/90 to-[#050505]">
        <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden opacity-10">
          <div className="animate-netflix-marquee flex whitespace-nowrap">
            {[...developerRoles, ...developerRoles].map((role, idx) => (
              <span
                key={idx}
                className="mx-8 text-[14vw] font-black uppercase tracking-tighter text-red-600"
              >
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mouse Tracking Spotlight Beam */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute left-0 top-0 z-10 h-[600px] w-[600px] rounded-full opacity-0 blur-[90px] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(229,9,20,0.35) 0%, rgba(229,9,20,0.1) 40%, transparent 70%)",
        }}
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 pb-12 pt-24 md:px-12"
      >
        {/* Top Cinematic Badge */}
        <div className="hero-anim-item flex w-full items-center justify-between pr-20 sm:pr-28">
          <div className="inline-flex items-center gap-2.5 rounded border border-red-600/40 bg-black/80 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white shadow-2xl backdrop-blur-2xl">
            <span className="h-2 w-2 animate-ping rounded-full bg-red-600" />
            <span className="font-bold tracking-wider text-red-500">
              NETFLIX DEVELOPER SERIES
            </span>
            <span className="text-white/40">|</span>
            <span className="text-white/80">SEASONS 2024 - 2026</span>
          </div>
          <div className="hidden items-center gap-2 font-mono text-xs tracking-wider text-white/50 lg:flex">
            <span className="rounded border border-white/20 bg-black/40 px-2 py-0.5">
              FULL-STACK 4K
            </span>
            <span className="rounded border border-white/20 bg-black/40 px-2 py-0.5">
              AI / ML ENGINEER
            </span>
          </div>
        </div>

        {/* Main Stage */}
        <div className="my-auto grid grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12">
          {/* Left Side */}
          <div className="flex flex-col items-start space-y-5 text-left lg:col-span-5">
            <div className="hero-anim-item flex items-center gap-3">
              <span className="animate-pulse rounded bg-red-600 px-2.5 py-0.5 text-xs font-black tracking-widest text-white shadow-[0_0_20px_rgba(229,9,20,0.8)]">
                TOP 1%
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                {PROFILE.role}
              </span>
            </div>

            <h1 className="hero-anim-item text-5xl font-black leading-[0.95] tracking-tighter text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] md:text-7xl">
              JASPREET <br />
              <span className="block text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-red-500 via-rose-600 to-red-700 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(220,38,38,0.5)]">
                JBSI.TECHNOLOGIES
              </span>
            </h1>

            <div className="hero-anim-item flex flex-wrap items-center gap-3 font-mono text-xs font-bold text-red-400">
              <span className="rounded border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-red-500">
                99.9% Uptime
              </span>
              <span className="text-white/40">&bull;</span>
              <span>Python &bull; Next.js &bull; FastAPI</span>
              <span className="text-white/40">&bull;</span>
              <span className="text-white/70">Linux &amp; Cloud</span>
            </div>

            <p className="hero-anim-item max-w-md text-sm font-light leading-relaxed text-white/80 drop-shadow md:text-base">
              {PROFILE.bio}
            </p>

            <div className="hero-anim-item flex items-center gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 rounded bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-black shadow-[0_10px_35px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105 hover:bg-red-600 hover:text-white active:scale-95"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                View Projects
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded border border-white/20 bg-neutral-900/80 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-neutral-800 active:scale-95"
              >
                <svg
                  className="h-4 w-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Contact Me
              </a>
            </div>
          </div>

          {/* Center: 3D Holographic Poster Card */}
          <div className="perspective-[1200px] flex justify-center lg:col-span-4">
            <div
              ref={cardRef}
              className="group relative transform-gpu transition-transform duration-100 ease-out will-change-transform"
            >
              <div className="animate-pulse absolute -inset-3 rounded-3xl bg-gradient-to-r from-red-600/70 via-rose-600/40 to-purple-600/20 opacity-90 blur-3xl duration-1000 group-hover:opacity-100" />

              <div className="relative w-[280px] overflow-hidden rounded-2xl border border-red-600/40 bg-[#141414]/90 p-3.5 shadow-[0_40px_80px_rgba(0,0,0,0.95)] backdrop-blur-2xl md:w-[320px]">
                <div
                  ref={glareRef}
                  className="pointer-events-none absolute inset-[-50%] z-40 h-[200%] w-[200%] transform-gpu bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                />

                <div className="absolute left-6 top-6 z-30 rounded bg-red-600 px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-white shadow-xl">
                  FEATURED DEV
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile-netflix.jpg"
                  alt="Jaspreet Bhatia Portrait"
                  className="h-[330px] w-full rounded-xl object-cover brightness-105 contrast-125 filter transition-transform duration-500 group-hover:scale-[1.02] md:h-[390px]"
                />
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="hero-anim-item flex flex-col items-start space-y-4 text-left lg:col-span-3 lg:items-end lg:text-right">
            <div className="max-w-xs rounded-xl border border-white/15 bg-black/80 p-5 shadow-2xl backdrop-blur-2xl">
              <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-red-500">
                Core Stack &amp; Roles
              </h3>
              <p className="text-xs font-light leading-relaxed text-white/80">
                B.Tech CSE (AI &amp; ML), Part-Time Web Developer &amp;
                Maintainer, Creator of Curator AI, Foodzie.store &amp; Chat with
                PDF RAG.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Ticker */}
        <div className="hero-anim-item flex items-center justify-between font-mono text-xs uppercase tracking-widest text-white/50">
          <span>ENGINEERED FOR SCALABILITY</span>
          <span>[ JBSI PORTFOLIO v2.6 ]</span>
        </div>
      </div>

      {/* Netflix Navbar */}
      <header className="pointer-events-auto absolute left-0 top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 pr-24 md:px-12 md:pr-32">
        <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-red-600 drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)]">
          JBSI
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
        </div>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-white/80 md:flex">
          <a href="#home" className="transition-colors hover:text-red-500">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-red-500">
            About
          </a>
          <a href="#expertise" className="transition-colors hover:text-red-500">
            Expertise
          </a>
          <a href="#skills" className="transition-colors hover:text-red-500">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-red-500">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-red-500">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded bg-red-600 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(229,9,20,0.6)] transition-all duration-300 hover:scale-105 hover:bg-red-700 active:scale-95"
        >
          Hire Me
        </a>
      </header>
    </section>
  );
}
