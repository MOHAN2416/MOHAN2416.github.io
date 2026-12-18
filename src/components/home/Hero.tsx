"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, GitBranch, Terminal } from "lucide-react";
import { CANDIDATE_PROFILE } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { StatusDot } from "@/components/ui/StatusDot";
import { Hero3DLoader } from "@/components/hero/Hero3DLoader";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const words = CANDIDATE_PROFILE.name.split(" ");

  return (
    <section className="relative w-full max-w-container mx-auto px-5 sm:px-8 pt-6 sm:pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line/10 bg-elevated/70 text-xs font-mono text-fg-muted">
            <StatusDot label={CANDIDATE_PROFILE.availabilityStatus} />
          </div>

          <h1 className="font-display text-display-xl text-fg tracking-tight">
            {words.map((word, idx) => {
              const isLast = idx === words.length - 1;
              return (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={prefersReducedMotion ? false : { y: 14 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.48,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block mr-3 sm:mr-4 ${isLast ? "text-gradient" : ""}`}
                >
                  {word}
                </motion.span>
              );
            })}
          </h1>

          <p className="font-mono text-lg sm:text-xl font-semibold text-accent">
            {CANDIDATE_PROFILE.headline}
          </p>

          <p className="text-body-lg text-fg-muted leading-relaxed font-sans max-w-2xl">
            {CANDIDATE_PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="/projects" variant="primary" size="lg" magnetic>
              <span>See My Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button href="/playground" variant="glass" size="lg">
              <Terminal className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Try Live Demos</span>
            </Button>

            <Button href={CANDIDATE_PROFILE.github} external variant="ghost" size="lg">
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Right: Fixed-aspect 3D / Fallback Panel (zero CLS) */}
        <div className="lg:col-span-5">
          <div className="glass-blur relative w-full max-w-[560px] aspect-square mx-auto rounded-xl overflow-hidden">
            <Hero3DLoader />
          </div>
        </div>
      </div>
    </section>
  );
}
