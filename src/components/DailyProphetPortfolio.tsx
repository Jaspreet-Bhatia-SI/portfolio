"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
} from "lucide-react";
import {
  AGENT_SKILLS,
  CERTIFICATES,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
} from "@/data/portfolio";
import PaperBurnIntro from "@/components/PaperBurnIntro";
import ProjectPortalModal from "@/components/ProjectPortalModal";

const EDITIONS = [
  { id: "edition-01", label: "01 Cover" },
  { id: "edition-02", label: "02 About Me" },
  { id: "edition-03", label: "03 Curator AI" },
  { id: "edition-04", label: "04 Foodzie" },
  { id: "edition-05", label: "05 PDF RAG" },
  { id: "edition-06", label: "06 Compressor" },
  { id: "edition-07", label: "07 JBSI Prints" },
  { id: "edition-08", label: "08 ML Universe" },
  { id: "edition-09", label: "09 Skills" },
  { id: "edition-10", label: "10 Education" },
  { id: "edition-11", label: "11 Services" },
  { id: "edition-12", label: "12 Contact" },
];

const PROJECT_NAV_ITEMS = PROJECTS.map((project, idx) => ({
  id: `edition-${String(idx + 3).padStart(2, "0")}`,
  label: `${String(idx + 3).padStart(2, "0")} ${project.title}`,
}));

function EditorialMasthead({
  volText,
  editionLabel,
  rightText,
  onNavigate,
}: {
  volText: string;
  editionLabel: string;
  rightText: string;
  onNavigate?: (id: string) => void;
}) {
  const [projectsOpen, setProjectsOpen] = useState(false);

  return (
    <header className="news-rule-b relative z-30 pb-2">
      <div className="news-rule-b grid grid-cols-12 items-center gap-3 pb-1.5">
        <div className="col-span-3 hidden sm:block text-left text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/80">
          JBSI &mdash; VERIFIED DISPATCH
        </div>

        <div className="col-span-12 sm:col-span-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#1a1612]/75">
            The
          </p>
          <h1
            className="text-3xl leading-[0.9] tracking-tight text-[#1a1612] sm:text-5xl"
            style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
          >
            DAILY{" "}
            <span
              className="font-normal"
              style={{ fontFamily: "var(--font-blackletter), Georgia, serif" }}
            >
              Prophet
            </span>
          </h1>
          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#1a1612]/75">
            The Tech World&apos;s Beguiling Broadsheet of Choice
          </p>
        </div>

        <div className="col-span-3 hidden sm:block text-right text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/80">
          {rightText}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/80">
        <span>{volText}</span>

        {onNavigate && (
          <nav
            aria-label="Masthead section navigation"
            className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a1612]"
          >
            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-02");
              }}
              className="cursor-pointer hover:underline"
            >
              About
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProjectsOpen((prev) => !prev)}
                aria-expanded={projectsOpen}
                className="inline-flex cursor-pointer items-center gap-0.5 hover:underline"
              >
                <span>Projects</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${
                    projectsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {projectsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProjectsOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute left-1/2 top-full z-50 mt-1.5 min-w-[210px] -translate-x-1/2 border border-[#1a1612]/40 bg-[#efe6d5] py-1 shadow-md">
                    {PROJECT_NAV_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setProjectsOpen(false);
                          onNavigate(item.id);
                        }}
                        className="block w-full cursor-pointer whitespace-nowrap px-3 py-1.5 text-left text-[11px] font-bold uppercase tracking-[0.14em] text-[#1a1612] hover:bg-[#1a1612] hover:text-[#efe6d5]"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-09");
              }}
              className="cursor-pointer hover:underline"
            >
              Skills
            </button>

            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-10");
              }}
              className="cursor-pointer hover:underline"
            >
              Experience
            </button>

            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-10");
              }}
              className="cursor-pointer hover:underline"
            >
              Education
            </button>

            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-11");
              }}
              className="cursor-pointer hover:underline"
            >
              Freelance
            </button>

            <button
              type="button"
              onClick={() => {
                setProjectsOpen(false);
                onNavigate("edition-12");
              }}
              className="cursor-pointer hover:underline"
            >
              Contact
            </button>
          </nav>
        )}

        <span className="hidden md:inline">&bull; {editionLabel} &bull;</span>
      </div>
    </header>
  );
}

