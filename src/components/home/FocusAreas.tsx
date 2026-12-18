"use client";

import React from "react";
import { BarChart3, Cpu, Shield, Terminal, Zap } from "lucide-react";
import { ENGINEERING_PILLARS } from "@/lib/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

function getPillarIcon(name: string) {
  switch (name) {
    case "Cpu":
      return {
        icon: <Cpu className="w-5 h-5 text-accent" aria-hidden="true" />,
        box: "bg-accent/15 border-accent/25",
        variant: "accent" as const,
      };
    case "Shield":
      return {
        icon: <Shield className="w-5 h-5 text-success" aria-hidden="true" />,
        box: "bg-success/15 border-success/25",
        variant: "success" as const,
      };
    case "Zap":
      return {
        icon: <Zap className="w-5 h-5 text-cyan" aria-hidden="true" />,
        box: "bg-cyan/15 border-cyan/25",
        variant: "cyan" as const,
      };
    case "BarChart3":
      return {
        icon: <BarChart3 className="w-5 h-5 text-warning" aria-hidden="true" />,
        box: "bg-warning/15 border-warning/25",
        variant: "warning" as const,
      };
    default:
      return {
        icon: <Terminal className="w-5 h-5 text-accent" aria-hidden="true" />,
        box: "bg-accent/15 border-accent/25",
        variant: "accent" as const,
      };
  }
}

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export function FocusAreas() {
  return (
    <section className="w-full max-w-container mx-auto px-5 sm:px-8 space-y-8">
      <SectionHeading
        eyebrow="WHAT I BUILD"
        title="Core Focus Areas"
        description="From fast face-login security and offline AI helpers to smart web apps that solve everyday problems."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {ENGINEERING_PILLARS.map((pillar, idx) => {
          const style = getPillarIcon(pillar.iconName);
          const spanClass = BENTO_SPANS[idx % BENTO_SPANS.length];

          return (
            <div key={pillar.title} className={spanClass}>
              <GlassCard index={idx} className="h-full">
                <div className="p-7 sm:p-8 flex flex-col h-full flex-1 justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className={`p-3 rounded-md border ${style.box}`}>
                        {style.icon}
                      </div>
                      <Tag variant={style.variant}>{pillar.tagline}</Tag>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-semibold text-fg">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-fg-muted leading-relaxed font-sans">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-line/10 flex items-center justify-between gap-3 text-xs font-mono text-fg-muted">
                    <span className="font-semibold text-fg-subtle">Built in:</span>
                    <span className="text-accent font-medium text-right">
                      {pillar.featuredProjects.join(" · ")}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
