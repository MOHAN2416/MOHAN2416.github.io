"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { ThemeProvider } from "./ThemeProvider";
import { AmbientBackground } from "./AmbientBackground";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";
import { CommandPalette } from "./CommandPalette";
import { AiAssistantDrawer } from "./AiAssistantDrawer";
import { StatusDot } from "./ui/StatusDot";

export function GlobalShell({ children }: { children: React.ReactNode }) {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // Global keyboard shortcut listener for ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen flex flex-col bg-transparent text-fg font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-accent-solid focus:text-accent-on focus:text-xs focus:font-mono focus:shadow-glow"
        >
          Skip to main content
        </a>

        <AmbientBackground />

        <Navbar
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />

        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        <AiAssistantDrawer
          isOpen={aiAssistantOpen}
          onClose={() => setAiAssistantOpen(false)}
        />

        <button
          type="button"
          onClick={() => setAiAssistantOpen(true)}
          aria-hidden={aiAssistantOpen}
          tabIndex={aiAssistantOpen ? -1 : 0}
          className={`glass-blur fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-full text-fg text-xs font-mono font-medium flex items-center gap-2.5 transition-all hover:scale-[1.03] hover:border-accent/40 active:scale-[0.98] cursor-pointer ${
            aiAssistantOpen ? "opacity-0 pointer-events-none" : ""
          }`}
          title="Ask Mohan's AI Assistant"
          aria-label="Ask Mohan's AI Assistant"
        >
          <span className="w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
          </span>
          <span className="font-semibold">Ask Mohan&apos;s AI</span>
          <StatusDot />
        </button>

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
