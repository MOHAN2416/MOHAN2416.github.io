"use client";

import React from "react";
import Link from "next/link";
import { EXPERIENCE_ITEMS, VIRTUAL_EXPERIENCE_ITEMS, EDUCATION_ITEMS } from "@/lib/data";
import { Briefcase, GraduationCap, Trophy, Calendar, MapPin, CheckCircle2, Award, ArrowRight, Layers } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";

export default function ExperienceEducationPage() {
  return (
    <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-12 font-sans">
      <div className="border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Experience & Education" },
          ]}
          title="Experience & Education"
          description="Hands-on AI internship experience, a 1st-place national hackathon win, and Computer Science studies at Amrita Vishwa Vidyapeetham."
        />
      </div>

      {/* FLASH Hackathon 1st Place Trophy Banner */}
      <GlassCard enableTilt={false} className="relative border-warning/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, rgb(var(--warning) / 0.16) 0%, transparent 70%)",
          }}
        />
        <div className="relative p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="p-3.5 rounded-md bg-warning/15 border border-warning/30 text-warning shrink-0">
              <Trophy className="w-7 h-7" aria-hidden="true" />
            </div>
            <div className="space-y-2.5">
              <Tag variant="warning">
                <Award className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
                <span>1st Place National Champion (1 / 97 Teams)</span>
              </Tag>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-fg">
                Winner (1st Place among 97 Teams) — FLASH National Hackathon
              </h2>
              <p className="text-sm text-fg-muted max-w-3xl font-sans leading-relaxed">
                Built and launched <strong className="text-fg">PillPal</strong>—a medication reminder and prescription reading platform under a 36-hour deadline. Won 1st place overall out of 97 university teams nationwide for clean software design and user experience.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 md:border-l border-warning/25 pt-4 md:pt-0 md:pl-8 font-mono">
            <div className="text-left md:text-right">
              <div className="text-xs text-fg-subtle uppercase tracking-wider">Field of 97</div>
              <div className="text-3xl font-bold text-warning">Rank #1</div>
            </div>
            <Tag variant="warning">Gold Trophy</Tag>
          </div>
        </div>
      </GlassCard>

      {/* Professional Experience Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-line/10 pb-3">
          <div className="p-2 rounded-sm bg-accent/15 text-accent border border-accent/25">
            <Briefcase className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <GlassCard key={idx} index={idx}>
              <div className="p-7 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-line/10">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-fg">{item.role}</h3>
                    <div className="text-sm font-semibold text-accent font-mono mt-0.5">{item.company}</div>
                  </div>
                  <div className="text-left sm:text-right text-xs font-mono text-fg-muted space-y-0.5">
                    <div className="flex items-center sm:justify-end gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center sm:justify-end gap-1 text-fg-subtle">
                      <MapPin className="w-3 h-3 text-fg-subtle" aria-hidden="true" />
                      <span>{item.location} &bull; {item.type}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-fg-muted font-sans leading-relaxed">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <div className="text-[11px] font-mono text-fg-subtle uppercase tracking-wider mb-2 font-semibold">
                    Technologies &amp; Frameworks:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Virtual Experience Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-line/10 pb-3">
          <div className="p-2 rounded-sm bg-accent/15 text-accent border border-accent/25">
            <Layers className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
            Virtual Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {VIRTUAL_EXPERIENCE_ITEMS.map((item, idx) => (
            <GlassCard key={item.title} index={idx}>
              <div className="p-6 sm:p-7 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="pb-3 border-b border-line/10">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold">
                      {item.organization} &bull; {item.type}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-fg mt-0.5">{item.title}</h3>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-fg-muted font-sans leading-relaxed">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-line/10 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Academic Foundation Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-line/10 pb-3">
          <div className="p-2 rounded-sm bg-cyan/15 text-cyan border border-cyan/25">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
            Education &amp; Studies
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EDUCATION_ITEMS.map((edu, idx) => (
            <GlassCard key={idx} index={idx}>
              <div className="p-7 sm:p-8 space-y-5 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-line/10">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg">{edu.degree}</h3>
                      <div className="text-xs sm:text-sm text-accent font-semibold font-mono mt-0.5">{edu.institution}</div>
                    </div>
                    <div className="text-left sm:text-right text-xs font-mono text-fg-muted space-y-0.5">
                      <div className="text-success font-bold">{edu.score}</div>
                      <div className="text-fg-subtle">{edu.period} &bull; {edu.location}</div>
                    </div>
                  </div>

                  {edu.coursework && (
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-fg-subtle uppercase tracking-wider font-semibold">
                        Core Computer Science Coursework:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <Tag key={course}>{course}</Tag>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.achievements && (
                    <div className="pt-2 border-t border-line/10 space-y-2 text-xs text-fg-muted font-sans">
                      {edu.achievements.map((ach, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Bottom Link to Credentials */}
      <div className="pt-4 flex items-center justify-between border-t border-line/10">
        <Link
          href="/credentials"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-accent hover:text-fg transition-colors"
        >
          <span>View Verified Certifications &amp; Skills Matrix</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
