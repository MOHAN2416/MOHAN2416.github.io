import React from "react";

interface StatusDotProps {
  label?: string;
  className?: string;
}

export function StatusDot({ label, className = "" }: StatusDotProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className="w-2 h-2 rounded-full bg-success animate-pulse-dot shrink-0"
      />
      {label ? <span>{label}</span> : null}
    </span>
  );
}
