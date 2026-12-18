"use client";

import React, { useEffect, useRef } from "react";

export function AmbientBackground() {
  const gridMaskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridMaskRef.current;
    if (!el) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    let active = false;
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyVars = (x: number, y: number) => {
      el.style.setProperty("--grid-mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--grid-my", `${y.toFixed(1)}px`);
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) <= 0.35 && Math.abs(dy) <= 0.35) {
        currentX = targetX;
        currentY = targetY;
        applyVars(currentX, currentY);
        rafId = null;
        return;
      }

      currentX += dx * 0.18;
      currentY += dy * 0.18;
      applyVars(currentX, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        applyVars(currentX, currentY);
        el.style.setProperty("--grid-hover", "1");
        return;
      }

      el.style.setProperty("--grid-hover", "1");
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerLeave = () => {
      active = false;
      el.style.setProperty("--grid-hover", "0");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="aurora">
      <div className="aurora-blob aurora-blob-iris -top-44 -left-36 w-[620px] h-[620px] animate-aurora-a" />
      <div className="aurora-blob aurora-blob-cyan top-[18%] -right-44 w-[560px] h-[560px] animate-aurora-b" />
      <div className="aurora-blob aurora-blob-violet -bottom-52 left-[28%] w-[640px] h-[640px] animate-aurora-c" />
      <div ref={gridMaskRef} className="aurora-grid-mask">
        <div className="aurora-grid animate-grid-drift" />
        <div className="aurora-grid-hover">
          <div className="aurora-grid aurora-grid-glow animate-grid-drift" />
        </div>
        <div className="aurora-grid-halo" />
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
