"use client";

import React from "react";
import { CORE_METRICS } from "@/lib/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

export function StatsBand() {
  return (
    <section aria-label="Key Engineering Metrics" className="w-full max-w-container mx-auto px-5 sm:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {CORE_METRICS.map((metric, idx) => (
          <GlassCard key={metric.label} index={idx} className="p-6">
            <div className="space-y-2.5">
              <div className="text-label font-mono uppercase text-fg-subtle tracking-[0.12em]">
                {metric.label}
              </div>
              <div className="font-display text-display-sm text-fg tabular-nums">
                <AnimatedNumber value={metric.value} />
              </div>
              <p className="text-xs text-fg-muted leading-relaxed font-sans">
                {metric.context}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
