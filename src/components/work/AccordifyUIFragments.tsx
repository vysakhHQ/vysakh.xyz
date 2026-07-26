"use client";

import React from "react";

export function AccordifyLogoMark() {
  return (
    <div className="flex items-center gap-3">
      {/* Gold Architectural Monogram */}
      <div className="relative w-8 h-8 flex items-center justify-center border border-[#c5a059]/40 bg-[#121212]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 text-[#c5a059]"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 3L3 9V21L12 15L21 21V9L12 3Z" />
          <path d="M12 3V15" />
        </svg>
      </div>
      <span className="font-mono text-sm tracking-[0.25em] font-bold text-[var(--fg-primary)] uppercase">
        ACCORDIFY
      </span>
    </div>
  );
}

export function NDADocumentPanel() {
  return (
    <div className="accordify-panel border border-[var(--border-primary)] bg-[#0d0d0e] p-5 sm:p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
      {/* Gold subtle border highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/60 to-transparent" />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)] font-mono text-[10px] sm:text-xs tracking-widest text-[var(--fg-muted)] uppercase">
        <span className="text-[#c5a059] font-semibold">CONFIDENTIAL NDA // V4.2</span>
        <span>STATUS: VERIFIED</span>
      </div>

      {/* Contract Preview Content */}
      <div className="my-4 space-y-2.5 font-mono text-[11px] sm:text-xs text-[var(--fg-subtle)] leading-relaxed">
        <p className="text-[var(--fg-primary)] font-medium">
          1. MUTUAL NON-DISCLOSURE & INTELLECTUAL PROPERTY
        </p>
        <p className="line-clamp-2 text-[var(--fg-muted)]">
          &quot;Proprietary vector embeddings, retrieval pipelines, and legal parameters shall remain strictly confidential under multi-tenant RAG isolation...&quot;
        </p>
      </div>

      {/* AI Risk Score Analysis */}
      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] sm:text-xs">
        <span className="text-[var(--fg-subtle)]">COMPLIANCE RATING</span>
        <span className="text-[#c5a059] font-bold tracking-widest bg-[#c5a059]/10 px-2 py-0.5 border border-[#c5a059]/30">
          98.4% SAFE
        </span>
      </div>
    </div>
  );
}

export function GenerateContractCTA() {
  return (
    <div className="accordify-panel border border-[var(--border-primary)] bg-[#121214] p-4 sm:p-5 flex items-center justify-between relative group hover:border-[#c5a059]/50 transition-colors duration-300">
      <div className="flex flex-col gap-1 font-mono text-xs tracking-widest">
        <span className="text-[var(--fg-subtle)] uppercase text-[10px]">ACTION PIPELINE</span>
        <span className="text-[var(--fg-primary)] font-semibold uppercase">
          GENERATE CONTRACT
        </span>
      </div>

      {/* Gold Action Button */}
      <div className="flex items-center gap-2 border border-[#c5a059]/60 px-3 py-1.5 bg-[#c5a059]/10 text-[#c5a059] font-mono text-xs tracking-widest uppercase font-semibold group-hover:bg-[#c5a059] group-hover:text-[#080808] transition-all duration-300">
        <span>EXECUTE</span>
        <span>→</span>
      </div>
    </div>
  );
}

export function ContractTelemetryPanel() {
  return (
    <div className="accordify-panel border border-[var(--border-primary)] bg-[#0a0a0c] p-4 sm:p-5 font-mono text-[10px] sm:text-xs tracking-widest text-[var(--fg-subtle)] space-y-2 uppercase">
      <div className="flex justify-between items-center text-[var(--fg-muted)]">
        <span>RETRIEVAL ENGINE</span>
        <span className="text-[#c5a059]">HYBRID RAG</span>
      </div>
      <div className="flex justify-between items-center">
        <span>LATENCY</span>
        <span>42MS</span>
      </div>
      <div className="flex justify-between items-center">
        <span>STORE</span>
        <span>SUPABASE VECTOR</span>
      </div>
    </div>
  );
}
