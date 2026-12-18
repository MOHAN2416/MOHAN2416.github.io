import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { ArrowLeft, ArrowRight, GitBranch, ExternalLink, Terminal, CheckCircle2, FileCode, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Case Study" };

  return {
    title: `${project.title} — Architecture Case Study | Mutyala Mohan Surendra`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];

  return (
    <article className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-12 font-sans">
      {/* 1. Header & Breadcrumb */}
      <div className="space-y-6 border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.title },
          ]}
          eyebrow={
            <div className="flex items-center gap-2 flex-wrap normal-case tracking-normal">
              <Tag variant="accent">{project.badge}</Tag>
              <span className="text-xs font-mono text-fg-subtle">
                &bull; {project.category}
              </span>
              <Tag variant="success">{project.testsCount} passing</Tag>
            </div>
          }
          title={project.title}
          description={
            <span className="font-mono text-accent text-base sm:text-xl font-medium block">
              {project.tagline}
            </span>
          }
        />

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Button href={project.githubUrl} external variant="primary" size="md">
            <GitBranch className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Repository</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </Button>

          <Button href={`/playground?tab=${project.demoType}`} variant="glass" size="md">
            <Terminal className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>Try Live Demo</span>
          </Button>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </div>

      {/* 2. Structured Breakdown in Plain English */}
      <div className="space-y-12 text-fg-muted leading-relaxed">
        {/* Section 1: Problem Statement */}
        <section className="space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg flex items-center gap-2">
            <span className="text-accent font-mono text-lg">01.</span>
            <span>Why I Built This</span>
          </h2>
          <p className="text-sm sm:text-base text-fg-muted leading-relaxed font-sans max-w-4xl">
            {project.caseStudy.problemStatement}
          </p>
        </section>

        {/* Section 2: How It Works */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg flex items-center gap-2">
            <span className="text-accent font-mono text-lg">02.</span>
            <span>How It Works</span>
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted max-w-3xl">
            A step-by-step diagram showing how data moves safely through the system:
          </p>

          <Reveal>
            <div className="p-5 sm:p-7 rounded-lg bg-[#0A0A12] border border-white/10 shadow-glass overflow-x-auto">
              <pre className="font-mono text-xs sm:text-[13px] text-[#E4E4F0] leading-relaxed whitespace-pre font-medium">
                {project.caseStudy.architectureDiagramText}
              </pre>
            </div>
          </Reveal>
        </section>

        {/* Section 3: Key Features & Implementation */}
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg flex items-center gap-2">
            <span className="text-accent font-mono text-lg">03.</span>
            <span>Key Features &amp; Implementation</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.caseStudy.technicalImplementation.map((impl, idx) => (
              <GlassCard key={idx} index={idx} className="p-5 sm:p-6">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-fg">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                    <span>Feature #{idx + 1}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                    {impl}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Section 4: Key Results & Benchmarks */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg flex items-center gap-2">
              <span className="text-accent font-mono text-lg">04.</span>
              <span>Key Results &amp; Benchmarks</span>
            </h2>
            <p className="text-xs sm:text-sm text-fg-muted">
              Real measured speed, test coverage, and performance benchmarks:
            </p>
          </div>

          <div className="glass overflow-x-auto rounded-lg">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="bg-elevated/80 border-b border-line/10 text-fg-muted font-semibold uppercase tracking-wider">
                  <th scope="col" className="py-3.5 px-5">Category</th>
                  <th scope="col" className="py-3.5 px-5">Test / Metric</th>
                  <th scope="col" className="py-3.5 px-5">Result</th>
                  <th scope="col" className="py-3.5 px-5">How It Was Tested</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/10">
                {project.caseStudy.benchmarksTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-line/[0.04] transition-colors">
                    <td className="py-3.5 px-5 text-fg-muted">{row.category}</td>
                    <td className="py-3.5 px-5 font-bold text-fg">{row.metric}</td>
                    <td className="py-3.5 px-5 font-bold text-accent">{row.value}</td>
                    <td className="py-3.5 px-5 text-fg-muted font-sans text-xs">{row.verificationMethod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Code Structure & Current Limits */}
        <section className="space-y-5">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg flex items-center gap-2">
            <span className="text-accent font-mono text-lg">05.</span>
            <span>Code Structure &amp; Current Limits</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Repo Tree */}
            <div className="lg:col-span-7 p-6 rounded-lg bg-[#0A0A12] border border-white/10 shadow-glass font-mono text-xs overflow-x-auto">
              <div className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                <span>File Layout</span>
              </div>
              <pre className="text-[#E4E4F0] leading-snug whitespace-pre font-medium">
                {project.caseStudy.repositoryStructure}
              </pre>
            </div>

            {/* Known Limitations */}
            <div className="lg:col-span-5">
              <GlassCard enableTilt={false} className="p-6">
                <div className="space-y-3.5">
                  <div className="text-xs font-mono font-bold text-fg uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-warning" aria-hidden="true" />
                    <span>Current Limitations</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-fg-muted font-sans leading-relaxed">
                    {project.caseStudy.limitations.map((lim, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-fg-subtle font-bold">&bull;</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Bottom Previous / Next Pagination */}
      <div className="pt-8 border-t border-line/10 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
        <Link
          href={`/projects/${prevProject.slug}`}
          className="glass group flex items-center gap-3 text-fg-muted hover:text-accent hover:border-accent/30 transition-all p-4 rounded-lg"
        >
          <ArrowLeft className="w-4 h-4 text-fg-subtle group-hover:text-accent group-hover:-translate-x-1 transition-all shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <div className="text-[10px] text-fg-subtle uppercase">Previous Project</div>
            <div className="font-bold text-fg group-hover:text-accent truncate">{prevProject.title}</div>
          </div>
        </Link>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="glass group flex items-center justify-end gap-3 text-right text-fg-muted hover:text-accent hover:border-accent/30 transition-all p-4 rounded-lg"
        >
          <div className="min-w-0">
            <div className="text-[10px] text-fg-subtle uppercase">Next Project</div>
            <div className="font-bold text-fg group-hover:text-accent truncate">{nextProject.title}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-fg-subtle group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
