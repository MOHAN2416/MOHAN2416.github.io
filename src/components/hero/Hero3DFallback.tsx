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
        className="absolute w-[84%] h-[84%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--accent-solid) / 0.28) 0%, rgb(var(--cyan) / 0.12) 44%, transparent 72%)",
        }}
      />
      <div
        className="absolute w-[60%] h-[60%] rounded-full translate-x-6 -translate-y-4"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--cyan) / 0.2) 0%, transparent 68%)",
        }}
      />

      {/* Tilted orbital rings */}
      <div
        className="absolute w-[82%] h-[82%] rounded-full border border-accent/35"
        style={{ transform: "rotateX(64deg) rotateZ(24deg)" }}
      >
        <div className="w-full h-full rounded-full animate-[spin_18s_linear_infinite]">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent shadow-glow-sm" />
        </div>
      </div>

      <div
        className="absolute w-[68%] h-[68%] rounded-full border border-cyan/30"
        style={{ transform: "rotateX(-58deg) rotateZ(-32deg)" }}
      >
        <div className="w-full h-full rounded-full animate-[spin_24s_linear_infinite_reverse]">
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan" />
        </div>
      </div>

      {/* Rotating geodesic wireframe shell */}
      <svg
        viewBox="0 0 200 200"
        className="absolute w-[58%] h-[58%] text-accent/45 animate-[spin_36s_linear_infinite]"
        fill="none"
      >
        <polygon
          points="100,12 176,56 176,144 100,188 24,144 24,56"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <polygon
          points="100,32 158,66 158,134 100,168 42,134 42,66"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
        <line x1="24" y1="56" x2="176" y2="144" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
        <line x1="176" y1="56" x2="24" y2="144" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
      </svg>

      {/* Central faceted orb core */}
      <div
        className="relative w-[38%] h-[38%] rounded-full animate-float-slow border border-accent/45 shadow-glow overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, rgb(var(--cyan) / 0.65) 0%, rgb(var(--accent) / 0.6) 36%, rgb(var(--accent-solid) / 0.92) 72%, rgb(var(--base) / 0.96) 100%)",
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-45" fill="none">
          <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" stroke="white" strokeWidth="1" />
          <line x1="50" y1="6" x2="50" y2="94" stroke="white" strokeWidth="0.8" />
          <line x1="12" y1="28" x2="88" y2="72" stroke="white" strokeWidth="0.8" />
          <line x1="88" y1="28" x2="12" y2="72" stroke="white" strokeWidth="0.8" />
        </svg>
      </div>
    </div>
  );
}
