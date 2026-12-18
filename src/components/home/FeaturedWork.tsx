"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, GitBranch, Terminal } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Reveal } from "@/components/ui/Reveal";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="pt-5 mt-auto border-t border-line/10 flex flex-wrap items-center justify-between gap-3">
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-fg transition-colors"
      >
        <span>Read Case Study</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>

      <div className="flex items-center gap-2">
        <Link
          href={`/playground?tab=${project.demoType}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-fg-muted hover:text-fg px-3 py-1.5 rounded-sm bg-elevated/80 border border-line/10 hover:border-accent/40 transition-colors"
        >
          <Terminal className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>Live Demo</span>
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          title="View GitHub"
          className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-elevated/80 border border-line/10 hover:border-accent/40 text-fg-muted hover:text-fg transition-colors"
        >
          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  const vidura = PROJECTS.find((p) => p.slug === "vidura");
  const secondary = PROJECTS.filter((p) => ["nanocoder", "blink"].includes(p.slug));

  return (
    <section className="w-full max-w-container mx-auto px-5 sm:px-8 space-y-8">
      <SectionHeading
        eyebrow="FEATURED WORK"
        title="Featured Projects"
        description="Real-world software built with clean architecture, tested reliability, and measured performance."
        actions={
          <Button href="/projects" variant="ghost" size="sm">
            <span>View All 6 Projects</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        }
      />

      {/* Flagship Full-Width Showcase: VIDURA */}
      {vidura ? (
        <Reveal index={0}>
          <article className="glass-blur rounded-xl p-7 sm:p-9 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Tag variant="accent" className="whitespace-nowrap">{vidura.badge}</Tag>
                  <span className="text-xs font-mono text-fg-subtle">{vidura.category}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-display-sm text-fg">
                    {vidura.title}
                  </h3>
                  <div className="text-sm font-mono text-accent font-medium">
                    {vidura.tagline}
                  </div>
                  <p className="text-sm sm:text-base text-fg-muted leading-relaxed pt-1">
                    {vidura.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {vidura.techStack.slice(0, 5).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>

                <ProjectActions project={vidura} />
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {vidura.cardMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 rounded-md bg-elevated/80 border border-line/10 flex flex-col justify-between gap-1 font-mono"
                  >
                    <div className="text-[10px] text-fg-subtle uppercase tracking-wider">
                      {metric.label}
                    </div>
                    <div className="font-display text-xl font-semibold text-fg tabular-nums">
                      <AnimatedNumber value={metric.value} />
                    </div>
                    <div className="text-[11px] text-fg-muted">{metric.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      ) : null}

      {/* Secondary 2-Col Featured Showcases: NanoCoder & BLINK */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {secondary.map((project, idx) => (
          <Reveal key={project.id} index={idx + 1} className="h-full">
            <article className="glass-blur rounded-xl p-7 sm:p-8 flex flex-col h-full justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Tag variant="accent" className="whitespace-nowrap">{project.badge}</Tag>
                  <span className="text-xs font-mono text-fg-subtle">{project.category}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-semibold text-fg">
                    {project.title}
                  </h3>
                  <div className="text-xs font-mono text-accent font-medium">
                    {project.tagline}
                  </div>
                  <p className="text-sm text-fg-muted leading-relaxed pt-1.5">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono pt-1">
                  {project.cardMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-md bg-elevated/80 border border-line/10 flex flex-col justify-between gap-1"
                    >
                      <div className="text-[10px] text-fg-subtle uppercase tracking-tight">
                        {m.label}
                      </div>
                      <div className="font-bold text-fg text-xs leading-tight tabular-nums">
                        <AnimatedNumber value={m.value} />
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

              <ProjectActions project={project} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
