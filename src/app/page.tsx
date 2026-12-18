"use client";

import React from "react";
import Link from "next/link";
import { ENGINEERING_PILLARS, PROJECTS } from "@/lib/data";
import { ArrowRight, Terminal, Shield, Zap, BarChart3, GitBranch, Trophy, Cpu } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { Hero } from "@/components/home/Hero";
import { StatsBand } from "@/components/home/StatsBand";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) =>
    ["vidura", "nanocoder", "blink"].includes(p.slug)
  );

  const getPillarIcon = (name: string) => {
    switch (name) {
      case "Cpu":
        return <Cpu className="w-5 h-5 text-cobalt-600" />;
      case "Shield":
        return <Shield className="w-5 h-5 text-emerald-600" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-purple-600" />;
      case "BarChart3":
        return <BarChart3 className="w-5 h-5 text-amber-600" />;
      default:
        return <Terminal className="w-5 h-5 text-cobalt-600" />;
    }
  };

  return (
    <div className="space-y-20 sm:space-y-28 py-10 sm:py-16">
      <Hero />

      <StatsBand />

      {/* 2. WHAT I BUILD / CORE FOCUS AREAS */}
      <section className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="space-y-1 border-b border-zinc-200/60 pb-4">
          <div className="text-xs font-mono uppercase tracking-wider text-cobalt-600 font-bold">
            WHAT I BUILD
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-zinc-900">
            Core Focus Areas
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-3xl font-sans">
            From fast face-login security and offline AI helpers to smart web apps that solve everyday problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <GlassCard key={idx} index={idx} className="h-full flex flex-col">
              <div className="p-8 sm:p-9 flex flex-col h-full flex-1 justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-white/45 backdrop-blur-md border-t border-l border-white/90 border-r border-b border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                      {getPillarIcon(pillar.iconName)}
                    </div>
                    <span className="text-xs font-mono font-semibold text-zinc-600">
                      {pillar.tagline}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-heading text-zinc-900">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-800 leading-relaxed font-sans">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-zinc-200/50 flex items-center justify-between text-xs font-mono text-zinc-600">
                  <span className="font-semibold text-zinc-800">Built in:</span>
                  <span className="text-cobalt-600 font-medium whitespace-nowrap">{pillar.featuredProjects.join(" · ")}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200/60 pb-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-cobalt-600 font-bold">
              FEATURED WORK
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-zinc-900">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 font-sans">
              Real-world software built with clean architecture, tested reliability, and measured performance.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cobalt-600 hover:text-cobalt-700 hover:underline"
          >
            <span>View All 6 Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <GlassCard key={project.id} index={idx} data-cursor="view" className="h-full flex flex-col">
              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/45 backdrop-blur-md text-zinc-900 border-t border-l border-white/95 border-r border-b border-white/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
                    {project.badge}
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/45 hover:bg-white text-zinc-600 hover:text-zinc-950 transition-colors border-t border-l border-white/90 border-r border-b border-white/45 shadow-xs"
                    title="View GitHub"
                  >
                    <GitBranch className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-4">
                  <h3 className="text-2xl font-bold font-heading text-zinc-900">
                    {project.title}
                  </h3>
                  <div className="text-xs font-mono text-cobalt-600 font-semibold mt-1 leading-snug">
                    {project.tagline}
                  </div>
                  <p className="text-sm text-slate-800 mt-3 leading-relaxed font-sans min-h-[5rem]">
                    {project.summary}
                  </p>
                </div>

                {/* BOTTOM BLOCK: Wrap in mt-auto pt-5 container for perfect baseline alignment */}
                <div className="mt-auto pt-5 space-y-4">
                  {/* 3 Authentic Empirical Metrics in Recessed Frosted Sub-Glass Boxes */}
                  <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
                    {project.cardMetrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3 rounded-xl bg-white/35 backdrop-blur-md border border-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] flex flex-col justify-between"
                      >
                        <div className="text-[10px] text-zinc-500 uppercase tracking-tight font-semibold">
                          {m.label}
                        </div>
                        <div className="font-bold text-zinc-950 mt-1 text-xs leading-tight">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-zinc-600 mt-0.5 leading-tight truncate">
                          {m.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/40 backdrop-blur-md text-slate-800 border-t border-l border-white/85 border-r border-b border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions Bar */}
              <div className="mt-auto p-4 sm:p-5 bg-white/25 backdrop-blur-md border-t border-white/60 flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt-600 hover:text-cobalt-700"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/playground?tab=${project.demoType}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-700 hover:text-zinc-950 px-2.5 py-1 rounded-md bg-white/40 hover:bg-white/60 border-t border-l border-white/80 border-r border-b border-white/40 shadow-xs"
                >
                  <Terminal className="w-3 h-3 text-cobalt-600" />
                  <span>Live Demo</span>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 4. EXPERIENCE & HACKATHON HIGHLIGHT BANNER */}
      <section className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-12">
        <GlassCard>
          <div className="p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3.5 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-50/90 text-amber-800 border border-amber-200/80 shadow-xs">
                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                <span>National Hackathon Winner &amp; AI Industry Experience</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-zinc-900">
                1st Place in National Hackathon &amp; AI Model Training Experience
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans">
                Won 1st place among 97 engineering teams in the FLASH National Hackathon for our healthcare platform. Experience fine-tuning open-source AI models like Llama and Mistral on cloud GPU clusters.
              </p>
            </div>

            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono font-semibold shadow-[0_4px_14px_-2px_rgba(15,23,42,0.35)] shrink-0 self-start md:self-center transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>See Experience &amp; Awards</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
