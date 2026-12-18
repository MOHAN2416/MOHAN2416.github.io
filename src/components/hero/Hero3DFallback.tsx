import React from "react";

export function Hero3DFallback() {
  return (
    <div
      aria-hidden="true"
      data-hero-3d="fallback"
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
    >
      {/* Layered radial ambient halos (static gradients, zero animated blur) */}
      <div
        className="absolute w-[82%] h-[82%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--accent-solid) / 0.28) 0%, rgb(var(--cyan) / 0.12) 42%, transparent 72%)",
        }}
      />
      <div
        className="absolute w-[60%] h-[60%] rounded-full translate-x-6 -translate-y-4"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--cyan) / 0.22) 0%, transparent 68%)",
        }}
      />

      {/* Faint orbital rings */}
      <div className="absolute w-[76%] h-[76%] rounded-full border border-accent/20 rotate-12" />
      <div className="absolute w-[58%] h-[58%] rounded-full border border-cyan/20 -rotate-12" />

      {/* Central glassmorphic core orb */}
      <div
        className="relative w-[38%] h-[38%] rounded-full animate-float-slow border border-accent/35 shadow-glow"
        style={{
          background:
            "radial-gradient(circle at 32% 30%, rgb(var(--cyan) / 0.55) 0%, rgb(var(--accent) / 0.55) 38%, rgb(var(--accent-solid) / 0.85) 75%, rgb(var(--base) / 0.95) 100%)",
        }}
      >
        <div
          className="absolute inset-[18%] rounded-full border border-white/25"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.45) 0%, transparent 65%)",
          }}
        />
      </div>
    </div>
  );
}
