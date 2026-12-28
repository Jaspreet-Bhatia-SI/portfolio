"use client";

import React, { useState } from "react";
import DailyProphetPortfolio from "@/components/DailyProphetPortfolio";
import NetflixPortfolio from "@/components/netflix/NetflixPortfolio";
import NetflixSeriesPortfolio from "@/components/netflix-series/NetflixSeriesPortfolio";
import ThemeRopeSwitcher from "@/components/ThemeRopeSwitcher";

const THEME_ORDER = ["newspaper", "netflix-series", "netflix"] as const;
type PortfolioTheme = (typeof THEME_ORDER)[number];

export default function PortfolioThemeShell() {
  const [theme, setTheme] = useState<PortfolioTheme>("newspaper");

  const handleToggle = () => {
    setTheme((prev) => {
      const nextIdx = (THEME_ORDER.indexOf(prev) + 1) % THEME_ORDER.length;
      return THEME_ORDER[nextIdx];
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <>
      <ThemeRopeSwitcher theme={theme} onToggle={handleToggle} />
      {theme === "newspaper" && <DailyProphetPortfolio />}
      {theme === "netflix-series" && <NetflixSeriesPortfolio />}
      {theme === "netflix" && <NetflixPortfolio />}
    </>
  );
}
