"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface IntroSequenceProps {
  onComplete?: () => void;
}

const IDENTITY_WORDS = [
  "INITIALIZING",
  "ENGINEERING",
  "RESEARCH",
  "SYSTEMS",
  "EXPERIMENTS",
];

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldPlayIntro, setShouldPlayIntro] = useState<boolean | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Check sessionStorage and URL param for intro replay
  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      const urlParams = new URLSearchParams(window.location.search);
      const forceIntro = urlParams.get("intro") === "1";
      const hasSeenIntro = sessionStorage.getItem("vysakh-intro-seen");

      if (forceIntro || !hasSeenIntro) {
        setShouldPlayIntro(true);
      } else {
        setShouldPlayIntro(false);
        if (onComplete) onComplete();
      }
    },
    { scope: containerRef }
  );

  // Run the refined GSAP Intro Timeline or set immediate final state
  useGSAP(
    () => {
      if (shouldPlayIntro === null || !containerRef.current) return;

      // Skipped intro (already seen or reduced motion preference)
      if (!shouldPlayIntro || prefersReducedMotion) {
        gsap.set(".grid-bg", { opacity: 0.4 });
        gsap.set(".intro-header-left, .intro-header-right", { opacity: 1, y: 0 });
        gsap.set(".vysakh-display-container", {
          opacity: 1,
          scale: 1,
          y: 0,
          letterSpacing: "-0.05em",
        });
        gsap.set(".intro-footer, .intro-status-badge, .intro-section-badge", {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        gsap.set(".border-draw-h", { scaleX: 1 });
        gsap.set(".identity-word", { opacity: 0 });
        if (onComplete) onComplete();
        return;
      }

      // Mark intro as seen in sessionStorage
      sessionStorage.setItem("vysakh-intro-seen", "true");

      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });

        // 1. Initial State Setup
        gsap.set(".grid-bg", { opacity: 0 });
        gsap.set(".intro-header-left", { opacity: 0, y: -10 });
        gsap.set(".intro-header-right", { opacity: 0, y: -10 });
        gsap.set(".identity-word", { opacity: 0, yPercent: 80 });
        gsap.set(".vysakh-display-container", {
          opacity: 0,
          scale: 0.95,
          y: 0,
          letterSpacing: "-0.05em",
        });
        gsap.set(".intro-section-badge", { opacity: 0, y: 8 });
        gsap.set(".intro-status-badge", { opacity: 0, scale: 0.95 });
        gsap.set(".intro-footer", { opacity: 0, y: 10 });
        gsap.set(".border-draw-h", { scaleX: 0, transformOrigin: "left center" });

        // ACT 1: Rapid Identity Signal & Top Metadata (0.0s – 0.95s)
        tl.to(
          [".intro-header-left", ".intro-header-right"],
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.05
        );

        const wordElements = gsap.utils.toArray<HTMLElement>(".identity-word");
        const wordInterval = 0.15;
        wordElements.forEach((el, index) => {
          const startTime = 0.12 + index * wordInterval;
          // Enter from below
          tl.to(
            el,
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.1,
              ease: "power2.out",
            },
            startTime
          );
          // Exit upward
          tl.to(
            el,
            {
              opacity: 0,
              yPercent: -80,
              duration: 0.09,
              ease: "power2.in",
            },
            startTime + 0.1
          );
        });

        // ACT 2: Resolve into Single VYSAKH Object (0.95s)
        tl.to(
          ".vysakh-display-container",
          {
            opacity: 1,
            scale: 1,
            duration: 0.18,
            ease: "power2.out",
          },
          0.92
        );

        // ACT 3 & 4: Typographic Impact & Recomposition with Responsive Parameters
        mm.add(
          {
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
          },
          (context) => {
            const { isDesktop } = context.conditions as {
              isDesktop: boolean;
              isMobile: boolean;
            };
            const maxScale = isDesktop ? 7.5 : 9.5;
            const maxTracking = isDesktop ? "0.3em" : "0.4em";

            // ACT 3: Extreme Scale Expansion (1.12s - 1.55s)
            // Accelerated surge into peak scale
            tl.to(
              ".vysakh-display-container",
              {
                scale: maxScale,
                letterSpacing: maxTracking,
                duration: 0.43,
                ease: "power4.in",
              },
              1.12
            );

            // ACT 4: Decelerating Recomposition into Final Position (1.55s - 2.40s)
            tl.to(
              ".vysakh-display-container",
              {
                scale: 1,
                letterSpacing: "-0.05em",
                duration: 0.85,
                ease: "power3.out",
              },
              1.55
            );

            // ACT 5: Mechanical Micro Settle (2.40s - 2.55s)
            tl.to(
              ".vysakh-display-container",
              {
                y: 0,
                duration: 0.15,
                ease: "power2.out",
              },
              2.4
            );
          }
        );

        // ACT 4 Parallel Materialization of Structural Foundation (1.65s - 2.45s)
        tl.to(
          ".grid-bg",
          {
            opacity: 0.4,
            duration: 0.7,
            ease: "power2.out",
          },
          1.65
        );

        tl.to(
          ".border-draw-h",
          {
            scaleX: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power3.inOut",
          },
          1.85
        );

        tl.to(
          ".intro-section-badge",
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          2.05
        );

        tl.to(
          ".intro-status-badge",
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "power3.out",
          },
          2.15
        );

        tl.to(
          ".intro-footer",
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          2.25
        );

        // Seamless dissolve into interactive Hero stage
        tl.to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.35,
            ease: "power2.inOut",
          },
          2.6
        );
      }, containerRef);

      return () => {
        ctx.revert();
        mm.revert();
      };
    },
    { dependencies: [shouldPlayIntro, prefersReducedMotion], scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 md:p-16 select-none overflow-hidden bg-[var(--bg-primary)] text-[var(--fg-primary)]"
    >
      {/* Background Structural Grid */}
      <div
        className="grid-bg absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Top Border Line */}
      <div
        className="border-draw-h absolute top-0 left-0 right-0 h-[1px] bg-[var(--border-primary)]"
        aria-hidden="true"
      />

      {/* Header Metadata Bar */}
      <header className="relative z-20 flex items-center justify-between border-b border-[var(--border-primary)] pb-4 font-mono text-xs tracking-widest uppercase text-[var(--fg-muted)]">
        <span className="intro-header-left">VYSAKH.XYZ</span>
        <span className="intro-header-right">PORTFOLIO / 2026</span>
      </header>

      {/* Center Stage for Single Continuous Choreography */}
      <main className="relative z-10 my-auto py-16 flex flex-col items-start justify-center min-h-[50vh] w-full">
        {/* Act 1: Microtype Identity Signal Words Slot */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-30">
          <div className="relative h-14 w-full flex items-center justify-center">
            {IDENTITY_WORDS.map((word) => (
              <span
                key={word}
                className="identity-word absolute font-mono text-base sm:text-lg md:text-xl tracking-[0.35em] font-semibold uppercase text-[var(--fg-primary)] border-y border-[var(--border-primary)] py-1.5 px-4 bg-[var(--bg-primary)]"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Act 2, 3, 4 & 5: Single VYSAKH Object Transformations & Final Hero Composition */}
        <div className="relative z-20 w-full flex flex-col items-start justify-center">
          <div className="font-mono text-xs tracking-widest uppercase text-[var(--fg-subtle)] mb-4 intro-section-badge">
            00 // FOUNDATION
          </div>

          <div className="vysakh-display-container origin-left transform-gpu will-change-transform">
            <h1 className="vysakh-display-text text-7xl sm:text-9xl md:text-[12rem] lg:text-[16rem] font-extrabold tracking-tighter leading-none uppercase text-[var(--fg-primary)] select-none">
              VYSAKH
            </h1>
          </div>

          {/* Settled Status Badge */}
          <div className="intro-status-badge mt-8 sm:mt-12 flex items-center gap-3 border border-[var(--border-primary)] px-4 py-2 bg-[var(--bg-surface)]">
            <span className="h-2 w-2 rounded-full bg-[var(--fg-primary)] animate-pulse" />
            <span className="font-mono text-xs sm:text-sm tracking-widest uppercase text-[var(--fg-muted)]">
              SYSTEM INITIALIZED
            </span>
          </div>
        </div>
      </main>

      {/* Bottom Structural Line */}
      <div
        className="border-draw-h absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--border-primary)]"
        aria-hidden="true"
      />

      {/* Footer Technical Metadata Bar */}
      <footer className="intro-footer relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-[var(--border-primary)] pt-4 font-mono text-xs tracking-widest text-[var(--fg-subtle)] gap-2">
        <div>LAT 00°00&apos;N / LON 00°00&apos;E</div>
        <div>CONTROLLED CHAOS FOUNDATION</div>
        <div>ENGINEERING ENVIRONMENT READY</div>
      </footer>
    </div>
  );
}
