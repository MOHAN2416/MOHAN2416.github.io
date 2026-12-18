import React from "react";
import { PROJECTS } from "@/lib/data";

const UNIQUE_TECH = Array.from(new Set(PROJECTS.flatMap((p) => p.techStack)));

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies"
      className="w-full max-w-container mx-auto px-5 sm:px-8"
    >
      <div
        className="relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]"
      >
        <div className="flex items-center gap-3 w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:justify-center">
          {UNIQUE_TECH.map((tech) => (
            <span
              key={`a-${tech}`}
              className="shrink-0 px-3.5 py-1.5 rounded-full border border-line/10 bg-elevated/75 text-xs font-mono text-fg-muted"
            >
              {tech}
            </span>
          ))}
          {UNIQUE_TECH.map((tech) => (
            <span
              key={`b-${tech}`}
              aria-hidden="true"
              className="shrink-0 px-3.5 py-1.5 rounded-full border border-line/10 bg-elevated/75 text-xs font-mono text-fg-muted motion-reduce:hidden"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
