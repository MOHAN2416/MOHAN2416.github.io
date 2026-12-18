"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { GitBranch, ArrowRight, Cpu, Shield, Ship, Layers, Terminal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

const CATEGORIES = ["All (6)", "AI Agents & LLMs", "Systems & Security", "Optimization & Full-Stack"];

export default function ProjectsDirectoryPage() {
  const [activeCategory, setActiveCategory] = useState("All (6)");

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === "All (6)") return true;
    return p.category === activeCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI Agents & LLMs":
        return <Cpu className="w-3.5 h-3.5 text-accent" aria-hidden="true" />;
      case "Systems & Security":
        return <Shield className="w-3.5 h-3.5 text-success" aria-hidden="true" />;
      case "Optimization & Full-Stack":
        return <Ship className="w-3.5 h-3.5 text-warning" aria-hidden="true" />;
      default:
        return <Layers className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-10">
      <div className="space-y-6 border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Projects" },
          ]}
          title="Featured Projects Showcase"
          description="Explore all 6 projects with interactive simulations, verified test results, and public open-source repositories on GitHub."
        />

        {/* Glass Segmented Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="glass inline-flex items-center gap-1.5 p-1.5 rounded-md overflow-x-auto max-w-full text-xs font-sans"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-accent-solid text-accent-on font-semibold shadow-glow-sm"
                    : "text-fg-muted hover:text-fg hover:bg-line/[0.06]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <GlassCard
            key={project.id}
            index={idx}
            data-cursor="view"
            className="h-full flex flex-col"
          >
            <div className="p-6 sm:p-7 flex flex-col flex-1 gap-5">
              {/* Category & GitHub Icon */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-wrap">
                  <Tag variant="accent" className="whitespace-nowrap">
                    {getCategoryIcon(project.category)}
                    <span>{project.badge}</span>
                  </Tag>
                  <span className="text-[11px] text-fg-subtle font-mono hidden sm:inline truncate">
                    &bull; {project.category}
                  </span>
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-elevated/80 hover:border-accent/40 text-fg-muted hover:text-fg border border-line/10 transition-colors shrink-0"
                  title="View on GitHub"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-semibold text-fg">
                  {project.title}
                </h2>
                <div className="text-xs font-mono font-medium text-accent">
                  {project.tagline}
                </div>
                <p className="text-xs sm:text-sm text-fg-muted font-sans pt-1.5 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Bottom Metric Tiles & Tech Chips */}
              <div className="mt-auto pt-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                  {project.cardMetrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-2.5 rounded-md bg-elevated/80 border border-line/10 flex flex-col justify-between gap-1"
                    >
                      <div className="text-[10px] text-fg-subtle uppercase tracking-tight">
                        {m.label}
                      </div>
                      <div className="font-bold text-fg text-xs leading-tight tabular-nums">
                        {/\d/.test(m.value) ? <AnimatedNumber value={m.value} /> : m.value}
                      </div>
                      <div className="text-[10px] text-fg-muted leading-tight truncate">
                        {m.sub}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="mt-auto px-6 py-4 bg-elevated/50 border-t border-line/10 flex flex-wrap items-center justify-between gap-2.5">
              <Link
                href={`/playground?tab=${project.demoType}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-fg-muted hover:text-fg transition-colors px-2.5 py-1.5 rounded-sm bg-elevated/80 border border-line/10 hover:border-accent/40 whitespace-nowrap"
              >
                <Terminal className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>Try Live Demo &rarr;</span>
              </Link>

              <Link
                href={`/projects/${project.slug}`}
                className="btn btn-primary px-3.5 py-2 rounded-sm text-xs font-semibold whitespace-nowrap"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
