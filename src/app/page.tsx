import React from "react";
import { Hero } from "@/components/home/Hero";
import { FocusAreas } from "@/components/home/FocusAreas";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { TechMarquee } from "@/components/home/TechMarquee";
import { ExperienceBanner } from "@/components/home/ExperienceBanner";

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-20 py-6 sm:py-10">
      <Hero />
      <FocusAreas />
      <FeaturedWork />
      <TechMarquee />
      <ExperienceBanner />
    </div>
  );
}
