"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { Header } from "@/components/navigation/Header";
import { HeroTitle } from "./HeroTitle";
import { HeroMetaUpper, HeroMetaLower } from "./HeroMeta";
import { ScrollIndicator } from "./ScrollIndicator";
import { SelectedWork } from "@/components/work/SelectedWork";
import { CharacterProvider } from "@/components/character/CharacterContext";
import { CharacterStage } from "@/components/character/CharacterStage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Responsive, direct Lenis Smooth Scroll
  useGSAP(
    () => {
      if (typeof window === "undefined" || prefersReducedMotion) return;

      const lenis = new Lenis({
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tickerCb = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tickerCb);
        lenis.destroy();
      };
    },
    { dependencies: [prefersReducedMotion] }
  );

  // Overlapping 3-Stage Scroll Choreography (ZERO Dead Zone Gap)
  useGSAP(
    () => {
      if (typeof window === "undefined" || prefersReducedMotion || !containerRef.current) return;

      const ctx = gsap.context(() => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%", // Compact, tight 100vh scroll distance
            scrub: 0.4,    // Direct scrub connection
            pin: true,     // Pin stage so there is ZERO black dead zone!
            invalidateOnRefresh: true,
          },
        });

        const letterWrappers = gsap.utils.toArray<HTMLElement>(".hero-letter-scroll-wrapper");

        // STAGE A: TENSION (0% - 35% Scroll) - Asymmetric letter separation
        scrollTl.to(
          letterWrappers[0],
          { x: "-80px", y: "-40px", scale: 1.05, rotation: -3, ease: "none" },
          0
        );
        scrollTl.to(
          letterWrappers[1],
          { x: "-30px", y: "-110px", scale: 1.12, ease: "none" },
          0
        );
        scrollTl.to(
          letterWrappers[2],
          { x: "0px", y: "-25px", scale: 1.18, ease: "none" },
          0
        );
        scrollTl.to(
          letterWrappers[3],
          { x: "50px", y: "70px", scale: 0.95, ease: "none" },
          0
        );
        scrollTl.to(
          letterWrappers[4],
          { x: "110px", y: "-50px", scale: 1.08, ease: "none" },
          0
        );
        scrollTl.to(
          letterWrappers[5],
          { x: "160px", y: "30px", scale: 1.03, rotation: 2, ease: "none" },
          0
        );

        // Metadata displacement along structural grid
        scrollTl.to(".hero-meta-upper", { y: -80, opacity: 0, ease: "none" }, 0);
        scrollTl.to(".hero-meta-lower", { y: 60, opacity: 0, ease: "none" }, 0);
        scrollTl.to(".scroll-indicator", { y: 40, opacity: 0, ease: "none" }, 0);

        // STAGE B: DECONSTRUCTION (20% - 65% Scroll) - Typography becomes abstract graphic material
        scrollTl.to(
          letterWrappers[0],
          { x: "-240px", y: "-120px", scale: 1.4, opacity: 0, ease: "none" },
          0.2
        );
        scrollTl.to(
          letterWrappers[1],
          { x: "-120px", y: "-280px", scale: 1.6, opacity: 0, ease: "none" },
          0.2
        );
        scrollTl.to(
          letterWrappers[2],
          { x: "-60px", y: "-180px", scale: 1.8, opacity: 0, ease: "none" },
          0.2
        );
        scrollTl.to(
          letterWrappers[3],
          { x: "160px", y: "220px", scale: 1.3, opacity: 0, ease: "none" },
          0.2
        );
        scrollTl.to(
          letterWrappers[4],
          { x: "320px", y: "-140px", scale: 1.5, opacity: 0, ease: "none" },
          0.2
        );
        scrollTl.to(
          letterWrappers[5],
          { x: "420px", y: "110px", scale: 1.35, opacity: 0, ease: "none" },
          0.2
        );

        // Grid transformation
        scrollTl.to(".grid-bg", { opacity: 0.2, ease: "none" }, 0.15);

        // STAGE C: OVERLAPPING RECONSTRUCTION & MASKED REVEAL (20% - 85% Scroll)
        // Chapter 01 emerges DIRECTLY behind deconstructing typography
        scrollTl.to(
          ".chapter-01-boundary",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            ease: "none",
          },
          0.2
        );

        scrollTl.to(
          ".chapter-01-content",
          {
            y: 0,
            opacity: 1,
            ease: "none",
          },
          0.3
        );

        // Accordify UI Fragments assemble in parallel (40% - 85% Scroll)
        const accordifyPanels = gsap.utils.toArray<HTMLElement>(".accordify-panel");
        scrollTl.to(
          accordifyPanels,
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: "none",
          },
          0.4
        );
      }, containerRef);

      return () => ctx.revert();
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <CharacterProvider>
      <div ref={containerRef} className="relative w-full min-h-screen bg-[var(--bg-primary)]">
        {/* Pinned Stage Container for Seamless Overlap */}
        <div className="relative w-full min-h-screen overflow-hidden">
          {/* Chapter 00 Hero Stage */}
          <section className="absolute inset-0 w-full h-full flex flex-col justify-between p-6 sm:p-12 md:p-16 z-10 pointer-events-none">
            {/* Background Grid */}
            <div
              className="grid-bg absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none transition-opacity duration-300"
              aria-hidden="true"
            />

            {/* Character Interaction Boundary Layer (GPU transform stage) */}
            <CharacterStage />

            {/* Navigation Header */}
            <div className="pointer-events-auto">
              <Header />
            </div>

            {/* Main Hero Editorial Stage */}
            <div className="relative z-10 my-auto py-12 flex flex-col items-start justify-center w-full pointer-events-auto">
              <HeroMetaUpper />
              <HeroTitle />
              <HeroMetaLower />
            </div>

            {/* Scroll Affordance Bar */}
            <footer className="relative z-20 flex items-center justify-between pt-4 border-t border-[var(--border-primary)] pointer-events-auto">
              <div className="font-mono text-xs tracking-widest text-[var(--fg-subtle)] uppercase">
                CHAPTER // 00
              </div>
              <ScrollIndicator />
            </footer>
          </section>

          {/* Chapter 01 Entry: Masked Overlap Reveal directly behind Hero */}
          <section
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            className="chapter-01-boundary absolute inset-0 w-full h-full flex flex-col justify-start bg-[var(--bg-primary)] text-[var(--fg-primary)] select-none z-20 overflow-y-auto overflow-x-hidden"
          >
            <div className="chapter-01-content translate-y-10 opacity-0 w-full flex flex-col items-start">
              {/* Chapter 01 Header */}
              <div className="w-full p-6 sm:p-12 md:p-16 flex flex-col items-start gap-4 border-b border-[var(--border-primary)]">
                <div className="font-mono text-xs tracking-widest uppercase text-[var(--fg-muted)] flex items-center gap-3">
                  <span className="font-semibold text-[var(--fg-primary)]">01</span>
                  <span className="text-[var(--fg-subtle)]">{"//"}</span>
                  <span>CHAPTER 01</span>
                </div>

                <h2 className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tighter uppercase leading-none text-[var(--fg-primary)]">
                  SELECTED WORK
                </h2>

                <div className="font-mono text-xs sm:text-sm tracking-widest uppercase text-[var(--fg-subtle)] flex flex-wrap items-center gap-x-4 gap-y-2 border-l-2 border-[var(--border-primary)] pl-4">
                  <span>SELECTED PROJECTS</span>
                  <span>/</span>
                  <span>RESEARCH</span>
                  <span>/</span>
                  <span>EXPERIMENTS</span>
                </div>
              </div>

              {/* Chapter 01 Main Focus: Accordify */}
              <SelectedWork />
            </div>
          </section>
        </div>
      </div>
    </CharacterProvider>
  );
}
