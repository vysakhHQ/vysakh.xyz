"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { usePointerVelocity } from "@/hooks/usePointerVelocity";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  AccordifyLogoMark,
  AccordifyMainHeroCrop,
  AccordifyWorkflowCrop,
  AccordifySystemCapabilities,
} from "./AccordifyUIFragments";

export function AccordifyChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Architectural Parallax on UI Fragments (Desktop Fine Pointer Only)
  usePointerVelocity((pos) => {
    if (prefersReducedMotion || typeof window === "undefined" || !fragmentsRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = fragmentsRef.current.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = (pos.x - centerX) / rect.width;
    const dy = (pos.y - centerY) / rect.height;

    const panels = fragmentsRef.current.querySelectorAll<HTMLElement>(".accordify-panel");
    panels.forEach((panel, idx) => {
      const depth = (idx + 1) * 4; // Controlled architectural depth (4px to 12px max)
      gsap.to(panel, {
        x: dx * depth,
        y: dy * depth,
        duration: 0.6,
        ease: "power2.out",
      });
    });
  });

  return (
    <article
      ref={containerRef}
      className="relative w-full py-12 sm:py-16 pb-8 border-b border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--fg-primary)] select-none overflow-hidden"
    >
      {/* Background Structural Grid */}
      <div
        className="grid-bg absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex flex-col gap-12">
        {/* Project Header & Master 12-Column Grid Alignment */}
        <header className="w-full grid grid-cols-12 gap-8 items-end border-b border-[var(--border-primary)] pb-8">
          <div className="col-span-12 lg:col-span-7 flex flex-col items-start gap-4">
            <AccordifyLogoMark />

            <h3 className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tighter uppercase leading-none text-[var(--fg-primary)]">
              ACCORDIFY
            </h3>

            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-[#c5a059]">
              AI CONTRACT INTELLIGENCE
            </p>
          </div>

          {/* Authentic Project Metadata Grid */}
          <div className="col-span-12 lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs tracking-widest text-[var(--fg-subtle)] uppercase">
            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">YEAR</span>
              <span className="text-[var(--fg-primary)] font-semibold">2026</span>
            </div>

            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">ROLE</span>
              <span className="text-[var(--fg-primary)] font-semibold">
                BACKEND
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">TEAM</span>
              <span className="text-[var(--fg-primary)] font-semibold">10</span>
            </div>

            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">STACK</span>
              <span className="text-[var(--fg-primary)] font-semibold">
                NESTJS / SUPABASE
              </span>
            </div>
          </div>
        </header>

        {/* Master 12-Column Layout Body */}
        <div className="w-full grid grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column (col-span-12 lg:col-span-4): Project Description & Systems */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
            <p className="text-[var(--fg-primary)]">
              AI-powered contract generation and document intelligence platform built for structured legal workflows.
            </p>
            <p className="text-[var(--fg-subtle)]">
              Backend development focused on application services, authentication infrastructure, and contract-generation workflows.
            </p>

            <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3 font-mono text-xs tracking-widest text-[var(--fg-subtle)] uppercase">
              <div className="text-[var(--fg-muted)] font-semibold flex items-center justify-between">
                <span>SYSTEMS</span>
                <span className="text-[#c5a059]">{"// CAPABILITIES"}</span>
              </div>
              <div className="space-y-2 text-[var(--fg-primary)] text-[11px]">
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
            </div>
          </div>

          {/* Right Column (col-span-12 lg:col-span-8): Real Asset Cut-Outs */}
          <div
            ref={fragmentsRef}
            className="col-span-12 lg:col-span-8 flex flex-col gap-8 items-stretch"
          >
            <AccordifyMainHeroCrop />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <AccordifyWorkflowCrop />
              <AccordifySystemCapabilities />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
