"use client";

import React, { useState } from "react";
import { Eye, Camera, CheckCircle2, AlertTriangle, RefreshCw, Sun, Moon, Shield } from "lucide-react";

interface PipelineStageState {
  name: string;
  expectedMs: number;
  measuredMs?: number;
  status: "idle" | "running" | "passed" | "fallback";
  details: string;
}

const INITIAL_STAGES: PipelineStageState[] = [
  { name: "Camera Acquisition (V4L2)", expectedMs: 110, status: "idle", details: "Snaps image from sensor (~110 ms)" },
  { name: "Face Detection (YuNet ONNX)", expectedMs: 32, status: "idle", details: "Locates face in camera frame (~32 ms)" },
  { name: "Presentation Attack Detection", expectedMs: 48, status: "idle", details: "Checks for real face vs. screen or photo spoof (~48 ms)" },
  { name: "Feature Extraction (ArcFace)", expectedMs: 65, status: "idle", details: "Extracts facial feature measurements (~65 ms)" },
  { name: "Vault Cosine Matching", expectedMs: 2, status: "idle", details: "Matches features against encrypted profile (< 2 ms)" },
];

export function BlinkHudDemo() {
  const [luminance, setLuminance] = useState<number>(48);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [stages, setStages] = useState<PipelineStageState[]>(INITIAL_STAGES);
  const [totalTime, setTotalTime] = useState<number | null>(null);
  const [authOutcome, setAuthOutcome] = useState<"idle" | "success" | "fallback">("idle");

  const isIrActive = luminance < 35;
  const activeDevice = isIrActive ? "/dev/video2 (Zero-Light IR 640x360)" : "/dev/video0 (RGB Sensor 640x480)";

  const runAuthentication = (simulateOffline = false) => {
    setIsAuthenticating(true);
    setAuthOutcome("idle");
    setTotalTime(null);

    if (simulateOffline) {
      setTimeout(() => {
        setIsAuthenticating(false);
        setAuthOutcome("fallback");
        setTotalTime(12); // < 15ms fallback
      }, 150);
      return;
    }

    setStages(INITIAL_STAGES.map((s) => ({ ...s, status: "idle", measuredMs: undefined })));

    let cumulativeMs = 0;
    const runStage = (index: number) => {
      if (index >= INITIAL_STAGES.length) {
        setIsAuthenticating(false);
        setAuthOutcome("success");
        setTotalTime(Math.round(cumulativeMs + 540)); // Total cold auth cycle ~800ms
        return;
      }

      setStages((prev) =>
        prev.map((s, i) => (i === index ? { ...s, status: "running" } : s))
      );

      const jitter = (Math.random() - 0.5) * 6;
      const stageDuration = Math.round(INITIAL_STAGES[index].expectedMs + jitter);
      cumulativeMs += stageDuration;

      setTimeout(() => {
        setStages((prev) =>
          prev.map((s, i) =>
            i === index ? { ...s, status: "passed", measuredMs: stageDuration } : s
          )
        );
        runStage(index + 1);
      }, 130);
    };

    runStage(0);
  };

  return (
    <div className="glass rounded-lg p-6 sm:p-8 space-y-6 font-sans">
      {/* Sensor Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-sm bg-success/15 text-success border border-success/25">
              <Eye className="w-4 h-4" />
            </span>
            <h4 className="text-base font-bold font-display text-fg">
              BLINK Linux Face Login &amp; Fake-Face Defense Simulator
            </h4>
          </div>
          <p className="text-xs text-fg-muted mt-0.5 font-mono">
            Native C-PAM (<code>pam_blink.so</code>) &middot; Ubuntu 26.04 LTS &middot; GDM &amp; sudo
          </p>
        </div>

        <div className="flex items-center gap-3 bg-elevated/80 p-2.5 rounded-sm border border-line/10 text-xs">
          <Camera className={`w-4 h-4 ${isIrActive ? "text-warning" : "text-success"}`} />
          <div>
            <div className="text-[10px] text-fg-subtle uppercase tracking-wider font-mono">Active Device</div>
            <div className={`font-mono font-bold ${isIrActive ? "text-warning" : "text-success"}`}>
              {activeDevice}
            </div>
          </div>
          {isIrActive && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-warning/15 text-warning border border-warning/25 font-mono font-medium animate-pulse">
              IR Active
            </span>
          )}
        </div>
      </div>

      {/* Ambient Luminance Slider */}
      <div className="bg-elevated/80 p-4 rounded-md border border-line/10 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-fg font-semibold flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-warning" />
            Ambient Luminance: <strong className="text-accent">{luminance} lux</strong>
          </span>
          <span className="text-fg-subtle text-[11px]">
            Threshold: &lt;35 lux triggers automatic IR camera failover
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Moon className="w-4 h-4 text-fg-subtle" />
          <input
            type="range"
            min="0"
            max="100"
            value={luminance}
            onChange={(e) => setLuminance(parseInt(e.target.value))}
            className="w-full accent-accent-solid h-1.5 bg-line/15 rounded-lg cursor-pointer"
          />
          <Sun className="w-4 h-4 text-warning" />
        </div>
      </div>

      {/* Visual Reticle & Latency Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Reticle */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-md bg-[#0A0A12] border border-white/10 relative overflow-hidden">
          <div className="relative w-40 h-40 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
            {isAuthenticating && (
              <div className="absolute inset-0 rounded-full border-2 border-[#A594FF] border-t-transparent animate-spin" />
            )}
            <div
              className={`w-28 h-28 rounded-full border ${
                authOutcome === "success"
                  ? "border-emerald-400 bg-emerald-500/15"
                  : isIrActive
                  ? "border-amber-400 bg-amber-500/15"
                  : "border-white/20 bg-white/5"
              } flex flex-col items-center justify-center transition-all duration-200`}
            >
              <Eye
                className={`w-10 h-10 transition-all ${
                  authOutcome === "success"
                    ? "text-emerald-400 scale-110"
                    : isAuthenticating
                    ? "text-[#A594FF] scale-105 animate-pulse"
                    : isIrActive
                    ? "text-amber-400"
                    : "text-slate-400"
                }`}
              />
              <span className="text-[10px] font-mono text-slate-300 mt-1 font-semibold">
                {isAuthenticating ? "SCANNING" : authOutcome === "success" ? "MATCHED" : "READY"}
              </span>
            </div>
          </div>

          <div className="mt-4 text-center font-mono text-xs">
            <div className="text-slate-300 font-semibold">$ sudo apt update</div>
            {isAuthenticating ? (
              <div className="text-[#A594FF] mt-1 flex items-center justify-center gap-1.5 animate-pulse font-medium">
                <RefreshCw className="w-3 h-3 animate-spin" />
                pam_authenticate: probing /run/blink.sock...
              </div>
            ) : authOutcome === "success" ? (
              <div className="text-emerald-400 mt-1 font-bold flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                [PAM_SUCCESS] Sudo Authorized in {totalTime}ms
              </div>
            ) : authOutcome === "fallback" ? (
              <div className="text-amber-300 mt-1 font-semibold flex items-center justify-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                Daemon offline &rarr; Password fallback ({totalTime}ms)
              </div>
            ) : (
              <div className="text-slate-400 mt-1">Awaiting sudo prompt trigger</div>
            )}
          </div>
        </div>

        {/* Stage Latency Breakdown */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono text-fg-subtle font-semibold uppercase">
            <span>Hardware Pipeline Stages</span>
            <span>Latency</span>
          </div>

          <div className="space-y-2">
            {stages.map((stage, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-sm border text-xs transition-all ${
                  stage.status === "running"
                    ? "bg-accent/15 border-accent/35 text-fg"
                    : stage.status === "passed"
                    ? "bg-success/10 border-success/30 text-fg"
                    : "bg-elevated/80 border-line/10 text-fg-muted"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {stage.status === "passed" ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    ) : stage.status === "running" ? (
                      <RefreshCw className="w-3.5 h-3.5 text-accent animate-spin shrink-0" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-line/20 shrink-0" />
                    )}
                    <span className="font-semibold text-fg">{stage.name}</span>
                  </div>
                  <span className="font-mono font-bold">
                    {stage.measuredMs ? `~${stage.measuredMs} ms` : `~${stage.expectedMs} ms`}
                  </span>
                </div>
                <div className="text-[11px] text-fg-subtle ml-5 mt-0.5">{stage.details}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line/10">
        <span className="text-xs text-fg-muted">
          Click button to run live Linux PAM authentication or simulate offline daemon:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => runAuthentication(true)}
            disabled={isAuthenticating}
            className="btn btn-glass px-3 py-1.5 rounded-sm text-xs font-mono"
          >
            Simulate Daemon Offline (&lt;15ms fallback)
          </button>
          <button
            onClick={() => runAuthentication(false)}
            disabled={isAuthenticating}
            className="btn btn-primary px-4 py-1.5 rounded-sm text-xs font-semibold flex items-center gap-1.5"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Trigger Sudo Biometric Auth (~800ms)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
