"use client";

import React from "react";
import Link from "next/link";
import { Magnetic } from "./Magnetic";

export type ButtonVariant = "primary" | "glass" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

const VARIANT_MAP: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  glass: "btn-glass",
  ghost: "btn-ghost",
};

const SIZE_MAP: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external = false,
  magnetic = false,
  className = "",
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = `btn ${VARIANT_MAP[variant]} ${SIZE_MAP[size]} ${className}`.trim();

  let element: React.ReactNode;

  if (href) {
    const isExternal = external || href.startsWith("http") || href.startsWith("mailto:");
    if (isExternal) {
      element = (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    } else {
      element = (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }
  } else {
    element = (
      <button type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  }

  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
