"use client";

import React, { useEffect, useRef } from "react";

export function AmbientBackground() {
  const auroraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = auroraRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let activeHover = false;
    let rafId: number | null = null;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let targetZoom = 1;
    let currentZoom = 1;

    let targetScroll = window.scrollY;
    let currentScroll = targetScroll;
    let targetEnergy = 0;
    let currentEnergy = 0;

    const applyVars = (
      x: number,
      y: number,
      zoom: number,
      scrollY: number,
      energy: number
    ) => {
      if (canHover) {
        el.style.setProperty("--grid-mx", `${x.toFixed(1)}px`);
        el.style.setProperty("--grid-my", `${y.toFixed(1)}px`);
        el.style.setProperty("--grid-zoom", zoom.toFixed(4));
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      const parallaxPx = -((scrollY * 0.28) % 56);
      const auroraShiftPx = -(progress * 80);

      el.style.setProperty("--scroll-grid-y", `${parallaxPx.toFixed(2)}px`);
      el.style.setProperty("--scroll-progress", progress.toFixed(4));
      el.style.setProperty("--scroll-energy", energy.toFixed(3));
      el.style.setProperty("--scroll-aurora-y", `${auroraShiftPx.toFixed(1)}px`);
    };

    const tick = () => {
      const dx = canHover ? targetX - currentX : 0;
      const dy = canHover ? targetY - currentY : 0;
      const dz = canHover ? targetZoom - currentZoom : 0;
      const dScroll = targetScroll - currentScroll;

      targetEnergy *= 0.92;
      if (targetEnergy < 0.005) targetEnergy = 0;
      const dEnergy = targetEnergy - currentEnergy;

      if (
        Math.abs(dx) <= 0.35 &&
        Math.abs(dy) <= 0.35 &&
        Math.abs(dz) <= 0.001 &&
        Math.abs(dScroll) <= 0.5 &&
        Math.abs(dEnergy) <= 0.004 &&
        currentEnergy <= 0.006 &&
        targetEnergy === 0
      ) {
        currentX = targetX;
        currentY = targetY;
        currentZoom = targetZoom;
        currentScroll = targetScroll;
        currentEnergy = 0;
        applyVars(currentX, currentY, currentZoom, currentScroll, currentEnergy);
        rafId = null;
        return;
      }

      if (canHover) {
        currentX += dx * 0.16;
        currentY += dy * 0.16;
        currentZoom += dz * 0.12;
      }
      currentScroll += dScroll * 0.16;
      currentEnergy += dEnergy * 0.2;

      applyVars(currentX, currentY, currentZoom, currentScroll, currentEnergy);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;
      targetZoom = 1.14;

      if (!activeHover) {
        activeHover = true;
        currentX = targetX;
        currentY = targetY;
        applyVars(currentX, currentY, currentZoom, currentScroll, currentEnergy);
        el.style.setProperty("--grid-hover", "1");
      }

      scheduleTick();
    };

    const handlePointerLeave = () => {
      activeHover = false;
      targetZoom = 1;
      el.style.setProperty("--grid-hover", "0");
      if (currentZoom !== 1) {
        scheduleTick();
      }
    };

    const handleScroll = () => {
      const nextScroll = window.scrollY;
      const delta = Math.abs(nextScroll - targetScroll);
      targetScroll = nextScroll;
      targetEnergy = Math.min(1, Math.max(targetEnergy, Math.min(1, delta / 45 + 0.38)));
      scheduleTick();
    };

    // Sync initial scroll position on mount without pulsing energy
    applyVars(currentX, currentY, currentZoom, currentScroll, 0);

    window.addEventListener("scroll", handleScroll, { passive: true });
    if (canHover) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (canHover) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
        window.removeEventListener("blur", handlePointerLeave);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={auroraRef} aria-hidden="true" className="aurora">
      <div className="aurora-scroll-depth">
        <div className="aurora-blob aurora-blob-iris -top-44 -left-36 w-[620px] h-[620px] animate-aurora-a" />
        <div className="aurora-blob aurora-blob-cyan top-[18%] -right-44 w-[560px] h-[560px] animate-aurora-b" />
        <div className="aurora-blob aurora-blob-violet -bottom-52 left-[28%] w-[640px] h-[640px] animate-aurora-c" />
      </div>
      <div className="aurora-grid-mask">
        <div className="aurora-grid-zoom">
          <div className="aurora-grid-parallax">
            <div className="aurora-grid animate-grid-drift" />
          </div>
        </div>
        <div className="aurora-grid-scroll">
          <div className="aurora-grid-zoom">
            <div className="aurora-grid-parallax">
              <div className="aurora-grid aurora-grid-glow animate-grid-drift" />
            </div>
          </div>
        </div>
        <div className="aurora-grid-scroll-halo" />
        <div className="aurora-grid-hover">
          <div className="aurora-grid-zoom">
            <div className="aurora-grid-parallax">
              <div className="aurora-grid aurora-grid-glow animate-grid-drift" />
            </div>
          </div>
        </div>
        <div className="aurora-grid-halo" />
        <div className="aurora-grid-beam-x animate-grid-beam-x" />
        <div className="aurora-grid-beam-y animate-grid-beam-y" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 68%, rgb(var(--base) / 0.28) 100%)",
        }}
      />
    </div>
  );
}
