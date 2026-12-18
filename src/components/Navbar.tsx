"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { GitBranch, FileText, Menu, X, ArrowRight, ExternalLink, Search } from "lucide-react";
import { CANDIDATE_PROFILE } from "@/lib/data";
import { ThemeToggle } from "./ui/ThemeToggle";
import { StatusDot } from "./ui/StatusDot";

interface NavbarProps {
  onOpenResume?: () => void;
  onOpenCommandPalette?: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Live Demos", href: "/playground" },
  { label: "Experience & Education", href: "/experience" },
  { label: "Skills & Certificates", href: "/credentials" },
];

export function Navbar({ onOpenResume, onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className={`glass-blur sticky top-0 z-40 w-full border-x-0 border-t-0 transition-all duration-200 ${
        scrolled ? "py-2.5" : "py-3.5"
      }`}
    >
      <div className="w-full max-w-container mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 rounded-sm bg-accent-solid text-accent-on flex items-center justify-center font-mono font-bold text-xs shadow-glow-sm transition-transform group-hover:scale-105 shrink-0">
            MS
          </div>
          <div className="min-w-0">
            <span className="font-semibold text-sm sm:text-[15px] text-fg tracking-tight font-display group-hover:text-accent transition-colors block truncate">
              Mutyala Mohan Surendra
            </span>
            <span className="text-[11px] text-fg-subtle hidden xl:block font-sans whitespace-nowrap">
              Software &amp; AI Developer
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 font-sans text-xs shrink-0">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-sm font-medium transition-colors whitespace-nowrap ${
                  active ? "text-fg font-semibold" : "text-fg-muted hover:text-fg"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-sm bg-accent/15 border border-accent/25 -z-10"
                  />
                ) : null}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            ref={mobileMenuBtnRef}
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-elevated/70 hover:border-accent/40 text-fg-muted hover:text-fg border border-line/10 text-xs font-mono transition-colors cursor-pointer"
            title="Open Command Palette (⌘K)"
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
            <span className="hidden md:inline font-medium">Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-base/80 border border-line/10 text-[10px] text-fg-subtle font-mono">
              ⌘K
            </kbd>
          </button>

          <button
            ref={mobileMenuBtnRef}
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-elevated/70 hover:border-accent/40 text-fg-muted hover:text-fg text-xs font-mono border border-line/10 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <a
            href={CANDIDATE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-sm bg-elevated/70 hover:border-accent/40 text-fg-muted hover:text-fg border border-line/10 transition-colors"
            title="GitHub Repository"
            aria-label="GitHub profile"
          >
            <GitBranch className="w-4 h-4" aria-hidden="true" />
          </a>

          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden sm:inline-flex btn btn-primary px-3.5 py-1.5 rounded-sm text-xs font-semibold"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            ref={mobileMenuBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-elevated/70 text-fg-muted hover:text-fg lg:hidden border border-line/10 cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="glass-blur lg:hidden mt-2.5 mx-4 rounded-md px-4 pt-3 pb-4 space-y-2 text-xs font-sans"
        >
          <div className="px-3 py-1.5 text-[11px] text-success font-mono bg-success/10 rounded-sm border border-success/20">
            <StatusDot label={CANDIDATE_PROFILE.availabilityStatus} />
          </div>
          <nav aria-label="Mobile" className="space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-accent/15 text-accent font-semibold border border-accent/25"
                    : "text-fg-muted hover:text-fg hover:bg-line/[0.06]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-line/10 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume?.();
              }}
              className="px-3 py-1.5 rounded-sm bg-elevated/80 text-fg-muted hover:text-fg font-mono text-xs flex items-center gap-1.5 border border-line/10 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </button>
            <a
              href={CANDIDATE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-1.5 rounded-sm bg-elevated/80 text-fg-muted hover:text-fg font-mono text-xs flex items-center gap-1.5 border border-line/10"
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-fg-subtle" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary px-3 py-1.5 rounded-sm text-xs font-semibold"
            >
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
