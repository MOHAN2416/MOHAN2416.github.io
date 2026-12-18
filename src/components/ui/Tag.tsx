import React from "react";

type TagVariant = "default" | "accent" | "cyan" | "success" | "warning";

interface TagProps {
  children: React.ReactNode;
  variant?: TagVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<TagVariant, string> = {
  default: "bg-line/[0.06] text-fg-muted border-line/10",
  accent: "bg-accent/15 text-accent border-accent/25",
  cyan: "bg-cyan/15 text-cyan border-cyan/25",
  success: "bg-success/15 text-success border-success/25",
  warning: "bg-warning/15 text-warning border-warning/25",
};

export function Tag({ children, variant = "default", className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium leading-5 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
