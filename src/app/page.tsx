"use client";

import React, { useState } from "react";
import NewspaperScrollBurn from "@/components/NewspaperScrollBurn";
import PhotoTrail from "@/components/PhotoTrail";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoProjects from "@/components/BentoProjects";
import ExperienceAndSkills from "@/components/ExperienceAndSkills";
import ContactFooter from "@/components/ContactFooter";
import ProjectPortalModal from "@/components/ProjectPortalModal";
import type { Project } from "@/data/portfolio";

export default function Home() {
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

  const handleReplayBurn = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 bg-grid-pattern text-zinc-100">
      <NewspaperScrollBurn />
      <PhotoTrail />

      {/* Scroll runway for diagonal newspaper burn (0 -> 850px) while Hero stays pinned behind */}
      <div className="relative min-h-[calc(100vh+850px)]">
        <div className="sticky top-0">
          <Navbar onReplayBurn={handleReplayBurn} />
          <HeroSection />
        </div>
      </div>

      <main>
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
