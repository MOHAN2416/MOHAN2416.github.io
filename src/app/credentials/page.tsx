"use client";

import React, { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { CERTIFICATIONS, VIRTUAL_EXPERIENCE_CERTIFICATIONS, SKILL_CATEGORIES, Certification } from "@/lib/data";
import { Award, ShieldCheck, X, CheckCircle2, ArrowRight, ExternalLink, Download, Copy, Check, Eye } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";
import { withBasePath } from "@/lib/assetPath";
import { useDialogFocus } from "@/lib/useDialogFocus";

const ALL_LABEL = `All (${CERTIFICATIONS.length})`;
const CATEGORIES = [ALL_LABEL, "AI & ML", "Hackathon & Honors", "Software Engineering"];

function CertificationCard({
  cert,
  index,
  onSelect,
}: {
  cert: Certification;
  index: number;
  onSelect: (cert: Certification) => void;
}) {
  return (
    <GlassCard index={index} onClick={() => onSelect(cert)} className="cursor-pointer group">
      <div className="p-6 sm:p-7 space-y-4 flex flex-col justify-between h-full">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <Tag variant="success" className="whitespace-nowrap shrink-0">
              <ShieldCheck className="w-3 h-3 text-success" aria-hidden="true" />
              <span>Verified Credential</span>
            </Tag>
            <span className="font-mono text-fg-subtle text-right">{cert.date}</span>
          </div>

          <div className="pt-1">
            <h3 className="text-base font-bold font-display text-fg group-hover:text-accent transition-colors leading-snug">
              {cert.title}
            </h3>
            <div className="text-xs font-mono text-fg-subtle mt-1">{cert.issuer}</div>
            <p className="text-xs text-fg-muted mt-2 line-clamp-2 leading-relaxed font-sans">
              {cert.highlight}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-line/10 space-y-3">
          {cert.credentialId && (
            <div className="text-[11px] font-mono text-fg-subtle truncate flex items-center justify-between">
              <span>
                ID: <strong className="text-fg font-semibold">{cert.credentialId}</strong>
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-1">
            {cert.skills.slice(0, 3).map((skill) => (
              <Tag key={skill} className="text-[10px]">
                {skill}
              </Tag>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-line/10 text-xs font-medium text-accent">
            <span className="inline-flex items-center gap-1.5 font-semibold group-hover:underline">
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Preview Certificate</span>
            </span>
            <ArrowRight
              className="w-3.5 h-3.5 text-fg-subtle group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export default function CredentialsPage() {
  const [activeCategory, setActiveCategory] = useState(ALL_LABEL);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    if (activeCategory === ALL_LABEL) return true;
    return cert.category === activeCategory;
  });

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const isPdf = (path?: string) => path?.toLowerCase().endsWith(".pdf");
  const certModalRef = useRef<HTMLDivElement>(null);
  const closeCertModal = useCallback(() => setSelectedCert(null), []);

  useDialogFocus({
    isOpen: Boolean(selectedCert),
    containerRef: certModalRef,
    onClose: closeCertModal,
  });

  return (
    <div className="w-full max-w-container mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-12 font-sans">
      <div className="border-b border-line/10 pb-8">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Skills & Certificates" },
          ]}
          title="Skills & Certificates"
          description="Programming languages, AI tools, and verified course and internship certificates."
        />
      </div>

      {/* 1. Technical Skills Matrix */}
      <section className="space-y-6">
        <div className="space-y-1 border-b border-line/10 pb-3">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
            Technical Skills Matrix
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted font-sans">
            Programming languages, AI frameworks, databases, and developer tools used across my projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <GlassCard key={idx} index={idx} enableTilt={false} className="p-6">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-fg uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{cat.category}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 2. Virtual Experience Certifications */}
      <section className="space-y-6">
        <div className="space-y-1 border-b border-line/10 pb-3">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
            Virtual Experience
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted font-sans">
            Industry job simulations completed via Forage across BCG X and Tata—click any card to preview the certificate PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {VIRTUAL_EXPERIENCE_CERTIFICATIONS.map((cert, idx) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={idx}
              onSelect={setSelectedCert}
            />
          ))}
        </div>
      </section>

      {/* 3. Verified Certifications Grid */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-line/10 pb-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">
              Certifications &amp; Coursework
            </h2>
            <p className="text-xs sm:text-sm text-fg-muted font-sans">
              Click any certificate card or &quot;Preview Certificate&quot; to inspect authentic issuance documents and validated credentials.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter certificates by category"
            className="glass inline-flex items-center gap-1.5 p-1.5 rounded-md overflow-x-auto max-w-full text-xs font-sans shrink-0"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-accent-solid text-accent-on font-semibold shadow-glow-sm"
                      : "text-fg-muted hover:text-fg hover:bg-line/[0.06]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={idx}
              onSelect={setSelectedCert}
            />
          ))}
        </div>
      </section>

      {/* Credential Inspection & Interactive Preview Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-md overflow-y-auto"
          onClick={() => setSelectedCert(null)}
        >
          <div
            ref={certModalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={(e) => e.stopPropagation()}
            className="glass-blur relative w-full max-w-3xl rounded-lg p-5 sm:p-7 space-y-5 font-sans max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-line/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md bg-accent/15 border border-accent/25 text-accent shrink-0">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-fg leading-snug">
                    {selectedCert.title}
                  </h3>
                  <div className="text-xs text-fg-subtle font-mono mt-0.5">
                    {selectedCert.issuer} &bull; Issued {selectedCert.date}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-sm text-fg-subtle hover:text-fg hover:bg-line/[0.08] cursor-pointer transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Document Viewer Frame */}
            {selectedCert.filePath ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-fg-subtle">
                  <span>Certificate Preview:</span>
                  <a
                    href={withBasePath(selectedCert.filePath)}
                    download
                    className="text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>Download Raw File</span>
                  </a>
                </div>

                <div className="rounded-md border border-line/10 bg-elevated/80 p-2 overflow-hidden flex items-center justify-center">
                  {isPdf(selectedCert.filePath) ? (
                    <iframe
                      src={withBasePath(selectedCert.filePath)}
                      className="w-full h-[460px] rounded-sm border border-line/10 bg-white"
                      title={selectedCert.title}
                    />
                  ) : (
                    <div className="relative w-full aspect-[4/3] max-h-[460px] rounded-sm overflow-hidden border border-line/10 bg-white">
                      <Image
                        src={withBasePath(selectedCert.filePath)}
                        alt={selectedCert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-md border border-dashed border-line/20 bg-elevated/60 text-center space-y-3 font-sans">
                <div className="w-12 h-12 rounded-full bg-accent/15 text-accent flex items-center justify-center mx-auto">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-fg">{selectedCert.title}</h4>
                  <p className="text-xs text-fg-muted max-w-md mx-auto">
                    Verified electronic credential issued by {selectedCert.issuer}. Official authenticated record is verifiable on the portal below.
                  </p>
                </div>
              </div>
            )}

            {/* Details & Verification Actions */}
            <div className="space-y-3.5 text-xs text-fg-muted pt-1">
              {selectedCert.credentialId && (
                <div className="p-3.5 rounded-md bg-elevated/80 border border-line/10 flex flex-wrap items-center justify-between gap-3 font-mono">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[10px] text-fg-subtle uppercase tracking-wider">
                      Verification Credential ID
                    </div>
                    <div className="font-bold text-fg text-sm break-all">
                      {selectedCert.credentialId}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyId(selectedCert.credentialId || "")}
                    aria-label="Copy verification credential ID"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-base/80 hover:border-accent/40 text-fg-muted hover:text-fg text-xs font-mono border border-line/10 transition-colors cursor-pointer"
                  >
                    {copiedId ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        <span className="text-success font-semibold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-fg-subtle" aria-hidden="true" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <p className="leading-relaxed font-sans text-xs sm:text-sm text-fg-muted">
                {selectedCert.highlight}
              </p>

              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-mono font-bold text-fg uppercase">
                  Validated Competencies:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line/10">
              <div>
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary px-4 py-2 rounded-sm text-xs font-semibold"
                  >
                    <span>Verify on Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                {selectedCert.filePath && (
                  <a
                    href={withBasePath(selectedCert.filePath)}
                    download
                    className="btn btn-glass px-3 py-2 rounded-sm text-xs font-mono"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="btn btn-ghost px-4 py-2 rounded-sm text-xs font-mono font-semibold border border-line/10"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Contact CTA */}
      <GlassCard enableTilt={false} className="p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
          <div>
            <div className="font-bold text-fg text-sm">Need authenticated copies or academic transcripts?</div>
            <p className="text-xs text-fg-muted mt-0.5">Reach out via the contact form to request official credentials and letters of recommendation.</p>
          </div>
          <Link
            href="/contact"
            className="btn btn-primary px-5 py-2.5 rounded-sm text-xs font-semibold shrink-0"
          >
            <span>Contact Mohan</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
