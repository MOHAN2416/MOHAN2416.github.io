"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface AnimatedNumberProps {
  value: string;
  className?: string;
}

export function AnimatedNumber({ value, className = "" }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    // Do not animate ordinals like "1st Place"
    if (/\b\d+(st|nd|rd|th)\b/i.test(value)) {
      setDisplayValue(value);
      return;
    }

    const match = value.match(/(\d[\d,]*\.?\d*)/);
    if (!match || match.index === undefined) {
      setDisplayValue(value);
      return;
    }

    const numStr = match[1];
    const target = Number.parseFloat(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) {
      setDisplayValue(value);
      return;
    }

    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + numStr.length);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const useCommas = numStr.includes(",");

    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * ease;

      if (progress >= 1) {
        setDisplayValue(value);
        return;
      }

      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : useCommas
          ? Math.floor(current).toLocaleString("en-US")
          : String(Math.floor(current));

      setDisplayValue(`${prefix}${formatted}${suffix}`);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
