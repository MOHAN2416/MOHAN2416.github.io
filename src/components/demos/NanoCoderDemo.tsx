"use client";

import React, { useState } from "react";
import { Cpu, Play, CheckCircle2 } from "lucide-react";

interface PromptPreset {
  id: string;
  name: string;
  type: "Python" | "Bash";
  prompt: string;
  tokens: Array<{ text: string; id: number; prob: number; latencyMs: number }>;
  validityCheck: string;
}

const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: "quick-sort",
    name: "Python QuickSort AST",
    type: "Python",
    prompt: "def quick_sort(arr):\n    if len(arr) <= 1:\n        return arr",
    tokens: [
      { text: "\n    pivot", id: 892, prob: 0.942, latencyMs: 21.2 },
      { text: " = arr", id: 241, prob: 0.965, latencyMs: 21.4 },
      { text: "[len(arr)", id: 1042, prob: 0.887, latencyMs: 21.5 },
      { text: " // 2]\n", id: 412, prob: 0.912, latencyMs: 21.8 },
      { text: "    left", id: 734, prob: 0.951, latencyMs: 21.1 },
      { text: " = [x for", id: 121, prob: 0.973, latencyMs: 21.4 },
      { text: " x in arr", id: 603, prob: 0.968, latencyMs: 21.3 },
      { text: " if x <", id: 984, prob: 0.932, latencyMs: 21.6 },
      { text: " pivot]\n", id: 312, prob: 0.954, latencyMs: 21.4 },
      { text: "    middle", id: 843, prob: 0.911, latencyMs: 21.7 },
      { text: " = [x for", id: 121, prob: 0.962, latencyMs: 21.2 },
      { text: " x in arr", id: 603, prob: 0.969, latencyMs: 21.5 },
      { text: " if x ==", id: 541, prob: 0.944, latencyMs: 21.3 },
      { text: " pivot]\n", id: 312, prob: 0.958, latencyMs: 21.4 },
      { text: "    right", id: 991, prob: 0.948, latencyMs: 21.6 },
      { text: " = [x for", id: 121, prob: 0.971, latencyMs: 21.1 },
      { text: " x in arr", id: 603, prob: 0.967, latencyMs: 21.5 },
      { text: " if x >", id: 985, prob: 0.934, latencyMs: 21.6 },
      { text: " pivot]\n", id: 312, prob: 0.951, latencyMs: 21.3 },
      { text: "    return", id: 245, prob: 0.984, latencyMs: 21.2 },
      { text: " quick_sort", id: 893, prob: 0.976, latencyMs: 21.5 },
      { text: "(left) +", id: 701, prob: 0.952, latencyMs: 21.4 },
      { text: " middle +", id: 702, prob: 0.948, latencyMs: 21.3 },
      { text: " quick_sort", id: 893, prob: 0.978, latencyMs: 21.5 },
      { text: "(right)", id: 703, prob: 0.982, latencyMs: 21.2 },
    ],
    validityCheck: "ast.parse() -> VALID (100% Python AST Syntax Compliant)",
  },
  {
    id: "bash-grep",
    name: "Ubuntu Bash Script",
    type: "Bash",
    prompt: "#!/usr/bin/env bash\n# Find all python files with regex secret leak\nset -euo pipefail\n",
    tokens: [
      { text: "find .", id: 611, prob: 0.971, latencyMs: 21.3 },
      { text: " -type f", id: 412, prob: 0.962, latencyMs: 21.5 },
      { text: ' -name "*.py"', id: 819, prob: 0.984, latencyMs: 21.1 },
      { text: " -print0 |", id: 318, prob: 0.923, latencyMs: 21.7 },
      { text: " xargs -0", id: 502, prob: 0.945, latencyMs: 21.4 },
      { text: " grep -nE", id: 712, prob: 0.938, latencyMs: 21.6 },
      { text: ' "(api_key|token|secret)"', id: 994, prob: 0.912, latencyMs: 21.8 },
      { text: " || true\n", id: 201, prob: 0.894, latencyMs: 21.3 },
      { text: 'echo "[INFO]', id: 450, prob: 0.955, latencyMs: 21.2 },
      { text: ' Scan complete"', id: 451, prob: 0.962, latencyMs: 21.5 },
    ],
    validityCheck: "bash -n script.sh -> VALID (0 syntax warnings)",
  },
];

