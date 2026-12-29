"use client";

import React, { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { usePointerVelocity } from "@/hooks/usePointerVelocity";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCharacterContext } from "@/components/character/CharacterContext";
import { LetterBounds } from "@/types/character";

const LETTERS = ["V", "Y", "S", "A", "K", "H"];

interface CachedLetterCenter {
  centerX: number;
  centerY: number;
}

export function HeroTitle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cachedCentersRef = useRef<CachedLetterCenter[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const { setLetterBounds } = useCharacterContext();

  // Measure and cache resting geometry for all letters
  const updateGeometryCache = useCallback(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const boundsList: LetterBounds[] = [];
    const centersList: CachedLetterCenter[] = [];

    const containerRect = containerRef.current.getBoundingClientRect();

    letterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      centersList[idx] = { centerX, centerY };

      boundsList.push({
        letter: LETTERS[idx],
        index: idx,
        x: rect.left,
        y: rect.top,
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        centerX,
        centerY,
        stageX: rect.left - containerRect.left,
        stageY: rect.top - containerRect.top,
      });
    });

    cachedCentersRef.current = centersList;
    setLetterBounds(boundsList);
  }, [setLetterBounds]);

  // Animators for inner physics target elements
  const animatorsRef = useRef<
    {
      xTo: (val: number) => void;
      yTo: (val: number) => void;
      rotTo: (val: number) => void;
      scaleXTo: (val: number) => void;
      scaleYTo: (val: number) => void;
      skewXTo: (val: number) => void;
    }[]
  >([]);

  // Initialize GSAP quickTo animators and setup geometry cache listeners
  useEffect(() => {
    if (prefersReducedMotion) return;

    animatorsRef.current = letterRefs.current.map((el, idx) => {
      if (!el) {
        return {
          xTo: () => {},
          yTo: () => {},
          rotTo: () => {},
          scaleXTo: () => {},
          scaleYTo: () => {},
          skewXTo: () => {},
        };
      }
      // Staggered durations (0.35s to 0.45s) for subtle organic return timing
      const returnDuration = 0.35 + (idx % 3) * 0.04;
      const ease = "power2.out";

      return {
        xTo: gsap.quickTo(el, "x", { duration: returnDuration, ease }),
        yTo: gsap.quickTo(el, "y", { duration: returnDuration, ease }),
        rotTo: gsap.quickTo(el, "rotation", { duration: returnDuration, ease }),
        scaleXTo: gsap.quickTo(el, "scaleX", { duration: returnDuration * 0.8, ease }),
        scaleYTo: gsap.quickTo(el, "scaleY", { duration: returnDuration * 0.8, ease }),
        skewXTo: gsap.quickTo(el, "skewX", { duration: returnDuration * 0.7, ease }),
      };
    });

    // Initial measurement
    updateGeometryCache();

    // Cache invalidation & refresh listeners
    window.addEventListener("resize", updateGeometryCache, { passive: true });
    window.addEventListener("scroll", updateGeometryCache, { passive: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(updateGeometryCache);
    }

    return () => {
      window.removeEventListener("resize", updateGeometryCache);
      window.removeEventListener("scroll", updateGeometryCache);
    };
  }, [prefersReducedMotion, updateGeometryCache]);

  // Field of Influence pointer proximity & velocity listener with cached coordinates
  usePointerVelocity((pos) => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const maxRadius = 260; // Field of influence radius in px

    letterRefs.current.forEach((el, index) => {
      if (!el) return;
      const anims = animatorsRef.current[index];
      if (!anims) return;

      const cached = cachedCentersRef.current[index];
      // Fallback to direct measurement only if cache not yet populated
      const centerX = cached?.centerX ?? (el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2);
      const centerY = cached?.centerY ?? (el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2);

      const dx = pos.x - centerX;
      const dy = pos.y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxRadius) {
        // Smooth field of influence falloff curve
        const rawFactor = 1 - dist / maxRadius;
        const factor = Math.pow(rawFactor, 1.4); // Controlled non-linear decay

        // Spatial translation (8px to 22px max)
        const targetX = (dx / (dist || 1)) * -20 * factor;
        const targetY = (dy / (dist || 1)) * -20 * factor;

        // Subtle rotation (±2.0 degrees)
        const targetRot = (dx / maxRadius) * -2.2 * factor;

        // Velocity-based directional stretch & tilt
        const velocityStretch = Math.min(Math.abs(pos.vx) / 10000, 0.05);
        const velocityDir = Math.sign(pos.vx) || 1;
        const targetScaleX = 1 + velocityStretch * factor;
        const targetScaleY = 1 - velocityStretch * 0.4 * factor;
        const targetSkewX = -velocityDir * velocityStretch * 35 * factor;

        anims.xTo(targetX);
        anims.yTo(targetY);
        anims.rotTo(targetRot);
        anims.scaleXTo(targetScaleX);
        anims.scaleYTo(targetScaleY);
        anims.skewXTo(targetSkewX);
      } else {
        // Smooth return to neutral state under tension
        anims.xTo(0);
        anims.yTo(0);
        anims.rotTo(0);
        anims.scaleXTo(1);
        anims.scaleYTo(1);
        anims.skewXTo(0);
      }
    });
  });

  return (
    <div
      ref={containerRef}
      className="vysakh-display-container relative z-20 w-full select-none origin-left transform-gpu will-change-transform"
    >
      <h1 className="vysakh-display-text text-7xl sm:text-9xl md:text-[12rem] lg:text-[16rem] font-extrabold tracking-tighter leading-none uppercase text-[var(--fg-primary)] flex items-center overflow-visible">
        {LETTERS.map((letter, idx) => (
          <span
            key={`${letter}-${idx}`}
            className="hero-letter-scroll-wrapper inline-block transform-gpu will-change-transform"
          >
            <span
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              className="hero-letter-physics-target inline-block transform-gpu will-change-transform"
            >
              {letter}
            </span>
          </span>
        ))}
      </h1>
    </div>
  );
}
