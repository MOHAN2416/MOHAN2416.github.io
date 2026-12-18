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

class Hero3DErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <Hero3DFallback />;
    }
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function evaluate3DGate(): boolean {
  if (typeof window === "undefined") return false;
  const smallMobile = window.innerWidth < 640;
  const saveData = Boolean((navigator as NavigatorWithConnection).connection?.saveData);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (smallMobile || saveData || reducedMotion) {
    return false;
  }
  return isWebGLAvailable();
}

export function Hero3DLoader() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const update = () => setCanRender3D(evaluate3DGate());
    const rafId = window.requestAnimationFrame(update);

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    window.addEventListener("resize", update, { passive: true });
    reducedMq.addEventListener("change", update);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", update);
      reducedMq.removeEventListener("change", update);
    };
  }, []);

  return canRender3D ? (
    <Hero3DErrorBoundary>
      <Hero3D />
    </Hero3DErrorBoundary>
  ) : (
    <Hero3DFallback />
  );
}
