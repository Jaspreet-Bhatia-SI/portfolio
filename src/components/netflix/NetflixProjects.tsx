"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const projectsData = PROJECTS.map((p, idx) => ({
  title: p.title,
  category: p.category,
  description: p.description,
  tags: p.stack.slice(0, 4),
  match: `${99 - idx}%`,
  episode: `S01 E0${idx + 1}`,
  url: p.liveUrl || p.repoUrl,
}));

export default function NetflixProjects() {
  const containerRef = useRef<HTMLElement | null>(null);
  const folderBackRef = useRef<HTMLDivElement | null>(null);
  const folderFrontRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const mobileCardsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([folderBackRef.current, folderFrontRef.current], {
        xPercent: -50,
        yPercent: -50,
      });
      gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });

      const getGridPos = (index: number) => {
        let row = 0;
        let col = 0;
        if (index < 3) {
          row = 0;
          col = index;
        } else if (index === 3) {
          row = 1;
          col = 0;
        } else if (index === 4) {
          row = 1;
          col = 2;
        } else {
          row = 2;
          col = index - 5;
        }
        return { row, col };
      };

      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop, isMobile } = context.conditions ?? {};

          if (isDesktop) {
            let floatTween: gsap.core.Tween | undefined;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 50%",
                end: "bottom 50%",
                toggleActions: "play reverse play reverse",
                onEnter: () => floatTween?.kill(),
                onEnterBack: () => floatTween?.kill(),
                onLeave: () => floatTween?.kill(),
                onLeaveBack: () => floatTween?.kill(),
              },
              onComplete: () => {
                floatTween = gsap.to(cardsRef.current, {
                  y: "+=12",
                  rotation: "+=1",
                  duration: 3.5,
                  yoyo: true,
                  repeat: -1,
                  ease: "sine.inOut",
                  stagger: { amount: 1.5, from: "random" },
                });
              },
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 1.2,
              ease: "power3.inOut",
            });

            tl.to(
              cardsRef.current,
              {
                y: -140,
                scale: 0.9,
                zIndex: 70,
                duration: 0.6,
                stagger: 0.04,
                ease: "back.out(1.2)",
              },
              "-=0.6"
            );

            tl.to(
              cardsRef.current,
              {
                x: (i: number) => {
                  const w =
                    Math.max(
                      ...cardsRef.current.map((c) => c?.offsetWidth || 0)
                    ) || 360;
                  const gap = 40;
                  const { col } = getGridPos(i);
                  return (col - 1) * (w + gap);
                },
                y: (i: number) => {
                  const h =
                    Math.max(
                      ...cardsRef.current.map((c) => c?.offsetHeight || 0)
                    ) || 240;
                  const gap = 40;
                  const { row } = getGridPos(i);
                  return (row - 1) * (h + gap);
                },
                rotation: () => gsap.utils.random(-3, 3),
                scale: 1,
                duration: 1.4,
                stagger: { amount: 0.4, from: "center" },
                ease: "expo.out",
              },
              "-=0.2"
            );
          }

          if (isMobile) {
            const cardW = window.innerWidth * 0.8;
            const gap = 20;

            mobileCardsRef.current.forEach((card, i) => {
              if (!card) return;
              gsap.set(card, {
                x: -(i * (cardW + gap)),
                y: 0,
                scale: 0.4,
                opacity: 0,
                rotation: gsap.utils.random(-15, 15),
              });
            });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
              },
            });

            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 0.8,
              ease: "power3.inOut",
            });

            tl.to(
              mobileCardsRef.current,
              {
                y: -100,
                opacity: 1,
                scale: 0.85,
                duration: 0.6,
                stagger: 0.05,
                ease: "back.out(1.2)",
              },
              "-=0.4"
            );

            tl.to(
              mobileCardsRef.current,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: (i: number) => (i === 0 ? 1 : 0.92),
                opacity: (i: number) => (i === 0 ? 1 : 0.5),
                duration: 0.8,
                stagger: 0.08,
                ease: "expo.out",
                onComplete: () => {
                  if (mobileCarouselRef.current) {
                    mobileCarouselRef.current.style.overflowX = "auto";
                    mobileCarouselRef.current.style.pointerEvents = "auto";
                  }
                },
              },
              "-=0.2"
            );
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full select-none items-center justify-center overflow-x-clip bg-[#0b0b0b] py-24 font-sans text-white md:min-h-[160vh] md:py-40"
    >
      <div className="pointer-events-none absolute left-0 top-10 z-0 flex w-full items-start justify-center">
        <h1 className="whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tighter text-white/[0.03] sm:text-[17vw] md:text-[20vw]">
          ORIGINALS
        </h1>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[55vw] w-[55vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/15 blur-[160px]" />

      <div className="perspective-[2000px] relative z-10 mt-12 flex h-full w-full max-w-7xl items-center justify-center">
        <div className="transform-style-3d relative h-0 w-0">
          {/* Folder Back */}
          <div
            ref={folderBackRef}
            className="absolute flex aspect-video w-[85vw] max-w-[380px] items-center justify-center rounded-[24px] border border-red-600/40 bg-[#141414] shadow-[0_20px_50px_rgba(229,9,20,0.25)] md:w-[32vw]"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 h-8 w-32 rounded-t-xl border-t border-red-600/30 bg-[#1f1f1f]" />
            <div className="relative z-10 font-mono text-2xl font-black uppercase tracking-widest text-red-600 opacity-60">
              ARCHIVE_SLOTS
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projectsData.map((project, i) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="absolute hidden aspect-[16/10] w-[80vw] max-w-[380px] will-change-transform md:block md:w-[33vw]"
              style={{ zIndex: 10 + i }}
            >
              <div className="group relative z-10 flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-[#141414]/95 p-7 shadow-[0_25px_50px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.04] hover:border-red-600 hover:shadow-[0_35px_80px_rgba(229,9,20,0.35)]">
                <div className="flex items-center justify-between">
                  <span className="rounded border border-red-600/20 bg-red-600/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">
                    {project.episode}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-red-400">
                      {project.match} Match
                    </span>
                    <span className="border border-white/30 px-1 font-mono text-[10px] text-white/70">
                      HD
                    </span>
                  </div>
                </div>

                <div className="my-auto space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-red-500">
                    {project.title}
                  </h3>
                  <p className="line-clamp-2 text-xs font-light leading-relaxed text-white/70">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/70 transition-colors group-hover:border-red-600/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-red-600 transition-all group-hover:shadow-[0_0_15px_#E50914]" />
              </div>
            </a>
          ))}

          {/* Folder Front Flap */}
          <div
            ref={folderFrontRef}
            className="pointer-events-none absolute aspect-video w-[85vw] max-w-[380px] will-change-transform md:w-[32vw]"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 flex h-[85%] w-full flex-col justify-end rounded-b-[24px] rounded-t-md border-t border-red-600/40 bg-[#1c1c1c] p-6 shadow-[0_-5px_20px_rgba(0,0,0,0.8)]">
              <div className="mx-auto mb-2 h-1.5 w-20 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div
        ref={mobileCarouselRef}
        className="pointer-events-none absolute left-1/2 top-1/2 z-[75] flex h-auto w-screen -translate-x-1/2 -translate-y-1/2 snap-x snap-mandatory items-center gap-6 overflow-x-hidden px-[12.5vw] py-12 [-ms-overflow-style:none] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
      >
        {projectsData.map((project, i) => (
          <a
            key={`mob-${project.title}`}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            ref={(el) => {
              mobileCardsRef.current[i] = el;
            }}
            className="relative z-10 aspect-[16/11] w-[78vw] shrink-0 snap-center will-change-transform"
          >
            <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-[#141414] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between">
                <span className="rounded bg-red-600/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-red-500">
                  {project.episode}
                </span>
                <span className="font-mono text-xs font-bold text-red-400">
                  {project.match} Match
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white">
                  {project.title}
                </h3>
                <p className="line-clamp-2 text-xs font-light text-white/70">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 border-t border-white/10 pt-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
