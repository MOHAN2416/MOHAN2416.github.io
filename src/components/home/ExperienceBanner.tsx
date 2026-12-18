"use client";

import React from "react";
import { ArrowRight, Trophy } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

export function ExperienceBanner() {
  return (
    <section className="w-full max-w-container mx-auto px-5 sm:px-8">
      <GlassCard enableTilt={false} className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--warning) / 0.16) 0%, transparent 70%)",
          }}
        />
        <div className="relative p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3.5 max-w-3xl">
            <Tag variant="warning">
              <Trophy className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
              <span>National Hackathon Winner &amp; AI Industry Experience</span>
            </Tag>
            <h3 className="font-display text-display-sm text-fg">
              1st Place in National Hackathon &amp; AI Model Training Experience
            </h3>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed font-sans">
              Won 1st place among 97 engineering teams in the FLASH National Hackathon for our healthcare platform. Experience fine-tuning open-source AI models like Llama and Mistral on cloud GPU clusters.
            </p>
          </div>

          <Button
            href="/experience"
            variant="primary"
            size="lg"
            className="shrink-0 self-start md:self-center"
          >
            <span>See Experience &amp; Awards</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </GlassCard>
    </section>
  );
}
