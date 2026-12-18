import React from "react";
import { Hero } from "@/components/home/Hero";
import { StatsBand } from "@/components/home/StatsBand";
import { FocusAreas } from "@/components/home/FocusAreas";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { TechMarquee } from "@/components/home/TechMarquee";
import { ExperienceBanner } from "@/components/home/ExperienceBanner";

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-28 py-10 sm:py-16">
      <Hero />
      <StatsBand />
      <FocusAreas />
      <FeaturedWork />
      <TechMarquee />
      <ExperienceBanner />
    </div>
  );
}
