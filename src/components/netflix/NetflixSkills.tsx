"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "AI & Agentic Systems",
    desc: "Building autonomous RAG agents, vector embeddings, and LLM workflows with Groq, Ollama, and Hugging Face.",
    tag: "INTELLIGENCE",
    skills: ["LangChain", "ChromaDB", "Groq LLM", "Ollama", "RAG Pipelines"],
  },
  {
    title: "Frontend Engineering",
    desc: "Crafting responsive, animated user interfaces using Next.js, React, TypeScript, Tailwind CSS, and GSAP.",
    tag: "UI / INTERACTION",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
  },
  {
    title: "Backend & Databases",
    desc: "Architecting REST APIs, university exam portals, and relational database schemas across FastAPI, PHP, and MySQL.",
    tag: "ARCHITECTURE",
    skills: ["Python", "FastAPI", "PHP", "MySQL", "phpMyAdmin"],
  },
  {
    title: "Cloud, Linux & Hosting",
    desc: "Deploying and maintaining production web servers using Linux, NGINX, Plesk, Docker, and Vercel.",
    tag: "INFRASTRUCTURE",
    skills: ["Linux", "NGINX", "Plesk", "Docker", "Vercel"],
  },
  {
    title: "CLI & Media Tooling",
    desc: "Developing fast terminal CLIs, FFmpeg audio/video extraction pipelines, and multi-codec file compressors.",
    tag: "DEVELOPER TOOLS",
    skills: ["Node.js CLI", "Python CLI", "FFmpeg", "PyMuPDF", "Pillow"],
  },
  {
    title: "Agent Skills & Automation",
    desc: "Packaging reusable developer skills and workflows for document intelligence, APIs, and automated deployment.",
    tag: "AUTOMATION",
    skills: ["PDF RAG Skill", "Git Workflows", "REST APIs", "Streamlit", "CI/CD"],
  },
];

export default function NetflixSkills() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const bgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const textRefs = useRef<Array<HTMLHeadingElement | null>>([]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 769) return;
    const container = e.currentTarget;
    const center = container.scrollLeft + container.offsetWidth / 2;

    let activeIdx = 0;
    let minDiff = Infinity;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, {
          scale: i === activeIdx ? 1 : 0.9,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });

    bgRefs.current.forEach((bg, i) => {
      if (bg) {
        gsap.to(bg, {
          opacity: i === activeIdx ? 1 : 0,
          duration: 0.4,
          overwrite: "auto",
        });
      }
    });

    textRefs.current.forEach((txt, i) => {
      if (txt) {
        gsap.to(txt, {
          opacity: i === activeIdx ? 1 : 0,
          duration: 0.4,
          overwrite: "auto",
        });
      }
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const updateCards = (p: number) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;
            const radius = 1800;
            const angleSpread = 18;
            const angle = offset * angleSpread;
            const rad = (angle * Math.PI) / 180;

            const x = Math.sin(rad) * radius;
            const y = radius - Math.cos(rad) * radius;
            const z = -Math.abs(offset) * 50;
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x,
              y,
              z,
              scale,
              rotationZ: angle,
              rotationY: 0,
              opacity,
              zIndex,
            });
          });

          bgRefs.current.forEach((bg, i) => {
            if (!bg) return;
            const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
            gsap.set(bg, { opacity: itemOpacity });
            if (textRefs.current[i]) {
              gsap.set(textRefs.current[i], { opacity: itemOpacity });
            }
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=420%",
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (skillCategories.length - 1);
            updateCards(p);
          },
        });
      });

      mm.add("(max-width: 768px)", () => {
        cardsRef.current.forEach((card, i) => {
          if (card) {
            gsap.set(card, {
              clearProps: "x,y,z,rotation,scale,opacity,position",
            });
            gsap.set(card, { scale: i === 0 ? 1 : 0.9 });
          }
        });

        bgRefs.current.forEach((bg, i) => {
          if (bg) gsap.set(bg, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
        });

        textRefs.current.forEach((txt, i) => {
          if (txt) {
            gsap.set(txt, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative flex h-screen w-full select-none items-center justify-center overflow-hidden bg-[#0b0b0b] text-white md:[perspective:1000px]"
    >
      {skillCategories.map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            bgRefs.current[i] = el;
          }}
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-black via-[#140203] to-black opacity-0"
        />
      ))}

      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        {skillCategories.map((_, i) => (
          <h1
            key={`text-${i}`}
            ref={(el) => {
              textRefs.current[i] = el;
            }}
            className="absolute text-[22vw] font-black uppercase leading-none tracking-tighter text-transparent mix-blend-overlay md:text-[18vw]"
            style={{
              WebkitTextStroke: `2px ${
                i % 2 === 0 ? "rgba(229,9,20,0.3)" : "rgba(255,255,255,0.15)"
              }`,
              opacity: 0,
            }}
          >
            SKILLS
          </h1>
        ))}
      </div>

      <div
        className="relative z-10 flex h-full w-full touch-pan-x snap-x snap-mandatory items-center gap-4 overflow-x-auto overflow-y-hidden px-[10vw] [-ms-overflow-style:none] [scrollbar-width:none] md:items-center md:justify-center md:gap-0 md:overflow-visible md:px-0 md:[transform-style:preserve-3d] [&::-webkit-scrollbar]:hidden"
        onScroll={handleScroll}
      >
        {skillCategories.map((category, i) => (
          <div
            key={category.title}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="group relative flex h-[460px] w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[32px] border border-white/15 bg-[#141414]/95 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-colors duration-500 hover:border-red-600/80 sm:w-[360px] md:absolute md:h-[540px] md:w-[440px] md:p-10"
          >
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-red-600/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded border border-red-600/20 bg-red-600/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">
                {category.tag}
              </span>
              <span className="font-mono text-xs text-white/40">
                [ 0{i + 1} / 06 ]
              </span>
            </div>

            <div className="relative z-10 my-auto space-y-4">
              <h3 className="text-3xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-red-500 md:text-4xl">
                {category.title}
              </h3>
              <p className="text-sm font-light leading-relaxed text-white/70 md:text-base">
                {category.desc}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white/80 transition-colors group-hover:border-red-600/30"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-red-600 transition-all group-hover:shadow-[0_0_15px_#E50914]" />
          </div>
        ))}
      </div>
    </section>
  );
}
