import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  actions?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  actions,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={`space-y-3 ${centered ? "max-w-2xl" : "max-w-3xl"}`}>
        {eyebrow ? (
          <div className="text-label font-mono uppercase text-accent tracking-[0.12em]">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="font-display text-display-md text-fg tracking-tight">
          {title}
        </h2>
        {description ? (
          <p className="text-body-lg text-fg-muted leading-relaxed">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}
