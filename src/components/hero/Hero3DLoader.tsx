"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Hero3DFallback } from "./Hero3DFallback";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => <Hero3DFallback />,
});

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean;
  };
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function evaluate3DGate(): boolean {
  if (typeof window === "undefined") return false;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const wideEnough = window.innerWidth >= 1024;
  const enoughCores = (navigator.hardwareConcurrency ?? 0) > 4;
  const saveData = Boolean((navigator as NavigatorWithConnection).connection?.saveData);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!finePointer || !wideEnough || !enoughCores || saveData || reducedMotion) {
    return false;
  }
  return isWebGLAvailable();
}

export function Hero3DLoader() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    let idleId: number | null = null;
    let timerId: number | null = null;

    const update = () => setCanRender3D(evaluate3DGate());

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(update, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(update, 300);
    }

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: fine)");

    window.addEventListener("resize", update, { passive: true });
    reducedMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);

    return () => {
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      window.removeEventListener("resize", update);
      reducedMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
    };
  }, []);

  return canRender3D ? <Hero3D /> : <Hero3DFallback />;
}
