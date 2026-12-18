"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PROJECTS, CANDIDATE_PROFILE } from "@/lib/data";
import { withBasePath } from "@/lib/assetPath";
import {
  Search,
  FileText,
  Terminal,
  ExternalLink,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  Layers,
  GraduationCap,
  Award,
  Check,
  X,
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

interface CommandItem {
  id: string;
  category: "Projects" | "Live Demos" | "Quick Actions" | "Navigation";
  title: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ isOpen, onClose, onOpenResume }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    setQuery("");
    setSelectedIndex(0);

    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onWindowKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onWindowKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [isOpen]);

  const allItems: CommandItem[] = [
    // Navigation
    {
      id: "nav-home",
      category: "Navigation",
      title: "Home",
      subtitle: "Overview, engineering focus areas, and key projects",
      icon: <Layers className="w-4 h-4 text-accent" />,
      action: () => router.push("/"),
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "All Projects",
      subtitle: "Browse all 6 projects with case studies and code",
      icon: <Layers className="w-4 h-4 text-accent" />,
      action: () => router.push("/projects"),
    },
    {
      id: "nav-playground",
      category: "Navigation",
      title: "Live Demos",
      subtitle: "Interactive project simulations running in your browser",
      icon: <Terminal className="w-4 h-4 text-accent" />,
      action: () => router.push("/playground"),
    },
    {
      id: "nav-experience",
      category: "Navigation",
      title: "Experience & Education",
      subtitle: "LiveAI internship, university studies, and national hackathon win",
      icon: <GraduationCap className="w-4 h-4 text-accent" />,
      action: () => router.push("/experience"),
    },
    {
      id: "nav-credentials",
      category: "Navigation",
      title: "Skills & Certificates",
      subtitle: "Technical skills and verified course certifications",
      icon: <Award className="w-4 h-4 text-accent" />,
      action: () => router.push("/credentials"),
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Get in Touch",
      subtitle: "Send a message or find direct email and phone info",
      icon: <Mail className="w-4 h-4 text-accent" />,
      action: () => router.push("/contact"),
    },

    // 6 Flagship Projects
    ...PROJECTS.map((project) => ({
      id: `proj-${project.slug}`,
      category: "Projects" as const,
      title: `${project.title} — Case Study`,
      subtitle: project.tagline,
      badge: project.cardMetrics[0].value,
      icon: <FileText className="w-4 h-4 text-accent" />,
      action: () => router.push(`/projects/${project.slug}`),
    })),

    // 6 Live Demos
    ...PROJECTS.map((project) => ({
      id: `lab-${project.demoType}`,
      category: "Live Demos" as const,
      title: `${project.title} Live Demo`,
      subtitle: `Try ${project.title} right in your browser`,
      badge: project.demoType,
      icon: <Terminal className="w-4 h-4 text-success" />,
      action: () => router.push(`/playground?tab=${project.demoType}`),
    })),

    // Quick Actions
    {
      id: "act-resume-pdf",
      category: "Quick Actions",
      title: "Download Official Resume (PDF)",
      subtitle: "Direct download of verified CV (/Mutyala_Mohan_Surendra_Resume.pdf)",
      badge: "PDF",
      icon: <FileText className="w-4 h-4 text-accent" />,
      action: () => {
        window.open(withBasePath("/Mutyala_Mohan_Surendra_Resume.pdf"), "_blank");
      },
    },
    {
      id: "act-resume-modal",
      category: "Quick Actions",
      title: "Inspect CV & Print Preview",
      subtitle: "Open in-app resume viewer modal",
      icon: <FileText className="w-4 h-4 text-fg-muted" />,
      action: () => {
        onClose();
        if (onOpenResume) onOpenResume();
      },
    },
    {
      id: "act-email",
      category: "Quick Actions",
      title: "Copy Email Address",
      subtitle: CANDIDATE_PROFILE.email,
      badge: "Copy",
      icon: <Mail className="w-4 h-4 text-fg-muted" />,
      action: () => {
        navigator.clipboard.writeText(CANDIDATE_PROFILE.email);
        setCopiedAction("Email copied!");
        setTimeout(() => setCopiedAction(null), 1800);
      },
    },
    {
      id: "act-phone",
      category: "Quick Actions",
      title: "Copy Phone Number",
      subtitle: CANDIDATE_PROFILE.phone,
      badge: "Copy",
      icon: <Phone className="w-4 h-4 text-fg-muted" />,
      action: () => {
        navigator.clipboard.writeText(CANDIDATE_PROFILE.phone);
        setCopiedAction("Phone copied!");
        setTimeout(() => setCopiedAction(null), 1800);
      },
    },
    {
      id: "act-github",
      category: "Quick Actions",
      title: "Open GitHub Profile",
      subtitle: "github.com/MOHAN2416",
      icon: <ExternalLink className="w-4 h-4 text-fg-muted" />,
      action: () => window.open(CANDIDATE_PROFILE.github, "_blank"),
    },
    {
      id: "act-linkedin",
      category: "Quick Actions",
      title: "Open LinkedIn Profile",
      subtitle: "linkedin.com/in/mohan-surendra",
      icon: <ExternalLink className="w-4 h-4 text-fg-muted" />,
      action: () => window.open(CANDIDATE_PROFILE.linkedin, "_blank"),
    },
  ];

  const filteredItems = allItems.filter((item) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredItems[selectedIndex];
      if (target) {
        target.action();
        if (target.id.startsWith("nav-") || target.id.startsWith("proj-") || target.id.startsWith("lab-")) {
          onClose();
        }
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="glass-blur relative w-full max-w-2xl rounded-lg overflow-hidden font-sans space-y-0"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line/10 bg-elevated/75">
          <Search className="w-5 h-5 text-fg-subtle shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search projects, demos, actions, or pages... (Type to filter)"
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none font-sans"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="p-1 rounded text-fg-subtle hover:text-fg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-base/80 border border-line/10 text-fg-subtle">
              ESC
            </kbd>
          )}
        </div>

        {/* Status Alert if Action Copied */}
        {copiedAction && (
          <div className="px-4 py-2 bg-success/10 border-b border-success/20 text-success text-xs font-mono flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-success" />
              <span>{copiedAction}</span>
            </span>
          </div>
        )}

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-xs text-fg-muted space-y-1">
              <p>No matching commands found for &quot;{query}&quot;</p>
              <p className="text-[11px] text-fg-subtle font-mono">Try searching for &quot;vidura&quot;, &quot;resume&quot;, &quot;demo&quot;, or &quot;python&quot;</p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    item.action();
                    if (item.id.startsWith("nav-") || item.id.startsWith("proj-") || item.id.startsWith("lab-")) {
                      onClose();
                    }
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-md cursor-pointer transition-colors text-xs ${
                    isSelected
                      ? "bg-accent/15 text-fg border border-accent/30"
                      : "hover:bg-line/[0.05] text-fg-muted border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-sm border shrink-0 ${
                        isSelected
                          ? "bg-accent/15 border-accent/30 text-accent"
                          : "bg-elevated/80 border-line/10 text-fg-subtle"
                      }`}
                    >
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-fg truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-line/[0.06] text-fg-muted border border-line/10 shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-fg-subtle truncate mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-2">
                    <span className="text-[10px] font-mono text-fg-subtle hidden sm:inline">
                      {item.category}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? "text-accent translate-x-0.5" : "text-fg-subtle/40"
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2.5 bg-elevated/75 border-t border-line/10 flex flex-wrap items-center justify-between text-[11px] text-fg-subtle font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-base/80 border border-line/10 text-[10px] text-fg-muted">↑↓</kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-base/80 border border-line/10 text-[10px] text-fg-muted">↵</kbd>
              <span>Select</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-fg-muted">
            <Sparkles className="w-3 h-3 text-accent" aria-hidden="true" />
            <span>Mutyala Mohan Surendra &middot; Portfolio</span>
          </div>
        </div>
      </div>
    </div>
  );
}
