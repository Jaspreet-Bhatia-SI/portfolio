"use client";

import React, { useState } from "react";
import NetflixPreloader from "./NetflixPreloader";
import NetflixCustomCursor from "./NetflixCustomCursor";
import NetflixHero from "./NetflixHero";
import NetflixAbout from "./NetflixAbout";
import NetflixExpertise from "./NetflixExpertise";
import NetflixSkills from "./NetflixSkills";
import NetflixProjects from "./NetflixProjects";
import NetflixContact from "./NetflixContact";
import NetflixFooter from "./NetflixFooter";

export default function NetflixPortfolio() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white selection:bg-red-600 selection:text-white md:cursor-none">
      {loading && <NetflixPreloader onComplete={() => setLoading(false)} />}
      <NetflixCustomCursor />
      <NetflixHero />
      <NetflixAbout />
      <NetflixExpertise />
      <NetflixSkills />
      <NetflixProjects />
      <NetflixContact />
      <NetflixFooter />
    </main>
  );
}