function ProjectEditorialSection({
  project,
  index,
  onOpenModal,
  onNavigate,
}: {
  project: Project;
  index: number;
  onOpenModal: (
    project: Project,
    rect: { top: number; left: number; width: number; height: number }
  ) => void;
  onNavigate: (id: string) => void;
}) {
  const num = String(index + 1).padStart(2, "0");
  const sectionId = `edition-${String(index + 3).padStart(2, "0")}`;

  return (
    <section id={sectionId} className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
      <EditorialMasthead
        volText={`PROJECT #${num} / 06`}
        editionLabel={`PROJECT PAGE • ${project.category.toUpperCase()}`}
        rightText={`STATUS: ${project.status.toUpperCase()}`}
        onNavigate={onNavigate}
      />

      <div className="news-rule-b py-4 text-center">
        <h2
          className="text-3xl font-black uppercase leading-[1.02] tracking-tight text-[#1a1612] sm:text-5xl lg:text-[56px]"
          style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
        >
          {project.title}
        </h2>
        <p className="mt-1.5 text-base italic text-[#1a1612]/80 sm:text-lg">
          {project.tagline}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Left: The Brief */}
        <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
          <div>
            <h3
              className="news-rule-b pb-1.5 text-xl font-bold uppercase tracking-wide text-[#1a1612]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              Mission Brief
            </h3>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
              <span className="editorial-dropcap">{project.description.charAt(0)}</span>
              {project.description.slice(1)}
            </p>
          </div>

          <div className="news-rule-t mt-5 pt-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
              Technology Stack
            </p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#1a1612]">
              {project.stack.join("  ·  ")}
            </p>
          </div>
        </div>

        {/* Center: Architecture */}
        <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
          <div>
            <h3
              className="news-rule-b pb-1.5 text-xl font-bold uppercase tracking-wide text-[#1a1612]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              Architecture &amp; Execution
            </h3>
            <ul className="mt-3 space-y-3 text-[16px] leading-[1.55] text-[#1a1612]">
              {project.architecture.map((item) => (
                <li key={item} className="news-rule-b pb-2.5 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="news-rule-t mt-5 pt-3 text-sm italic text-[#1a1612]/80">
            Executed autonomously across Web &amp; CLI with zero-latency precision.
          </p>
        </div>

        {/* Right: Highlights & Verified Links */}
        <div className="flex flex-col justify-between md:col-span-4">
          <div>
            <h3
              className="news-rule-b pb-1.5 text-xl font-bold uppercase tracking-wide text-[#1a1612]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              Key Capabilities
            </h3>
            <ul className="mt-3 space-y-2.5 text-[16px] leading-[1.55] text-[#1a1612]">
              {project.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2">
                  <span className="font-bold">&rarr;</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="news-rule-t mt-5 space-y-2.5 pt-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
              Verified Dispatches
            </p>
            <button
              type="button"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onOpenModal(project, { top: r.top, left: r.left, width: r.width, height: r.height });
              }}
              className="news-rule-b flex w-full items-center justify-between py-1.5 text-[15px] font-bold text-[#1a1612] hover:opacity-65 cursor-pointer"
            >
              <span>Unfold Case-Study Cutout</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="news-rule-b flex items-center justify-between py-1.5 text-[15px] font-bold text-[#1a1612] hover:opacity-65"
              >
                <span>Live Website ({project.liveUrl.replace("https://", "")})</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="news-rule-b flex items-center justify-between py-1.5 text-[15px] font-bold text-[#1a1612] hover:opacity-65"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DailyProphetPortfolio() {
  const [activeId, setActiveId] = useState("edition-01");
  const [introDone, setIntroDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    contact: "",
    serviceType: "6-Week Training Project & Synopsis",
    details: "",
  });
  const [serviceSubmitted, setServiceSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    for (const ed of EDITIONS) {
      const el = document.getElementById(ed.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenProjectModal = (
    project: Project,
    rect: { top: number; left: number; width: number; height: number }
  ) => {
    setOriginRect(rect);
    setSelectedProject(project);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Commission] ${serviceForm.serviceType} — ${serviceForm.name || "New Inquiry"}`);
    const body = encodeURIComponent(
      `Name: ${serviceForm.name}\n` +
      `Email / Phone: ${serviceForm.contact}\n` +
      `Service Needed: ${serviceForm.serviceType}\n\n` +
      `Project Details:\n${serviceForm.details}`
    );
    setServiceSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const renderEdition = (index: number): React.ReactNode => {
    if (index === 0) {
      return (
        <section id="edition-01" className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-6 sm:px-8 sm:py-8">
        <EditorialMasthead
          volText="VOL. XIV NO. 317"
          editionLabel="PORTFOLIO EDITION"
          rightText="REWARD: HIRE READY"
          onNavigate={scrollToSection}
        />

          <div className="news-rule-b py-3 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[0.98] tracking-tight text-[#1a1612] sm:text-5xl lg:text-[64px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              MOST WANTED: JASPREET BHATIA
            </h2>
            <p className="mt-1 text-sm italic text-[#1a1612]/80 sm:text-lg">
              Full Stack AI Engineer &middot; Autonomous Agents, Zero Latency, and Unlawful Speed
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* LEFT COLUMN */}
            <div className="flex flex-col justify-between gap-5 md:col-span-3 md:pr-6 md:news-rule-r">
              <div>
                <h3
                  className="text-xl font-bold text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Who Is He?
                </h3>
                <p className="news-rule-b pb-1.5 text-sm italic text-[#1a1612]/80">
                  A Rebel, A Dreamer, A Little Bit Dangerous
                </p>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-[#1a1612]">
                  <span className="editorial-dropcap">L</span>
                  ocals can&apos;t stop talking about the enigmatic full-stack AI engineer seen around
                  Punjab, captured building autonomous AI agents that deliver superhuman code, outpace
                  legacy web developers, and deploy production-ready systems at unlawful speeds.
                </p>
                <p className="mt-2 text-sm italic leading-[1.45] text-[#1a1612]/85">
                  &ldquo;He took on the workload of an entire engineering squad,&rdquo; noted one
                  stunned observer.
                </p>
              </div>

              <div className="news-rule-t pt-3">
                <h4
                  className="news-rule-b pb-1 text-base font-bold uppercase tracking-wide text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Criminal Dossier
                </h4>
                <ul className="mt-2 space-y-1 text-sm leading-[1.45] text-[#1a1612]">
                  <li>&bull; Web Developer &amp; Maintainer (Part-Time) &mdash; SBBSU</li>
                  <li>&bull; {PROFILE.education}</li>
                  <li>&bull; AI &amp; ML Trainee &mdash; O7 Services (Dec 2025 &ndash; May 2026)</li>
                  <li>&bull; Cloud &amp; Linux Trainee &mdash; O7 Services (2026)</li>
                  <li>&bull; Creator: Curator AI, Foodzie &amp; PDF RAG</li>
                </ul>
              </div>
            </div>

            {/* CENTER COLUMN: Soft Paper-Blended Portrait + 3-Column Strip */}
            <div className="flex flex-col justify-between gap-4 md:col-span-6 md:px-2">
              <div className="flex flex-col items-center justify-center">
                <div className="relative aspect-[536/460] w-full max-w-[460px]">
                  <Image
                    src="/profile-cronicals.jpg"
                    alt="Jaspreet Bhatia - Full Stack AI Engineer"
                    fill
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="portrait-paper-blend object-contain grayscale contrast-125 sepia-[0.22]"
                    priority
                  />
                </div>
                <p className="mt-1 text-center text-xs italic text-[#1a1612]/80 sm:text-sm">
                  The engineer everyone&apos;s talking about &mdash; and no one can quite explain.
                </p>
              </div>

              <div className="news-rule-t pt-3">
                <p
                  className="text-center text-sm font-bold uppercase tracking-wide text-[#1a1612] sm:text-base"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  IS HE A REBEL? OR JUST THE MOST DANGEROUSLY PRODUCTIVE ENGINEER?
                </p>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:pr-3 sm:news-rule-r">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1a1612]">
                      The Stack
                    </p>
                    <p className="mt-1 text-sm leading-[1.45] text-[#1a1612]/90">
                      Python, TypeScript, React, Next.js, LangChain, FastAPI, Docker, PostgreSQL,
                      AWS.
                    </p>
                  </div>
                  <div className="sm:pr-3 sm:news-rule-r">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1a1612]">
                      The Speed
                    </p>
                    <p className="mt-1 text-sm leading-[1.45] text-[#1a1612]/90">
                      Code deployed in record time. Autonomous agents operating 24/7 without
                      friction.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1a1612]">
                      Direct Inquiries
                    </p>
                    <p className="mt-1 text-sm leading-[1.45] text-[#1a1612]/90">
                      Immediate contact for elite AI agent architecture &amp; full-stack systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col justify-between gap-5 md:col-span-3 md:pl-6 md:news-rule-l">
              <div>
                <h4
                  className="news-rule-b pb-1 text-base font-bold uppercase tracking-wide text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Notorious Projects
                </h4>
                <ul className="mt-2 space-y-2.5 text-sm leading-[1.5] text-[#1a1612]">
                  <li>
                    <strong>
                      &bull;{" "}
                      <a
                        href="https://curator-ai-jbsi.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#1a1612]/40 underline-offset-2 hover:opacity-65"
                      >
                        CURATOR AI
                      </a>
                      :
                    </strong>{" "}
                    Autonomous roadmap &amp; media ecosystem (Web &amp; CLI).
                  </li>
                  <li>
                    <strong>
                      &bull;{" "}
                      <a
                        href="https://foodzie.store"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#1a1612]/40 underline-offset-2 hover:opacity-65"
                      >
                        FOODZIE.STORE
                      </a>
                      :
                    </strong>{" "}
                    Campus food marketplace deployed on Linux/NGINX.
                  </li>
                  <li>
                    <strong>
                      &bull;{" "}
                      <a
                        href="https://github.com/Jaspreet-Bhatia-SI/chat-with-pdf-rag-agent"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#1a1612]/40 underline-offset-2 hover:opacity-65"
                      >
                        CHAT WITH PDF
                      </a>
                      :
                    </strong>{" "}
                    ChromaDB &amp; LangChain RAG Agent + Skill.
                  </li>
                  <li>
                    <strong>
                      &bull;{" "}
                      <a
                        href="https://github.com/Jaspreet-Bhatia-SI/compressor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#1a1612]/40 underline-offset-2 hover:opacity-65"
                      >
                        FILE COMPRESSOR
                      </a>
                      :
                    </strong>{" "}
                    Multi-codec Python CLI &amp; Web Studio.
                  </li>
                </ul>
              </div>

              <div className="news-rule-t pt-3">
                <h4
                  className="news-rule-b pb-1 text-base font-bold uppercase tracking-wide text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Direct Dispatch
                </h4>
                <ul className="mt-2 space-y-1 text-sm leading-[1.5] text-[#1a1612]">
                  <li>
                    &bull; Email:{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline decoration-[#1a1612]/45 underline-offset-2 hover:opacity-65"
                    >
                      {PROFILE.email}
                    </a>
                  </li>
                  <li>&bull; Location: {PROFILE.location}</li>
                  <li>
                    &bull; GitHub:{" "}
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#1a1612]/45 underline-offset-2 hover:opacity-65"
                    >
                      Jaspreet-Bhatia-SI
                    </a>
                  </li>
                  <li>
                    &bull; LinkedIn:{" "}
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#1a1612]/45 underline-offset-2 hover:opacity-65"
                    >
                      jaspreet-bhatia-si
                    </a>
                  </li>
                  <li>
                    &bull; Instagram:{" "}
                    <a
                      href={PROFILE.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#1a1612]/45 underline-offset-2 hover:opacity-65"
                    >
                      @jass_bhatia.si
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <footer className="news-rule-t mt-5 pt-2 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#1a1612]/80">
            SOME ENGINEERS ARE BORN TO CODE. HE WAS BORN TO SHIP.
          </footer>
        </section>
      );
    }

    if (index === 1) {
      return (
        <section id="edition-02" className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
          <EditorialMasthead
            volText="PAGE 02 / 11"
            editionLabel="EXCLUSIVE BIOGRAPHY"
            rightText="THE JBSI DOSSIER"
            onNavigate={scrollToSection}
          />

          <div className="news-rule-b py-4 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[1.02] text-[#1a1612] sm:text-5xl lg:text-[56px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              INSIDE THE MIND OF JASPREET BHATIA
            </h2>
            <p className="mt-1.5 text-base italic text-[#1a1612]/80 sm:text-lg">
              {PROFILE.role} &mdash; Building Fast, Reliable Products
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5 md:pr-6 md:news-rule-r">
              <h3
                className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
              >
                The Engineer Behind The Code
              </h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                <span className="editorial-dropcap">I</span>
                build autonomous AI agents, scalable full-stack web platforms, and high-utility
                developer tools. Focused on turning complex ML pipelines and cloud infrastructure into
                fast, reliable products.
              </p>
              <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                Currently pursuing <strong>{PROFILE.education}</strong>, I bridge academic machine
                learning with production-grade full-stack engineering under the{" "}
                <strong>JBSI</strong> banner.
              </p>
            </div>

            <div className="md:col-span-4 md:pr-6 md:news-rule-r">
              <h3
                className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
              >
                Build-First Philosophy
              </h3>
              <ul className="mt-3 space-y-4 text-[16px] leading-[1.55] text-[#1a1612]">
                <li>
                  <strong>ZERO LATENCY MINDSET:</strong> Ship lean, deterministic backends with
                  FastAPI, Next.js, and PostgreSQL.
                </li>
                <li>
                  <strong>LOCAL-FIRST &amp; PRIVACY-AWARE AI:</strong> Engineer RAG pipelines with
                  ChromaDB, Hugging Face embeddings, and local Ollama / Groq inference.
                </li>
                <li>
                  <strong>END-TO-END OWNERSHIP:</strong> From UI/UX and database schema to Linux,
                  NGINX, SSL/TLS, and cloud deployment.
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3
                className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
              >
                Field Record
              </h3>
              <dl className="mt-3 space-y-3 text-[15px] leading-[1.5]">
                <div className="news-rule-b pb-2">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-[#1a1612]/65">
                    Brand
                  </dt>
                  <dd className="font-bold">JBSI Technologies</dd>
                </div>
                <div className="news-rule-b pb-2">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-[#1a1612]/65">
                    Base
                  </dt>
                  <dd className="font-bold">{PROFILE.location}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-[#1a1612]/65">
                    Status
                  </dt>
                  <dd className="font-bold">Open to Full-Time Engineering Roles</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      );
    }

    if (index >= 2 && index <= 7) {
      const project = PROJECTS[index - 2];
      return (
        <ProjectEditorialSection
          key={project.id}
          project={project}
          index={index - 2}
          onOpenModal={handleOpenProjectModal}
          onNavigate={scrollToSection}
        />
      );
    }

    if (index === 8) {
      return (
        <section id="edition-09" className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
          <EditorialMasthead
            volText="PAGE 09 / 11"
            editionLabel="TECHNICAL ARSENAL"
            rightText="SKILLS & AGENT TOOLS"
            onNavigate={scrollToSection}
          />

          <div className="news-rule-b py-4 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[1.02] text-[#1a1612] sm:text-5xl lg:text-[54px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              CLASSIFIED CAPABILITIES &amp; AGENT SKILLS
            </h2>
          </div>

          <div className="mt-5 flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group, idx) => (
                <div key={group.title} className={idx < 3 ? "lg:pr-5 lg:news-rule-r" : ""}>
                  <h3
                    className="news-rule-b pb-1.5 text-lg font-bold uppercase text-[#1a1612]"
                    style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                  >
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.55] text-[#1a1612]">
                    {group.items.join("  ·  ")}
                  </p>
                </div>
              ))}
            </div>

            <div className="news-rule-t pt-5">
              <h3
                className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
              >
                Featured AI Agent Skills &amp; Autonomous Tooling
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
                {AGENT_SKILLS.map((sk, idx) => (
                  <div key={sk.name} className={idx < 2 ? "md:pr-5 md:news-rule-r" : ""}>
                    <p className="text-sm font-bold uppercase tracking-wide text-[#1a1612]">
                      {sk.name}
                    </p>
                    <p className="mt-1.5 text-[16px] leading-[1.55] text-[#1a1612]/90">
                      {sk.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (index === 9) {
      return (
        <section id="edition-10" className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
          <EditorialMasthead
            volText="PAGE 10 / 12"
            editionLabel="ACADEMIC & FIELD CREDENTIALS"
            rightText="VERIFIED RECORD"
            onNavigate={scrollToSection}
          />

          <div className="news-rule-b py-4 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[1.02] text-[#1a1612] sm:text-5xl lg:text-[54px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              EXPERIENCE, EDUCATION &amp; CERTIFICATIONS
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1612]/70">
                  ONGOING DEGREE
                </p>
                <h3
                  className="news-rule-b mt-1 pb-2 text-2xl font-bold uppercase leading-tight text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  {PROFILE.education}
                </h3>
                <p className="mt-2 text-sm font-bold text-[#1a1612]">
                  Sant Baba Bhag Singh University, Punjab
                </p>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#1a1612]">
                  Focused on Machine Learning, Deep Learning, Generative AI, Distributed Systems,
                  and production full-stack engineering with a build-first mindset.
                </p>
              </div>
              <p className="news-rule-t mt-4 pt-2 text-xs font-bold uppercase tracking-wider text-[#1a1612]/75">
                AI / ML &middot; Distributed Systems &middot; Cloud Native
              </p>
            </div>

            <div className="flex flex-col justify-between gap-3 md:col-span-4 md:pr-6 md:news-rule-r">
              {EXPERIENCE.map((exp, idx) => (
                <div
                  key={exp.role}
                  className={idx < EXPERIENCE.length - 1 ? "news-rule-b pb-3" : ""}
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1a1612]/75">
                    <span>{exp.company}</span>
                    <span>{exp.period}</span>
                  </div>
                  <h4
                    className="mt-1 text-xl font-bold uppercase text-[#1a1612]"
                    style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                  >
                    {exp.role}
                  </h4>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-[#1a1612]">{exp.summary}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#1a1612]/70">
                    {exp.tags.join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between md:col-span-4">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Certificates &amp; Accreditations
                </h3>
                <ul className="mt-3 space-y-3 text-[16px] leading-[1.55] text-[#1a1612]">
                  {CERTIFICATES.map((cert) => (
                    <li key={cert} className="news-rule-b pb-2.5 last:border-b-0">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="news-rule-t mt-4 pt-2 text-xs italic text-[#1a1612]/75">
                All credentials backed by deployed production systems.
              </p>
            </div>
          </div>
        </section>
      );
    }

    if (index === 10) {
      return (
        <section id="edition-11" className="news-rule-b min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
          <EditorialMasthead
            volText="PAGE 11 / 12"
            editionLabel="UNDERGROUND COMMISSIONS"
            rightText="STUDENT SERVICES"
            onNavigate={scrollToSection}
          />

          <div className="news-rule-b py-4 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[1.02] text-[#1a1612] sm:text-5xl lg:text-[54px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              CONTACT ME FOR THE CRIME OF:
            </h2>
            <p className="mt-1.5 text-base italic text-[#1a1612]/80 sm:text-lg">
              6-Week / 6-Month Training Projects &amp; Synopses, Custom Portfolio Websites &amp; Any
              Open or Custom Build
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  6-Week / 6-Month Training Projects &amp; Synopsis
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                  <span className="editorial-dropcap">W</span>
                  ord on campus is that students facing 6-week or 6-month industrial training
                  deadlines keep hiring Jaspreet Bhatia for complete working software&mdash;paired
                  with submission-ready synopses, architecture diagrams, and final project reports.
                </p>
                <ul className="mt-3 space-y-1.5 text-[15px] leading-[1.5] text-[#1a1612]">
                  <li>&bull; 6-Week &amp; 6-Month Industrial Training Projects</li>
                  <li>&bull; Minor &amp; Major B.Tech / BCA / MCA Builds</li>
                  <li>&bull; University-Format Synopsis, DFD, ER &amp; UML Diagrams</li>
                  <li>&bull; Clean Technical Report &amp; Viva Walkthrough</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Portfolio Websites &amp; Any Open Project
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                  Need a standout developer portfolio website like this broadsheet, or an open
                  custom build from scratch? Commission a fast, responsive, production-deployed
                  website or AI/full-stack system engineered to your exact brief.
                </p>
                <ul className="mt-3 space-y-1.5 text-[15px] leading-[1.5] text-[#1a1612]">
                  <li>&bull; Custom Personal &amp; Developer Portfolio Websites</li>
                  <li>&bull; AI, Machine Learning, GenAI &amp; RAG Systems</li>
                  <li>&bull; Full-Stack Web Apps (Next.js, React, FastAPI, PHP/MySQL)</li>
                  <li>&bull; Open Freelance &amp; Custom Software Builds</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-4">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Submit Your Brief
                </h3>
                <p className="mt-2 text-sm italic text-[#1a1612]/80">
                  Tell me what you want built&mdash;every project includes a full code &amp; viva
                  walkthrough.
                </p>

                <form onSubmit={handleServiceSubmit} className="mt-3 space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={serviceForm.name}
                      onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                      placeholder="Your name"
                      className="news-rule-b w-full bg-transparent py-1.5 text-sm text-[#1a1612] placeholder:text-[#1a1612]/45 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
                      Email or WhatsApp
                    </label>
                    <input
                      type="text"
                      required
                      value={serviceForm.contact}
                      onChange={(e) => setServiceForm({ ...serviceForm, contact: e.target.value })}
                      placeholder="you@example.com / +91..."
                      className="news-rule-b w-full bg-transparent py-1.5 text-sm text-[#1a1612] placeholder:text-[#1a1612]/45 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
                      In which crime you wanna be my partner?
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={serviceForm.serviceType}
                        onChange={(e) =>
                          setServiceForm({ ...serviceForm, serviceType: e.target.value })
                        }
                        className="news-rule-b w-full appearance-none bg-[#e4d5b7] py-1.5 pr-7 text-sm font-semibold text-[#1a1612] focus:outline-none cursor-pointer"
                      >
                        <option value="6-Week Training Project & Synopsis">
                          6-Week Training Project &amp; Synopsis
                        </option>
                        <option value="6-Month Training Project & Synopsis">
                          6-Month Training Project &amp; Synopsis
                        </option>
                        <option value="Custom Portfolio Website">
                          Custom Portfolio Website
                        </option>
                        <option value="Open / Custom AI or Full-Stack Project">
                          Open / Custom AI or Full-Stack Project
                        </option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1a1612]" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1612]/70">
                      Project Details / Topic
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={serviceForm.details}
                      onChange={(e) => setServiceForm({ ...serviceForm, details: e.target.value })}
                      placeholder="Topic, deadline, tech stack, or synopsis format..."
                      className="news-rule-b w-full resize-none bg-transparent py-1.5 text-sm text-[#1a1612] placeholder:text-[#1a1612]/45 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1a1612] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#efe6d5] transition hover:opacity-85 cursor-pointer"
                  >
                    Send Project Inquiry &rarr;
                  </button>

                  {serviceSubmitted && (
                    <p className="text-xs font-bold text-[#1a1612]">
                      Dispatch ready! Your email app should open with your brief, or reach{" "}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="underline underline-offset-2 hover:opacity-65"
                      >
                        {PROFILE.email}
                      </a>{" "}
                      directly.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section id="edition-12" className="min-h-screen snap-start scroll-mt-0 px-4 py-8 sm:px-8 sm:py-10">
          <EditorialMasthead
            volText="PAGE 12 / 12"
            editionLabel="FINAL DISPATCH"
            rightText="DIRECT DISPATCH & CONTACT"
            onNavigate={scrollToSection}
          />

          <div className="news-rule-b py-4 text-center">
            <h2
              className="text-3xl font-black uppercase leading-[1.02] text-[#1a1612] sm:text-5xl lg:text-[58px]"
              style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
            >
              WANNA BE A PARTNER IN CRIME?
            </h2>
            <p className="mt-1.5 text-base italic text-[#1a1612]/80 sm:text-lg">
              Recruiting Accomplices for Full-Time AI/ML Roles, Training Builds &amp; High-Impact
              Products
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="flex flex-col justify-between md:col-span-5 md:pr-6 md:news-rule-r">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Direct Email Dispatch
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                  Whether you&apos;re hiring a Full-Stack AI Engineer, launching a production cloud
                  platform, or commissioning a 6-week/6-month training project &amp; synopsis&mdash;send
                  a direct dispatch below.
                </p>
                <p className="news-rule-b news-rule-t mt-4 py-2.5 font-mono text-sm font-bold text-[#1a1612] sm:text-base">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline decoration-[#1a1612]/45 underline-offset-2 hover:opacity-65"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>

              <div className="mt-4 flex gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="news-rule-b inline-flex items-center gap-2 py-1.5 text-sm font-bold uppercase tracking-wider text-[#1a1612] hover:opacity-65"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="news-rule-b inline-flex items-center gap-1.5 py-1.5 text-sm font-bold uppercase tracking-wider text-[#1a1612] hover:opacity-65 cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? "Copied" : "Copy Address"}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-4 md:pr-6 md:news-rule-r">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Social &amp; Live Profiles
                </h3>
                <div className="mt-3 space-y-2">
                  {[
                    { label: "GitHub (Jaspreet-Bhatia-SI)", url: PROFILE.github },
                    { label: "LinkedIn (jaspreet-bhatia-si)", url: PROFILE.linkedin },
                    { label: "Instagram (@jass_bhatia.si)", url: PROFILE.instagram },
                    { label: "Foodzie Live (foodzie.store)", url: "https://foodzie.store" },
                    {
                      label: "Curator AI Live (curator-ai-jbsi.vercel.app)",
                      url: "https://curator-ai-jbsi.vercel.app",
                    },
                  ].map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="news-rule-b flex items-center justify-between py-2 text-[15px] font-bold text-[#1a1612] hover:opacity-65"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-3">
              <div>
                <h3
                  className="news-rule-b pb-1.5 text-xl font-bold uppercase text-[#1a1612]"
                  style={{ fontFamily: "var(--font-editorial-display), Georgia, serif" }}
                >
                  Hideout &amp; Status
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-[#1a1612]">
                  <strong>Location:</strong> {PROFILE.location}
                </p>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#1a1612]">
                  <strong>Availability:</strong> Immediate for AI/ML, Full-Stack &amp; Cloud
                  Engineering roles.
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("edition-01")}
                className="news-rule-t news-rule-b mt-4 inline-flex w-full items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1a1612] hover:opacity-65 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

          <footer className="news-rule-t mt-6 pt-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1612]/75">
            &copy; 2026 THE DAILY PROPHET &middot; JBSI TECHNOLOGIES &middot;{" "}
            {PROFILE.name.toUpperCase()}
          </footer>
        </section>
    );
  };

  return (
    <div
      className={
        introDone
          ? "newsprint-canvas relative min-h-screen w-full text-[#1a1612]"
          : "newsprint-canvas relative h-screen w-screen overflow-hidden text-[#1a1612]"
      }
    >
      {!introDone && (
        <PaperBurnIntro mode="intro" onComplete={() => setIntroDone(true)} />
      )}
      <div className="newsprint-grain pointer-events-none fixed inset-0 z-0" />

      <main className="relative z-10 w-full pb-12">
        {EDITIONS.map((ed, idx) => (
          <React.Fragment key={ed.id}>{renderEdition(idx)}</React.Fragment>
        ))}
      </main>

      <ProjectPortalModal
        project={selectedProject}
        originRect={originRect}
        onClose={() => setSelectedProject(null)}
      />

      {/* BOTTOM NAVIGATION BAR */}
      <nav
        aria-label="Portfolio editions"
        className="news-rule-t fixed bottom-0 left-0 right-0 z-40 flex w-full items-center justify-start sm:justify-center gap-1 overflow-x-auto bg-[#efe6d5]/95 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#1a1612] backdrop-blur-sm"
      >
        {EDITIONS.map((ed) => (
          <button
            key={ed.id}
            type="button"
            onClick={() => scrollToSection(ed.id)}
            className={`whitespace-nowrap px-2.5 py-1 cursor-pointer ${
              activeId === ed.id
                ? "bg-[#1a1612] text-[#efe6d5]"
                : "text-[#1a1612]/75 hover:text-[#1a1612]"
            }`}
          >
            {ed.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
