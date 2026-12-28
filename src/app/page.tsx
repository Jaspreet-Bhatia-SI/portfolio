"use client";

import React, { useState } from "react";
import PaperBurnIntro from "@/components/PaperBurnIntro";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoProjects from "@/components/BentoProjects";
import ExperienceAndSkills from "@/components/ExperienceAndSkills";
import ContactFooter from "@/components/ContactFooter";
import ProjectPortalModal from "@/components/ProjectPortalModal";
import type { Project } from "@/data/portfolio";

export default function Home() {
  const [burnActive, setBurnActive] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [originRect, setOriginRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const handleSelectProject = (
    project: Project,
    rect: { top: number; left: number; width: number; height: number }
  ) => {
    setOriginRect(rect);
    setSelectedProject(project);
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 bg-grid-pattern text-zinc-100">
      <PaperBurnIntro
        active={burnActive}
        onComplete={() => setBurnActive(false)}
      />

      <Navbar onReplayBurn={() => setBurnActive(true)} />

      <main>
        <HeroSection />
        <BentoProjects onSelectProject={handleSelectProject} />
        <ExperienceAndSkills />
      </main>

      <ContactFooter />

      <ProjectPortalModal
        project={selectedProject}
        originRect={originRect}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
