"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

const TOPOLOGY_NODES = [
  {
    id: "ingest",
    step: "01",
    title: "Input & Telemetry",
    tags: ["PDF Streams", "Road Graphs", "ESP32 Sensors"],
    spec: "Multi-tenant PDF ingestion · Weighted road graph · Colour & PWM sensor input",
  },
  {
    id: "core",
    step: "02",
    title: "Semantic & Algorithmic Core",
    tags: ["PyTorch (<60 MB)", "80th-%ile Chunking", "Dijkstra + Heap"],
    spec: "Recall@5 = 1.00 · MRR = 0.83 · Deterministic fallback · Priority queue triage",
  },
  {
    id: "runtime",
    step: "03",
    title: "API & Storage Layer",
    tags: ["FastAPI", "Spring Boot", "ChromaDB", "PostgreSQL"],
    spec: "JWT + bcrypt auth · Per-session vector collections · 67 automated tests",
  },
  {
    id: "surface",
    step: "04",
    title: "Client & Hardware Targets",
    tags: ["Next.js / React", "Typer CLI", "C# WebView2", "C++17 / L298N"],
    spec: "Dispatch dashboard · Rich terminal UI · Live Markdown preview · Servo control",
  },
] as const;

export function HeroSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(TOPOLOGY_NODES[1].id);
  const [copied, setCopied] = useState(false);

  const activeNode =
    TOPOLOGY_NODES.find((n) => n.id === selectedNodeId) ?? TOPOLOGY_NODES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="mx-auto max-w-[1120px] px-5 pt-12 pb-16 lg:px-8 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Left Column: Reference 1 inspired hierarchy */}
        <div>
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-[2px] w-10 bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="font-mono-tabular inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]"
                aria-hidden="true"
              />
              {PROFILE.status}
            </span>
          </div>

          <h1 className="mt-6 text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[44px]">
            {PROFILE.heroHeadlineLine1}
            <br />
            <span className="text-[var(--text-secondary)]">
              {PROFILE.heroHeadlineLine2}
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.7] text-[var(--text-secondary)]">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="rounded-[6px] bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
            >
              Get in touch
            </a>
            <a
              href="/cv_poorna.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-mono-tabular rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              Download CV (PDF) ↗
            </a>
          </div>

          {/* Bottom Connect Strip */}
          <div className="mt-12 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <span className="text-[var(--text-muted)]">Let&apos;s connect!</span>
              <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden="true" />
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono-tabular cursor-pointer text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                {copied ? (
                  <span className="text-[var(--accent-primary)]">Email Copied ✓</span>
                ) : (
                  "Email (Copy)"
                )}
              </button>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tabular text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Bespoke Interactive System Topology */}
        <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <span className="font-mono-tabular text-[11px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
              System Architecture · Select Layer
            </span>
            <span className="font-mono-tabular text-[11px] text-[var(--accent-primary)]">
              Colombo, LK
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {TOPOLOGY_NODES.map((node, index) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <div key={node.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`w-full cursor-pointer rounded-[6px] border px-3.5 py-3 text-left transition-colors duration-150 ${
                      isSelected
                        ? "border-[var(--accent-primary)]/60 bg-[var(--accent-subtle)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono-tabular text-[11px] ${
                            isSelected
                              ? "text-[var(--accent-primary)]"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {node.step}
                        </span>
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {node.title}
                        </span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected
                            ? "bg-[var(--accent-primary)]"
                            : "bg-[var(--border-strong)]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 pl-6">
                      {node.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tabular rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>

                  {index < TOPOLOGY_NODES.length - 1 && (
                    <div
                      className="ml-5 h-2.5 w-px bg-[var(--border-strong)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Live Spec Readout */}
          <div className="mt-4 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5">
            <div className="font-mono-tabular text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Layer {activeNode.step} Spec
            </div>
            <div className="font-mono-tabular mt-0.5 text-xs text-[var(--accent-primary)]">
              {activeNode.spec}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
