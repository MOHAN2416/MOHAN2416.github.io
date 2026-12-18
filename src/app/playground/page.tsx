"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Terminal, Eye, Ship, Cpu, Shield, Database } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusDot } from "@/components/ui/StatusDot";
import { ViduraCliDemo } from "@/components/demos/ViduraCliDemo";
import { BlinkHudDemo } from "@/components/demos/BlinkHudDemo";
import { VarunaSimDemo } from "@/components/demos/VarunaSimDemo";
import { NanoCoderDemo } from "@/components/demos/NanoCoderDemo";
import { KavachAuditDemo } from "@/components/demos/KavachAuditDemo";
import { CloverStreamDemo } from "@/components/demos/CloverStreamDemo";

const LAB_TABS = [
  {
    id: "vidura-cli",
    title: "1. VIDURA CLI",
    subtitle: "Safe AI Coding",
    icon: Terminal,
    color: "text-accent",
  },
  {
    id: "blink-hud",
    title: "2. BLINK Unlock",
    subtitle: "Face Login Demo",
    icon: Eye,
    color: "text-success",
  },
  {
    id: "varuna-sim",
    title: "3. VARUNA Planner",
    subtitle: "Ship Cost & Routes",
    icon: Ship,
    color: "text-warning",
  },
  {
    id: "nanocoder-lab",
    title: "4. NanoCoder Lab",
    subtitle: "Offline AI Model",
    icon: Cpu,
    color: "text-accent",
  },
  {
    id: "kavach-audit",
    title: "5. KavachAI Monitor",
    subtitle: "Website Security Scan",
    icon: Shield,
    color: "text-cyan",
  },
  {
    id: "clover-stream",
    title: "6. Clover CRM",
    subtitle: "Live AI Email Writer",
    icon: Database,
    color: "text-success",
  },
];

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "vidura-cli";
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && LAB_TABS.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const renderActiveSimulator = () => {
    switch (activeTab) {
      case "vidura-cli":
        return <ViduraCliDemo />;
      case "blink-hud":
        return <BlinkHudDemo />;
      case "varuna-sim":
        return <VarunaSimDemo />;
      case "nanocoder-lab":
        return <NanoCoderDemo />;
      case "kavach-audit":
        return <KavachAuditDemo />;
      case "clover-stream":
        return <CloverStreamDemo />;
      default:
        return <ViduraCliDemo />;
    }
  };

  return (
    <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-8 font-sans">
      {/* Header */}
      <div className="space-y-6 border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Live Demos" },
          ]}
          title="Live Project Demos"
          description="Test interactive simulations of my projects right in your browser—no installation or setup required."
        />

        {/* Tab Selector Strip */}
        <div
          role="group"
          aria-label="Select live project simulation"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`p-3.5 rounded-md text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 border ${
                  isActive
                    ? "glass border-accent/45 shadow-glow-sm ring-1 ring-accent/40"
                    : "bg-elevated/70 hover:bg-elevated border-line/10 hover:border-line/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-4 h-4 ${tab.color}`} aria-hidden="true" />
                  {isActive && <span className="w-2 h-2 rounded-full bg-accent" />}
                </div>
                <div>
                  <div className={`text-xs font-bold font-display ${isActive ? "text-fg" : "text-fg-muted"}`}>
                    {tab.title}
                  </div>
                  <div className="text-[10px] font-mono text-fg-subtle truncate mt-0.5">
                    {tab.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulator Frame */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-fg-subtle px-1">
          <span>Interactive Simulation &middot; Runs directly in browser</span>
          <StatusDot label="Live Simulation" className="text-success font-semibold" />
        </div>

        {renderActiveSimulator()}
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 min-h-[900px] text-xs font-mono text-fg-subtle">
          Loading interactive sandbox...
        </div>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}
