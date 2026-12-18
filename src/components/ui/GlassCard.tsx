"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  index?: number;
}

export function GlassCard({
  children,
  className = "",
  enableTilt = true,
  index = 0,
  style,
  onMouseMove,
  onMouseLeave,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 260, damping: 24 });
  const springY = useSpring(normY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setFinePointer(false);
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [prefersReducedMotion]);

  const interactive = finePointer && !prefersReducedMotion;
  const tiltActive = interactive && enableTilt;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty("--mx", `${x}px`);
      cardRef.current.style.setProperty("--my", `${y}px`);

      if (tiltActive && rect.width > 0 && rect.height > 0) {
        normX.set(x / rect.width - 0.5);
        normY.set(y / rect.height - 0.5);
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tiltActive) {
      normX.set(0);
      normY.set(0);
    }
    onMouseLeave?.(e);
  };

  return (
    <div className="perspective-[1200px] h-full w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.25),
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          rotateX: tiltActive ? rotateX : 0,
          rotateY: tiltActive ? rotateY : 0,
          transformStyle: tiltActive ? "preserve-3d" : undefined,
          ...style,
        }}
        className={`glass ${interactive ? "spotlight" : ""} group relative rounded-lg overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-line/20 hover:shadow-glass-hover ${className}`}
        {...props}
      >
        <div className="relative z-10 w-full h-full flex flex-col flex-1 justify-between">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
