"use client";

import React from "react";
import Image from "next/image";
import { useCursor } from "@/components/cursor/CursorContext";

export function AccordifyLogoMark() {
  return (
    <div className="flex items-center gap-3">
      {/* Real Accordify Brand Logo Asset */}
      <div className="relative w-8 h-8 flex items-center justify-center p-0.5 border border-[#c5a059]/30 bg-[#0d0d0e]">
        <Image
          src="/projects/accordify/logo.png"
          alt="Accordify Logo"
          width={32}
          height={32}
          className="object-contain"
          priority
        />
      </div>
      <span className="font-mono text-sm tracking-[0.25em] font-bold text-[var(--fg-primary)] uppercase">
        ACCORDIFY
      </span>
    </div>
  );
}

export function AccordifyMainHeroCrop() {
  const { setCursorState } = useCursor();

  return (
    <div
      onMouseEnter={() => setCursorState("VIEW")}
      onMouseLeave={() => setCursorState("DEFAULT")}
      className="accordify-panel border border-[var(--border-primary)] bg-[#0c0c0e] relative overflow-hidden group transition-border duration-300 hover:border-[#c5a059]/50 w-full"
    >
      {/* Structural Gold Line Accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/50 to-transparent z-20" />

      {/* Art-Directed Dominant Real Dark Interface Crop */}
      <div className="relative w-full h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] overflow-hidden bg-[#0a0a0c]">
        <Image
          src="/projects/accordify/landing-dark.png"
          alt="Accordify Real Product Interface"
          fill
          sizes="(max-width: 1024px) 100vw, 65vw"
          quality={98}
          priority
          className="object-cover object-[0%_0%] sm:object-[2%_2%] md:object-[3%_4%] filter brightness-[0.96] contrast-[1.04] group-hover:scale-[1.01] transition-transform duration-700 ease-out"
        />
      </div>

      {/* Structural Caption Footer */}
      <div className="p-4 border-t border-[var(--border-subtle)] bg-[#080808] flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-widest text-[var(--fg-muted)] uppercase">
        <span>REAL INTERFACE // LEGAL OPERATING SYSTEM</span>
        <span className="text-[#c5a059]">VIEW ↗</span>
      </div>
    </div>
  );
}

export function AccordifyWorkflowCrop() {
  const { setCursorState } = useCursor();

  return (
    <div
      onMouseEnter={() => setCursorState("VIEW")}
      onMouseLeave={() => setCursorState("DEFAULT")}
      className="accordify-panel border border-[var(--border-primary)] bg-[#0d0d0f] relative overflow-hidden group transition-border duration-300 hover:border-[#c5a059]/50 w-full flex flex-col justify-between"
    >
      {/* Art-Directed Secondary Light Interface Crop */}
      <div className="relative w-full h-[220px] sm:h-[260px] overflow-hidden bg-[#0c0c0e]">
        <Image
          src="/projects/accordify/landing-light.png"
          alt="Accordify Contract Workflow Interface"
          fill
          sizes="(max-width: 768px) 100vw, 35vw"
          quality={95}
          className="object-cover object-[2%_5%] sm:object-[5%_10%] filter brightness-[0.92] contrast-[1.04] group-hover:scale-[1.015] transition-transform duration-700 ease-out"
        />
      </div>

      {/* Caption Footer */}
      <div className="p-4 border-t border-[var(--border-subtle)] bg-[#0a0a0c] flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-widest text-[var(--fg-subtle)] uppercase">
        <span>WORKFLOW & REVIEW</span>
        <span className="text-[#c5a059]">DETAIL ↗</span>
      </div>
    </div>
  );
}

export function AccordifySystemCapabilities() {
  return (
    <div className="accordify-panel border border-[var(--border-primary)] bg-[#08080a] p-6 font-mono text-xs tracking-widest text-[var(--fg-subtle)] space-y-4 uppercase h-full flex flex-col justify-between">
      <div className="text-[var(--fg-muted)] font-semibold border-b border-[var(--border-subtle)] pb-2 flex items-center justify-between">
        <span>SYSTEMS</span>
        <span className="text-[#c5a059]">{"// REAL PRODUCT"}</span>
      </div>

      <div className="space-y-3 text-[var(--fg-primary)] pt-1">
        <div className="flex items-center gap-2 border-l border-[var(--border-primary)] pl-3">
          <span className="h-1 w-1 rounded-full bg-[#c5a059]" />
          <span>CONTRACT GENERATION</span>
        </div>
        <div className="flex items-center gap-2 border-l border-[var(--border-primary)] pl-3">
          <span className="h-1 w-1 rounded-full bg-[#c5a059]" />
          <span>DOCUMENT INTELLIGENCE</span>
        </div>
        <div className="flex items-center gap-2 border-l border-[var(--border-primary)] pl-3">
          <span className="h-1 w-1 rounded-full bg-[#c5a059]" />
          <span>AUTHENTICITY DETECTION</span>
        </div>
        <div className="flex items-center gap-2 border-l border-[var(--border-primary)] pl-3">
          <span className="h-1 w-1 rounded-full bg-[#c5a059]" />
          <span>CONTRACT MANAGEMENT</span>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border-subtle)] text-[10px] text-[var(--fg-subtle)]">
        AUTHENTIC PRODUCT MATERIAL
      </div>
    </div>
  );
}
