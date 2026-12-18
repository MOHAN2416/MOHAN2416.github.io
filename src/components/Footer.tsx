"use client";

import React from "react";
import Link from "next/link";
import { CANDIDATE_PROFILE } from "@/lib/data";
import { GitBranch, Mail, Phone, MapPin, CheckCircle2, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line/10 bg-elevated/75 pt-12 pb-8 text-xs font-sans text-fg-muted">
      <div className="w-full max-w-container mx-auto px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Identity & Bio */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5 text-fg font-bold font-display text-sm">
              <div className="w-6 h-6 rounded-sm bg-accent-solid text-accent-on font-mono text-[11px] flex items-center justify-center font-bold shadow-glow-sm">
                MS
              </div>
              <span>{CANDIDATE_PROFILE.name}</span>
            </div>
            <p className="text-fg-muted text-xs leading-relaxed max-w-md font-sans">
              {CANDIDATE_PROFILE.headline}. Building practical software—offline AI coding helpers, instant Linux face-unlock security, and lightweight tools that run without expensive cloud servers.
            </p>
            <div className="flex items-center gap-3 pt-1 text-fg-subtle">
              <span className="flex items-center gap-1.5 font-mono text-xs">
                <MapPin className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
                <span>{CANDIDATE_PROFILE.location}</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-2.5">
            <div className="text-fg font-semibold font-mono uppercase text-[11px] tracking-wider">
              Navigation
            </div>
            <ul className="space-y-2 text-fg-muted">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-accent transition-colors">
                  Projects (6 Systems)
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-accent transition-colors">
                  Live Demos
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-accent transition-colors">
                  Experience &amp; Education
                </Link>
              </li>
              <li>
                <Link href="/credentials" className="hover:text-accent transition-colors">
                  Skills &amp; Certificates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & GitHub */}
          <div className="space-y-2.5">
            <div className="text-fg font-semibold font-mono uppercase text-[11px] tracking-wider">
              Direct Connect
            </div>
            <ul className="space-y-2 text-fg-muted font-mono text-xs">
              <li>
                <a
                  href={`mailto:${CANDIDATE_PROFILE.email}`}
                  className="hover:text-accent transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-fg-subtle shrink-0" aria-hidden="true" />
                  <span className="truncate">{CANDIDATE_PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CANDIDATE_PROFILE.phone}`}
                  className="hover:text-accent transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-fg-subtle shrink-0" aria-hidden="true" />
                  <span>{CANDIDATE_PROFILE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CANDIDATE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-fg transition-colors flex items-center gap-1.5"
                >
                  <GitBranch className="w-3.5 h-3.5 text-fg-subtle shrink-0" aria-hidden="true" />
                  <span>github.com/MOHAN2416</span>
                </a>
              </li>
              <li>
                <a
                  href={CANDIDATE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-fg-subtle shrink-0" aria-hidden="true" />
                  <span>linkedin.com/in/mohan-surendra</span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-block mt-1 text-accent font-sans font-semibold hover:underline"
                >
                  Send a Message &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-line/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-fg-subtle">
          <div>
            &copy; {new Date().getFullYear()} Mutyala Mohan Surendra. Built with Next.js and Tailwind CSS.
          </div>
          <div className="flex items-center gap-2 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
            <span>Tested &amp; Verified Across All Browsers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
