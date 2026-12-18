"use client";

import React, { useState, useEffect, useRef } from "react";
import { CANDIDATE_PROFILE, EXPERIENCE_ITEMS, EDUCATION_ITEMS, PROJECTS, SKILL_CATEGORIES } from "@/lib/data";
import { X, Printer, Copy, Check, FileText, Download } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# ${CANDIDATE_PROFILE.name}
**${CANDIDATE_PROFILE.headline}**
Location: ${CANDIDATE_PROFILE.location} | Email: ${CANDIDATE_PROFILE.email} | Phone: ${CANDIDATE_PROFILE.phone} | GitHub: ${CANDIDATE_PROFILE.github}

---

## PROFESSIONAL SUMMARY
${CANDIDATE_PROFILE.summary}

---

## EDUCATION
- **Amrita Vishwa Vidyapeetham, Chennai, India** — B.Tech in Computer Science & Engineering (2024–2028), CGPA: 7.02/10.0
- **Sri Chaitanya Junior College, Hyderabad, India** — Class XII MPC (2023–2024), Aggregate: 88.7%

---

## PROFESSIONAL EXPERIENCE
- **AI Intern @ LiveAI** (02/2025 – 04/2025 | Remote)
  - Fine-tuned open-source LLMs (Llama 3, Mistral) using the Hugging Face ecosystem.
  - Implemented Parameter-Efficient Fine-Tuning (PEFT) and LoRA adapters on Google Colab/GPU runtimes, reducing VRAM by over 60%.
  - Built tokenization, dataset formatting, and supervised fine-tuning (SFT) evaluation workflows.

---

## MAJOR HONORS & AWARDS
- 🏆 **Winner (1st Place among 97 Teams) — FLASH National Hackathon (2024)**: Built PillPal medication adherence and prescription reminder platform.

---

## FLAGSHIP PROJECTS
1. **VIDURA** (https://github.com/MOHAN2416/VIDURA): Safe offline AI coding assistant. 22,423 lines of code, 456/456 tests passing in 6.57s.
2. **NanoCoder** (https://github.com/MOHAN2416/NanoCoder): 12.29M-parameter AI coding model built from scratch in PyTorch. 21.48 ms/token CPU speed.
3. **BLINK** (https://github.com/MOHAN2416/BLINK): Fast face login for Linux with photo-spoofing defense. ~800ms login, 78 tests passing.
4. **VARUNA** (https://github.com/MOHAN2416/VARUNA): Maritime shipping cost predictor and route planner with 10k-scenario risk tests. 177ms pipeline, 273 tests passing.
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-md overflow-y-auto print:static print:p-0 print:bg-white"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae"
        onClick={(e) => e.stopPropagation()}
        className="glass-blur relative w-full max-w-4xl rounded-lg overflow-hidden flex flex-col max-h-[92vh] font-sans print:max-h-none print:border-0 print:shadow-none print:bg-white"
      >
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 bg-elevated/85 border-b border-line/10 print:hidden">
          <div className="text-xs font-mono text-fg-muted flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" aria-hidden="true" />
            <span className="font-semibold text-fg">{CANDIDATE_PROFILE.name} — Curriculum Vitae</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={withBasePath("/Mutyala_Mohan_Surendra_Resume.pdf")}
              download="Mutyala_Mohan_Surendra_Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-base/80 hover:border-accent/40 text-fg text-xs font-mono font-medium border border-line/10 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Official PDF (/Mutyala_Mohan_Surendra_Resume.pdf)</span>
            </a>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-base/80 hover:border-accent/40 text-fg-muted hover:text-fg text-xs font-mono border border-line/10 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5 text-fg-subtle" />}
              <span>{copied ? "Copied!" : "Copy Markdown"}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-on text-xs font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-sm hover:bg-line/[0.08] text-fg-subtle hover:text-fg transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-7 bg-white text-zinc-800 text-xs sm:text-sm leading-relaxed">
          {/* Header */}
          <div className="space-y-1.5 border-b border-zinc-200 pb-5">
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-zinc-900 tracking-tight">
              {CANDIDATE_PROFILE.name}
            </h1>
            <div className="text-sm font-semibold text-cobalt-600 font-mono">
              {CANDIDATE_PROFILE.headline}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-mono pt-1">
              <span>{CANDIDATE_PROFILE.location}</span>
              <span>&bull;</span>
              <a href={`mailto:${CANDIDATE_PROFILE.email}`} className="text-cobalt-600 hover:underline">
                {CANDIDATE_PROFILE.email}
              </a>
              <span>&bull;</span>
              <span>{CANDIDATE_PROFILE.phone}</span>
              <span>&bull;</span>
              <a
                href={CANDIDATE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-800 hover:underline font-semibold"
              >
                github.com/MOHAN2416
              </a>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Executive Profile
            </h2>
            <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed">
              {CANDIDATE_PROFILE.summary}
            </p>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Professional Experience
            </h2>
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="font-bold text-zinc-900 text-sm">{item.role} &mdash; {item.company}</span>
                  <span className="text-zinc-500">{item.period} | {item.location}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-zinc-700 text-xs pl-1">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Education
            </h2>
            {EDUCATION_ITEMS.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="font-bold text-zinc-900 text-sm">{edu.degree}</span>
                  <span className="text-emerald-700 font-semibold">{edu.score}</span>
                </div>
                <div className="text-xs text-zinc-500 font-mono">
                  {edu.institution} &bull; {edu.period} &bull; {edu.location}
                </div>
                {edu.coursework && (
                  <div className="text-[11px] text-zinc-600 pt-0.5 font-mono">
                    <span className="text-zinc-400">Relevant Coursework:</span> {edu.coursework.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Honors & Hackathon */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Honors & National Awards
            </h2>
            <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-zinc-800 space-y-1">
              <div className="font-bold text-amber-800 font-mono text-sm">
                🏆 Winner (1st Place out of 97 Teams) — FLASH National Hackathon (2024)
              </div>
              <p className="text-zinc-700">
                Built PillPal, a medicine reminder and automatic prescription reader app in 36 hours, winning 1st place out of 97 university teams across India.
              </p>
            </div>
          </div>

          {/* Flagship Projects Highlights */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Key Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              {PROJECTS.map((p) => (
                <div key={p.id} className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-900">{p.title}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">{p.testsCount}</span>
                  </div>
                  <div className="text-[11px] text-cobalt-600">{p.tagline}</div>
                  <div className="text-[10px] text-zinc-500 pt-1">
                    Tech: {p.techStack.slice(0, 4).join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt-700">
              Technical Skills Matrix
            </h2>
            <div className="space-y-1.5 text-xs font-mono">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <span className="text-zinc-900 font-bold sm:w-44 shrink-0">{cat.category}:</span>
                  <span className="text-zinc-600">{cat.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-elevated/85 border-t border-line/10 flex items-center justify-between text-xs font-mono text-fg-subtle print:hidden">
          <span>Targeting: Software Engineer, AI Developer, Full-Stack Developer Internships &amp; Roles</span>
          <button
            type="button"
            onClick={onClose}
            className="text-fg-muted hover:text-fg font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
