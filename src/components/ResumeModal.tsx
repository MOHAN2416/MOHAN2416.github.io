"use client";

import React, { useState, useRef } from "react";
import { CANDIDATE_PROFILE, EXPERIENCE_ITEMS, VIRTUAL_EXPERIENCE_ITEMS, EDUCATION_ITEMS, PROJECTS, SKILL_CATEGORIES } from "@/lib/data";
import { X, Printer, Copy, Check, FileText, Download } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
import { useDialogFocus } from "@/lib/useDialogFocus";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useDialogFocus({
    isOpen,
    containerRef: modalRef,
    onClose,
  });

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# ${CANDIDATE_PROFILE.name}
**${CANDIDATE_PROFILE.headline}**
Email: ${CANDIDATE_PROFILE.email} | Phone: ${CANDIDATE_PROFILE.phone} | LinkedIn: ${CANDIDATE_PROFILE.linkedin} | GitHub: ${CANDIDATE_PROFILE.github}

---

## ABOUT
${CANDIDATE_PROFILE.summary}

---

## EDUCATION
- **Amrita Vishwa Vidyapeetham, Chennai** (2024–2028 | Chennai, India)
  - B.Tech in Computer Science and Engineering (AI & ML); CGPA: 7.04
  - Relevant Coursework: Computer Vision, Big Data, Speech Processing, Machine Learning, Deep Learning, Natural Language Processing, Operating Systems, Computer Networks, DBMS, Cloud Computing, Object-Oriented Programming, Data Structures and Algorithms.
- **Sri Chaitanya Junior College** (2023–2024 | Hyderabad, India)
  - Class XII (Senior Secondary); Aggregate Score: 88.7%

---

## EXPERIENCE
- **LiveAI — Artificial Intelligence Intern** (Feb 2025 – Apr 2025 | Remote)
  - Ran fine-tuning experiments on open-source LLMs (Llama, Mistral) using Hugging Face (transformers, datasets, trl).
  - Applied PEFT and LoRA to fit fine-tuning within limited GPU memory.
  - Built dataset formatting and supervised fine-tuning (SFT) evaluation pipelines on Google Colab to monitor convergence.

---

## VIRTUAL EXPERIENCE
- **BCG X Data Science**: Analyzed customer churn using Python, Pandas and NumPy; trained a Random Forest model achieving 50% recall. Applied business problem framing, EDA, feature engineering and model evaluation.
- **BCG GenAI**: Analyzed 10-K and 10-Q financial documents and developed a GenAI chatbot to extract financial insights.
- **Tata GenAI Powered Data Analytics**: Performed customer risk profiling and delinquency prediction, developing responsible AI-driven collections recommendations.

---

## PROJECTS
1. **NanoCoder — 12.29M-Parameter GPT Transformer From Scratch** (https://github.com/MOHAN2416/NanoCoder): 6-layer, 12.29M-param PyTorch GPT with 4,096-token BPE tokenizer; 21.48 ms/token CPU inference, 60% syntax-valid Bash and 45% Python completions.
2. **TRACE-LM — Hidden-State Anomaly Detection in Frozen LLMs** (https://github.com/MOHAN2416/TRACE_LM): Extracted 92 features from GPT-2-medium hidden states; trained logistic-regression anomaly detector achieving 0.769 ROC-AUC across 95 responses.
3. **VIDURA — Local-First Self-Developing AI Assistant** (https://github.com/MOHAN2416/VIDURA): 5-tier model routing, AST-based code indexing, hybrid RAG with 128-dim embeddings (45.44 ms Top-K retrieval), validated across 456 tests.

---

## ACHIEVEMENTS & CERTIFICATIONS
- **Winner (1st Place among 97 Teams), FLASH National Hackathon**: full-stack medication adherence platform.
- **Certifications**: LiveAI Fine-tuning Large Language Models (20 h) | LiveAI AI Agents Course (20 h) | Coursera Coding for Everyone: C and C++ Specialization (UC Santa Cruz) | Programming using Java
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
        ref={modalRef}
        tabIndex={-1}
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
            <div className="text-sm font-semibold text-[#2563EB] font-mono">
              {CANDIDATE_PROFILE.headline}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-mono pt-1">
              <span>{CANDIDATE_PROFILE.location}</span>
              <span>&bull;</span>
              <a href={`mailto:${CANDIDATE_PROFILE.email}`} className="text-[#2563EB] hover:underline">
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
              <span>&bull;</span>
              <a
                href={CANDIDATE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] hover:underline font-semibold"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* About */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              About
            </h2>
            <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed">
              {CANDIDATE_PROFILE.summary}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Education
            </h2>
            {EDUCATION_ITEMS.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-baseline font-mono text-xs gap-2">
                  <span className="font-bold text-zinc-900 text-sm">{edu.degree}</span>
                  <span className="text-emerald-700 font-semibold shrink-0">{edu.score}</span>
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

          {/* Professional Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Experience
            </h2>
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline font-mono text-xs gap-2">
                  <span className="font-bold text-zinc-900 text-sm">{item.role} &mdash; {item.company}</span>
                  <span className="text-zinc-500 shrink-0">{item.period} | {item.location}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-zinc-700 text-xs pl-1">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Virtual Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Virtual Experience
            </h2>
            <div className="space-y-3">
              {VIRTUAL_EXPERIENCE_ITEMS.map((vItem, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-bold text-zinc-900 text-xs sm:text-sm font-mono">{vItem.title}</div>
                  <ul className="list-disc list-inside space-y-0.5 text-zinc-700 text-xs pl-1">
                    {vItem.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements & Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Achievements &amp; Certifications
            </h2>
            <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-zinc-800 space-y-1.5">
              <div className="font-bold text-amber-800 font-mono text-sm">
                Winner (1st Place among 97 Teams), FLASH National Hackathon
              </div>
              <p className="text-zinc-700">
                Full-stack medication adherence platform (PillPal), winning 1st place overall out of 97 competing teams.
              </p>
            </div>
            <p className="text-[11px] font-mono text-zinc-600 pt-1">
              <strong className="text-zinc-900">Certifications:</strong> LiveAI Fine-tuning Large Language Models (20 h) &bull; LiveAI AI Agents Course (20 h) &bull; Coursera Coding for Everyone: C and C++ Specialization (UC Santa Cruz) &bull; Programming using Java
            </p>
          </div>

          {/* Flagship Projects Highlights */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Key Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              {PROJECTS.map((p) => (
                <div key={p.id} className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-900">{p.title}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">{p.testsCount}</span>
                  </div>
                  <div className="text-[11px] text-[#2563EB]">{p.tagline}</div>
                  <div className="text-[10px] text-zinc-500 pt-1">
                    Tech: {p.techStack.slice(0, 4).join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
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
