"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint extends Vec3 {
  sx: number;
  sy: number;
  scale: number;
}

const NODE_COUNT = 88;
const EDGE_THRESHOLD = 0.56;
const FOCAL_LENGTH = 4.2;
const RING_SEGMENTS = 72;

function buildFibonacciSphere(count: number): {
  nodes: Vec3[];
  edges: [number, number][];
} {
  const nodes: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    nodes.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
    });
  }

  const edges: [number, number][] = [];
  const threshSq = EDGE_THRESHOLD * EDGE_THRESHOLD;
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      if (dx * dx + dy * dy + dz * dz <= threshSq) {
        edges.push([i, j]);
      }
    }
  }

  return { nodes, edges };
}

function rotatePoint(p: Vec3, rotX: number, rotY: number, rotZ = 0): Vec3 {
  // Rotate around Z
  let x = p.x;
  let y = p.y;
  let z = p.z;

  if (rotZ !== 0) {
    const cz = Math.cos(rotZ);
    const sz = Math.sin(rotZ);
    const nx = x * cz - y * sz;
    const ny = x * sz + y * cz;
    x = nx;
    y = ny;
  }

  // Rotate around Y
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const rx = x * cy + z * sy;
  const rz = -x * sy + z * cy;
  x = rx;
  z = rz;

  // Rotate around X
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const ry = y * cx - z * sx;
  const rz2 = y * sx + z * cx;

  return { x, y: ry, z: rz2 };
}

function project(
  p: Vec3,
  cx: number,
  cy: number,
  radius: number
): ProjectedPoint {
  const scale = FOCAL_LENGTH / (FOCAL_LENGTH - p.z);
  return {
    ...p,
    sx: cx + p.x * radius * scale,
    sy: cy + p.y * radius * scale,
    scale,
  };
}