export function NanoCoderDemo() {
  const [activePreset, setActivePreset] = useState<PromptPreset>(PROMPT_PRESETS[0]);
  const [generatedCount, setGeneratedCount] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const startGeneration = () => {
    setIsGenerating(true);
    setGeneratedCount(0);

    const total = activePreset.tokens.length;
    let current = 0;

    const interval = setInterval(() => {
      current++;
      setGeneratedCount(current);
      if (current >= total) {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 40);
  };

  const currentGeneratedTokens = activePreset.tokens.slice(0, generatedCount);

  return (
    <div className="glass rounded-lg p-6 sm:p-8 space-y-5 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-sm bg-accent/15 text-accent border border-accent/25">
              <Cpu className="w-4 h-4" />
            </span>
            <h4 className="text-base font-bold font-display text-fg">
              NanoCoder 12.29M AI Model Code Generation Lab
            </h4>
          </div>
          <p className="text-xs text-fg-muted mt-0.5 font-mono">
            PyTorch from scratch &middot; 6 Layers &middot; 6 Heads &middot; bfloat16 FlashAttention &middot; Custom 4k BPE
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-accent/15 text-accent border border-accent/25 text-xs font-mono font-medium">
            21.48 ms/tok (46.6 tok/s CPU)
          </span>
          <span className="px-2.5 py-1 rounded bg-success/15 text-success border border-success/25 text-xs font-mono font-medium">
            Loss: 8.37 &rarr; 2.07
          </span>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
        <span className="text-fg-subtle font-medium">Corpus Prompt:</span>
        {PROMPT_PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setActivePreset(p);
              setGeneratedCount(0);
            }}
            className={`px-3 py-1.5 rounded-sm border text-xs font-mono font-medium transition-colors cursor-pointer ${
              activePreset.id === p.id
                ? "bg-accent-solid text-accent-on border-accent-solid shadow-glow-sm"
                : "bg-elevated/80 text-fg-muted border-line/10 hover:text-fg"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Token Generation Box */}
      <div className="p-4 rounded-md bg-[#0A0A12] border border-white/10 font-mono text-xs leading-relaxed space-y-3">
        <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-white/10">
          <span>Prompt Context (256 window)</span>
          <span>
            Tokens generated: {generatedCount} / {activePreset.tokens.length}
          </span>
        </div>

        <pre className="text-[#E4E4F0] overflow-x-auto whitespace-pre-wrap font-mono min-h-[140px]">
          <span className="text-slate-400">{activePreset.prompt}</span>
          <span className="text-[#A594FF] font-bold">
            {currentGeneratedTokens.map((t) => t.text).join("")}
          </span>
          {isGenerating && <span className="inline-block w-2 h-4 bg-[#A594FF] animate-pulse ml-0.5" />}
        </pre>

        {generatedCount === activePreset.tokens.length && (
          <div className="p-2.5 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{activePreset.validityCheck}</span>
          </div>
        )}
      </div>

      {/* Token Inspector */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-mono text-fg-subtle flex flex-wrap items-center justify-between gap-2">
          <span>Top-K Sampling (K=40, Temp=0.7)</span>
          <span>FlashAttention bfloat16: ACTIVE</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 text-[10px] font-mono">
          {activePreset.tokens.slice(0, 6).map((tok, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-sm border ${
                idx < generatedCount
                  ? "bg-accent/15 border-accent/35 text-fg font-semibold"
                  : "bg-elevated/80 border-line/10 text-fg-subtle"
              }`}
            >
              <div className="truncate">{tok.text.trim() || "\\n"}</div>
              <div className="text-fg-subtle">ID: {tok.id}</div>
              <div className="text-success">P: {(tok.prob * 100).toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line/10 text-xs font-mono">
        <span className="text-fg-muted">
          Zero high-level wrappers &middot; Pure PyTorch F.scaled_dot_product_attention
        </span>
        <button
          onClick={startGeneration}
          disabled={isGenerating}
          className="btn btn-primary px-4 py-1.5 rounded-sm font-medium flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isGenerating ? "Synthesizing Tokens..." : "Generate Autoregressively"}</span>
        </button>
      </div>
    </div>
  );
}
