"use client";

import React from "react";

export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="aurora">
      <div className="aurora-blob aurora-blob-iris -top-44 -left-36 w-[620px] h-[620px] animate-aurora-a" />
      <div className="aurora-blob aurora-blob-cyan top-[18%] -right-44 w-[560px] h-[560px] animate-aurora-b" />
      <div className="aurora-blob aurora-blob-violet -bottom-52 left-[28%] w-[640px] h-[640px] animate-aurora-c" />
      <div className="aurora-grid-mask">
        <div className="aurora-grid animate-grid-drift" />
        <div className="aurora-grid-beam-x animate-grid-beam-x" />
        <div className="aurora-grid-beam-y animate-grid-beam-y" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 50% 0%, transparent 45%, rgb(var(--base) / 0.72) 100%)",
        }}
      />
    </div>
  );
}
