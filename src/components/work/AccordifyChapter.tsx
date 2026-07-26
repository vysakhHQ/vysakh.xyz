"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePointerVelocity } from "@/hooks/usePointerVelocity";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  AccordifyLogoMark,
  NDADocumentPanel,
  GenerateContractCTA,
  ContractTelemetryPanel,
} from "./AccordifyUIFragments";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AccordifyChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // GSAP ScrollTrigger Assembly Animation
  useGSAP(
    () => {
      if (typeof window === "undefined" || prefersReducedMotion || !containerRef.current) return;

      const ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".accordify-panel");

        // Initial setup for gradual assembly
        gsap.set(panels, {
          y: 45,
          opacity: 0,
        });

        // ScrollTrigger reveal timeline
        gsap.to(panels, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }, containerRef);

      return () => ctx.revert();
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  // Subtle Mouse Parallax on UI Fragments (Desktop Fine Pointer Only)
  usePointerVelocity((pos) => {
    if (prefersReducedMotion || typeof window === "undefined" || !fragmentsRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = fragmentsRef.current.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return; // Only when in viewport

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = (pos.x - centerX) / rect.width;
    const dy = (pos.y - centerY) / rect.height;

    const panels = fragmentsRef.current.querySelectorAll<HTMLElement>(".accordify-panel");
    panels.forEach((panel, idx) => {
      const depth = (idx + 1) * 6; // Tiny controlled parallax (6px to 24px)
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
      className="relative w-full min-h-screen py-16 sm:py-24 border-b border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--fg-primary)] select-none overflow-hidden"
    >
      {/* Background Structural Grid */}
      <div
        className="grid-bg absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex flex-col gap-12 sm:gap-16">
        {/* Project Header & Identity Metadata */}
        <header className="w-full flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-[var(--border-primary)] pb-8 gap-8">
          <div className="flex flex-col items-start gap-4">
            <AccordifyLogoMark />

            <h3 className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tighter uppercase leading-none text-[var(--fg-primary)]">
              ACCORDIFY
            </h3>

            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-[#c5a059]">
              AI CONTRACT INTELLIGENCE
            </p>
          </div>

          {/* Project Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-xs tracking-widest text-[var(--fg-subtle)] uppercase">
            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">YEAR</span>
              <span className="text-[var(--fg-primary)] font-semibold">2026</span>
            </div>

            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3">
              <span className="text-[var(--fg-muted)] text-[10px]">ROLE</span>
              <span className="text-[var(--fg-primary)] font-semibold">
                BACKEND ENGINEERING
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l border-[var(--border-primary)] pl-3 col-span-2 sm:col-span-2">
              <span className="text-[var(--fg-muted)] text-[10px]">STACK</span>
              <span className="text-[var(--fg-primary)] font-semibold">
                NESTJS / SUPABASE / NEXT.JS / AI
              </span>
            </div>
          </div>
        </header>

        {/* Editorial Description & UI Fragments Composition */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Short Editorial Overview */}
          <div className="lg:col-span-4 flex flex-col gap-6 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
            <p>
              Production-grade contract intelligence platform combining multi-tenant LLM retrieval with deterministic legal analysis.
            </p>
            <p className="text-[var(--fg-subtle)]">
              Engineered for high-throughput clause extraction, automated risk scoring, and zero-leakage NDA verification pipelines.
            </p>
          </div>

          {/* Right Column: Editorial Cut-Out UI Fragments */}
          <div
            ref={fragmentsRef}
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
          >
            <NDADocumentPanel />
            <div className="flex flex-col gap-6 justify-between">
              <GenerateContractCTA />
              <ContractTelemetryPanel />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
