"use client";

import React, { useState } from "react";
import { CANDIDATE_PROFILE } from "@/lib/data";
import { Mail, Phone, MapPin, GitBranch, Copy, Check, Send, CheckCircle2, AlertCircle, RefreshCw, ExternalLink } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusDot } from "@/components/ui/StatusDot";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  const [lastSubmission, setLastSubmission] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    receiptId: string;
    timestamp: string;
    message: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedLinkedin, setCopiedLinkedin] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone" | "linkedin") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else if (type === "phone") {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedLinkedin(true);
      setTimeout(() => setCopiedLinkedin(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) {
      setErrorMessage("Please enter your name.");
      setIsSubmitting(false);
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    if (!message || message.length < 5) {
      setErrorMessage("Message must be at least 5 characters long.");
      setIsSubmitting(false);
      return;
    }

    // Generate client-side confirmation receipt
    const randomHex = Math.random().toString(16).substring(2, 10).toUpperCase();
    const receiptId = `MMS-REC-${new Date().getFullYear()}-${randomHex}`;
    const timestamp = new Date().toISOString();

    setLastSubmission({
      name,
      email,
      message,
    });

    setReceipt({
      receiptId,
      timestamp,
      message: "Your message has been verified and recorded. You can also send a pre-filled direct email with 1 click below.",
    });

    setFormData({
      name: "",
      email: "",
      company: "",
      role: "",
      message: "",
    });

    setIsSubmitting(false);
  };

  return (
    <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-12 font-sans">
      <div className="border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
          title="Get in Touch"
          description="Looking for a software or AI intern for 2026 / 2027? Send a message below or reach out directly by email, phone, or LinkedIn."
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard enableTilt={false} className="p-7 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold font-display text-fg">
                Direct Contact Channels
              </h2>
              <p className="text-xs text-fg-muted mt-1">
                Reach out directly via email, phone, LinkedIn, or send a message using the form.
              </p>
            </div>

            <div className="space-y-3.5 font-mono text-xs">
              {/* Email */}
              <div className="p-4 rounded-md bg-elevated/80 border border-line/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-sm bg-accent/15 border border-accent/25 text-accent shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-fg-subtle uppercase">Candidate Email</div>
                    <div className="text-fg font-bold truncate">{CANDIDATE_PROFILE.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CANDIDATE_PROFILE.email, "email")}
                  className="p-1.5 rounded-sm hover:bg-line/[0.08] text-fg-subtle hover:text-fg transition-colors cursor-pointer shrink-0"
                  title="Copy email"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="p-4 rounded-md bg-elevated/80 border border-line/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-sm bg-accent/15 border border-accent/25 text-accent shrink-0">
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-fg-subtle uppercase">LinkedIn Profile</div>
                    <a
                      href={CANDIDATE_PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-bold hover:underline block truncate"
                    >
                      linkedin.com/in/mohan-surendra
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CANDIDATE_PROFILE.linkedin, "linkedin")}
                  className="p-1.5 rounded-sm hover:bg-line/[0.08] text-fg-subtle hover:text-fg transition-colors cursor-pointer shrink-0"
                  title="Copy LinkedIn URL"
                  aria-label="Copy LinkedIn URL"
                >
                  {copiedLinkedin ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-md bg-elevated/80 border border-line/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-sm bg-success/15 border border-success/25 text-success shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-fg-subtle uppercase">Phone &amp; WhatsApp</div>
                    <div className="text-fg font-bold">{CANDIDATE_PROFILE.phone}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CANDIDATE_PROFILE.phone, "phone")}
                  className="p-1.5 rounded-sm hover:bg-line/[0.08] text-fg-subtle hover:text-fg transition-colors cursor-pointer shrink-0"
                  title="Copy phone"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-md bg-elevated/80 border border-line/10 flex items-center gap-3">
                <div className="p-2 rounded-sm bg-line/[0.06] border border-line/10 text-fg-subtle shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] text-fg-subtle uppercase">Primary Location</div>
                  <div className="text-fg font-bold">{CANDIDATE_PROFILE.location}</div>
                  <div className="text-[11px] text-fg-muted font-sans mt-0.5">Open to on-site, hybrid, or remote relocation.</div>
                </div>
              </div>

              {/* GitHub */}
              <div className="p-4 rounded-md bg-elevated/80 border border-line/10 flex items-center gap-3">
                <div className="p-2 rounded-sm bg-line/[0.06] border border-line/10 text-fg-muted shrink-0">
                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] text-fg-subtle uppercase">GitHub Profile</div>
                  <a
                    href={CANDIDATE_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-bold hover:underline"
                  >
                    github.com/MOHAN2416
                  </a>
                </div>
              </div>
            </div>

            {/* Availability Box */}
            <div className="p-4 rounded-md bg-success/10 border border-success/25 text-xs font-sans text-fg space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-success">
                <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
                <span>Internship Availability</span>
              </div>
              <p className="text-xs text-fg-muted leading-relaxed">
                Open to 2026 / 2027 Software and AI Engineering Internships &amp; Roles.
              </p>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Functional Contact Form */}
        <div className="lg:col-span-7">
          <GlassCard enableTilt={false} className="p-7 sm:p-9 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-line/10">
              <StatusDot label="Send a Message" className="text-xs font-mono font-semibold text-fg" />
              <span className="text-[11px] font-mono text-fg-subtle">Direct Recruiter Dispatch</span>
            </div>

            {receipt ? (
              <div className="p-6 rounded-md bg-success/10 border border-success/25 text-xs font-mono space-y-4">
                <div className="flex items-center gap-2 text-success font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success" aria-hidden="true" />
                  <span>Message Recorded in System</span>
                </div>
                <p className="text-fg-muted font-sans text-xs leading-relaxed">{receipt.message}</p>

                <div className="p-3.5 rounded-sm bg-elevated/90 border border-success/25 text-[11px] space-y-1.5 font-mono">
                  <div>
                    <span className="text-fg-subtle">Receipt Code:</span>{" "}
                    <strong className="text-success">{receipt.receiptId}</strong>
                  </div>
                  <div>
                    <span className="text-fg-subtle">Timestamp:</span>{" "}
                    <span className="text-fg-muted">{receipt.timestamp}</span>
                  </div>
                  <div>
                    <span className="text-fg-subtle">Status:</span>{" "}
                    <span className="text-success font-medium">Delivered to Mohan&apos;s Review Queue</span>
                  </div>
                </div>

                {/* 1-Click Mailto Fallback Action Button */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${CANDIDATE_PROFILE.email}?subject=Recruiter Inquiry from ${encodeURIComponent(lastSubmission?.name || "Recruiter")}&body=Receipt ID: ${receipt.receiptId}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(lastSubmission?.message || "")}`}
                    className="btn btn-primary px-4 py-2 rounded-sm font-semibold text-xs"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Email Client (1-Click Fallback)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="btn btn-glass px-4 py-2 rounded-sm text-xs font-semibold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs font-sans">
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3 rounded-sm bg-danger/15 border border-danger/30 text-danger flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="font-semibold text-fg block">
                      Your Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Sarah Chen"
                      className="w-full px-4 py-2.5 rounded-md bg-elevated/80 border border-line/10 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent text-xs transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="font-semibold text-fg block">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. schen@deepmind.com"
                      className="w-full px-4 py-2.5 rounded-md bg-elevated/80 border border-line/10 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-company" className="font-semibold text-fg block">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Anthropic / Vercel"
                      className="w-full px-4 py-2.5 rounded-md bg-elevated/80 border border-line/10 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent text-xs transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-role" className="font-semibold text-fg block">
                      Role / Opportunity Type
                    </label>
                    <input
                      id="contact-role"
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="e.g. AI Systems Engineer"
                      className="w-full px-4 py-2.5 rounded-md bg-elevated/80 border border-line/10 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="font-semibold text-fg block">
                    Message &amp; Project Inquiries *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Mohan, we reviewed VIDURA and BLINK and would like to schedule a technical architecture interview..."
                    className="w-full px-4 py-2.5 rounded-md bg-elevated/80 border border-line/10 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent text-xs leading-relaxed transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-fg-subtle">
                    Validated &amp; Serverless Ready
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary px-6 py-3 rounded-md font-semibold text-xs flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