function getRingPoint(
  angle: number,
  ringRadius: number,
  tiltX: number,
  tiltZ: number
): Vec3 {
  const base: Vec3 = {
    x: Math.cos(angle) * ringRadius,
    y: 0,
    z: Math.sin(angle) * ringRadius,
  };
  // Tilt ring around X then Z
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const y1 = base.y * cx - base.z * sx;
  const z1 = base.y * sx + base.z * cx;

  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);
  return {
    x: base.x * cz - y1 * sz,
    y: base.x * sz + y1 * cz,
    z: z1,
  };
}

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { nodes, edges } = buildFibonacciSphere(NODE_COUNT);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let isDark = document.documentElement.dataset.theme !== "light";
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme !== "light";
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 400;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 400;
      height = container.clientHeight || 400;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
            if (reducedMotion) drawFrame(0);
          })
        : null;
    resizeObserver?.observe(container);

    let pointerActive = false;
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let hoverClientX = -9999;
    let hoverClientY = -9999;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerActive = true;
      hoverClientX = e.clientX - rect.left;
      hoverClientY = e.clientY - rect.top;
      targetPx = ((hoverClientX / rect.width) * 2 - 1) * 0.45;
      targetPy = ((hoverClientY / rect.height) * 2 - 1) * 0.45;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetPx = 0;
      targetPy = 0;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    let inView = true;
    let tabVisible = !document.hidden;
    let rafId: number | null = null;
    let startTime = performance.now();
    let pausedElapsed = 0;

    const drawRingHalves = (
      ringRadius: number,
      tiltX: number,
      tiltZ: number,
      rotX: number,
      rotY: number,
      cx: number,
      cy: number,
      spherePx: number,
      rgb: string,
      alphaFront: number,
      alphaBack: number,
      satSpeed: number,
      elapsed: number,
      drawFront: boolean
    ) => {
      const pts: ProjectedPoint[] = [];
      for (let i = 0; i <= RING_SEGMENTS; i++) {
        const a = (i / RING_SEGMENTS) * Math.PI * 2;
        const p3 = getRingPoint(a, ringRadius, tiltX, tiltZ);
        const rp = rotatePoint(p3, rotX, rotY);
        pts.push(project(rp, cx, cy, spherePx));
      }

      ctx.lineWidth = 1.25;
      for (let i = 0; i < RING_SEGMENTS; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const avgZ = (a.z + b.z) * 0.5;
        const isFront = avgZ >= 0;
        if (isFront !== drawFront) continue;

        const depthFactor = Math.max(0, Math.min(1, (avgZ + ringRadius) / (ringRadius * 2)));
        const alpha = isFront
          ? alphaFront * (0.5 + 0.5 * depthFactor)
          : alphaBack * (0.35 + 0.65 * depthFactor);

        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw 2 traveling signal satellites along the ring
      for (let s = 0; s < 2; s++) {
        const satAngle = elapsed * satSpeed + s * Math.PI;
        const p3 = getRingPoint(satAngle, ringRadius, tiltX, tiltZ);
        const rp = rotatePoint(p3, rotX, rotY);
        const isFront = rp.z >= 0;
        if (isFront !== drawFront) continue;

        const proj = project(rp, cx, cy, spherePx);
        const satRadius = (isFront ? 3.8 : 2.5) * proj.scale;

        const glow = ctx.createRadialGradient(
          proj.sx,
          proj.sy,
          0,
          proj.sx,
          proj.sy,
          satRadius * 4.5
        );
        glow.addColorStop(0, `rgba(${rgb}, ${isFront ? 0.95 : 0.45})`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, satRadius * 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isFront ? (isDark ? "#FFFFFF" : `rgb(${rgb})`) : `rgba(${rgb}, 0.65)`;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, satRadius * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFrame = (elapsed: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5 + Math.sin(elapsed * 0.9) * (reducedMotion ? 0 : 6);
      const spherePx = Math.min(width, height) * 0.255;

      const irisRgb = isDark ? "165, 148, 255" : "81, 64, 214";
      const irisSolidRgb = isDark ? "99, 83, 242" : "74, 58, 201";
      const cyanRgb = isDark ? "103, 232, 249" : "14, 116, 144";

      // Pointer easing
      curPx += (targetPx - curPx) * 0.08;
      curPy += (targetPy - curPy) * 0.08;

      const rotY = elapsed * 0.28 + curPx;
      const rotX = 0.28 + Math.sin(elapsed * 0.45) * 0.14 - curPy;

      // Ambient glow behind sphere
      const auraGrad = ctx.createRadialGradient(cx, cy, spherePx * 0.2, cx, cy, spherePx * 1.9);
      auraGrad.addColorStop(0, `rgba(${irisSolidRgb}, ${isDark ? 0.28 : 0.16})`);
      auraGrad.addColorStop(0.5, `rgba(${cyanRgb}, ${isDark ? 0.1 : 0.07})`);
      auraGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, spherePx * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Rotate and project sphere nodes
      const projected = nodes.map((n) => {
        const rp = rotatePoint(n, rotX, rotY);
        return project(rp, cx, cy, spherePx);
      });

      // Back halves of orbiting rings
      drawRingHalves(1.38, 1.06, 0.34, rotX * 0.45, rotY * 0.2, cx, cy, spherePx, irisRgb, 0.55, 0.2, 0.52, elapsed, false);
      drawRingHalves(1.62, -0.84, -0.46, rotX * 0.45, rotY * 0.2, cx, cy, spherePx, cyanRgb, 0.45, 0.16, -0.4, elapsed, false);

      // Back sphere lattice edges
      ctx.lineWidth = 0.9;
      for (let i = 0; i < edges.length; i++) {
        const a = projected[edges[i][0]];
        const b = projected[edges[i][1]];
        const avgZ = (a.z + b.z) * 0.5;
        if (avgZ >= 0) continue;

        const depth = Math.max(0, (avgZ + 1) * 0.5);
        const alpha = (isDark ? 0.16 : 0.14) * (0.35 + 0.65 * depth);
        ctx.strokeStyle = `rgba(${irisRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Inner luminous core orb
      const coreR = spherePx * 0.64;
      const coreGrad = ctx.createRadialGradient(
        cx - coreR * 0.32,
        cy - coreR * 0.34,
        coreR * 0.08,
        cx,
        cy,
        coreR
      );
      if (isDark) {
        coreGrad.addColorStop(0, "rgba(103, 232, 249, 0.55)");
        coreGrad.addColorStop(0.38, "rgba(130, 114, 252, 0.52)");
        coreGrad.addColorStop(0.76, "rgba(63, 49, 188, 0.72)");
        coreGrad.addColorStop(1, "rgba(12, 12, 24, 0.88)");
      } else {
        coreGrad.addColorStop(0, "rgba(103, 232, 249, 0.42)");
        coreGrad.addColorStop(0.45, "rgba(99, 83, 242, 0.35)");
        coreGrad.addColorStop(1, "rgba(74, 58, 201, 0.52)");
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(${irisRgb}, ${isDark ? 0.38 : 0.42})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Front sphere lattice edges
      for (let i = 0; i < edges.length; i++) {
        const a = projected[edges[i][0]];
        const b = projected[edges[i][1]];
        const avgZ = (a.z + b.z) * 0.5;
        if (avgZ < 0) continue;

        const depth = Math.min(1, avgZ);
        const alpha = (isDark ? 0.24 : 0.22) + depth * (isDark ? 0.42 : 0.36);
        ctx.strokeStyle = depth > 0.55
          ? `rgba(${cyanRgb}, ${alpha.toFixed(3)})`
          : `rgba(${irisRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9 + depth * 0.7;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Sphere nodes (subtle back-to-front brightness + hover flare)
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depth = (p.z + 1) * 0.5; // 0..1
        let hoverBoost = 0;
        if (pointerActive) {
          const dist = Math.hypot(p.sx - hoverClientX, p.sy - hoverClientY);
          if (dist < 110) {
            hoverBoost = 1 - dist / 110;
          }
        }

        const dotR = (1.15 + depth * 1.45 + hoverBoost * 1.8) * p.scale;
        const alpha = 0.16 + depth * 0.65 + hoverBoost * 0.2;
        const color = p.z > 0.35 || hoverBoost > 0.25 ? cyanRgb : irisRgb;

        if (hoverBoost > 0.2 || p.z > 0.65) {
          const halo = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, dotR * 3.4);
          halo.addColorStop(0, `rgba(${color}, ${Math.min(0.6, alpha * 0.55).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${color}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, dotR * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${color}, ${Math.min(1, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Front halves of orbiting rings + satellites
      drawRingHalves(1.38, 1.06, 0.34, rotX * 0.45, rotY * 0.2, cx, cy, spherePx, irisRgb, 0.65, 0.2, 0.52, elapsed, true);
      drawRingHalves(1.62, -0.84, -0.46, rotX * 0.45, rotY * 0.2, cx, cy, spherePx, cyanRgb, 0.52, 0.16, -0.4, elapsed, true);
    };

    if (reducedMotion) {
      drawFrame(0.6);
      return () => {
        themeObserver.disconnect();
        resizeObserver?.disconnect();
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      };
    }

    const loop = (now: number) => {
      if (!inView || !tabVisible) {
        rafId = null;
        return;
      }
      const elapsed = pausedElapsed + (now - startTime) * 0.001;
      drawFrame(elapsed);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafId !== null || !inView || !tabVisible) return;
      startTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        pausedElapsed += (performance.now() - startTime) * 0.001;
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              inView = entry.isIntersecting;
              if (inView && tabVisible) startLoop();
              else stopLoop();
            },
            { threshold: 0.05 }
          )
        : null;
    io?.observe(container);

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (inView && tabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      io?.disconnect();
      themeObserver.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-hero-3d="canvas"
      className="w-full h-full relative"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
