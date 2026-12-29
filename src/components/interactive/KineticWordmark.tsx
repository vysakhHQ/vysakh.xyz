"use client";

import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { usePointerVelocity } from "@/hooks/usePointerVelocity";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface KineticWordmarkProps {
  text: string;
  className?: string;
}

interface LetterAnimators {
  xTo: (val: number) => void;
  yTo: (val: number) => void;
  rotTo: (val: number) => void;
  scaleXTo: (val: number) => void;
  scaleYTo: (val: number) => void;
  skewXTo: (val: number) => void;
}

interface CachedCenter {
  cx: number;
  cy: number;
}

const MAX_INFLUENCE_RADIUS = 240;

export function KineticWordmark({ text, className = "" }: KineticWordmarkProps) {
  const letters = Array.from(text);
  const rootRef = useRef<HTMLHeadingElement>(null);
  const wrapperRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const animatorsRef = useRef<LetterAnimators[]>([]);
  const centersRef = useRef<CachedCenter[]>([]);
  const hasPlayedEntranceRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const measureCenters = useCallback(() => {
    if (typeof window === "undefined") return;
    centersRef.current = wrapperRefs.current.map((el) => {
      if (!el) return { cx: 0, cy: 0 };
      const rect = el.getBoundingClientRect();
      return {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
      };
    });
  }, []);

  // Setup GSAP quickTo animators and crisp one-shot entrance
  useEffect(() => {
    if (typeof window === "undefined") return;

    const wrappers = wrapperRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const targets = letterRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );

    const reducedNow =
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedNow) {
      gsap.killTweensOf(wrappers);
      gsap.killTweensOf(targets);
      gsap.set(wrappers, { opacity: 1, clearProps: "transform" });
      gsap.set(targets, { opacity: 1, clearProps: "transform" });
      measureCenters();
      return;
    }

    // Measure resting positions before entrance offsets run
    measureCenters();

    // One-shot short entrance pop on first mount (< 0.65s total); never drops to opacity: 0
    if (!hasPlayedEntranceRef.current) {
      hasPlayedEntranceRef.current = true;
      gsap.fromTo(
        wrappers,
        { y: 20, rotation: (i) => (i % 2 === 0 ? -3.5 : 3.5) },
        {
          y: 0,
          rotation: 0,
          duration: 0.48,
          stagger: 0.04,
          ease: "back.out(1.6)",
          clearProps: "transform",
          onComplete: measureCenters,
        }
      );
    }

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

      const duration = 0.34 + (idx % 3) * 0.045;
      const ease = "power2.out";

      return {
        xTo: gsap.quickTo(el, "x", { duration, ease }),
        yTo: gsap.quickTo(el, "y", { duration, ease }),
        rotTo: gsap.quickTo(el, "rotation", { duration, ease }),
        scaleXTo: gsap.quickTo(el, "scaleX", { duration: duration * 0.85, ease }),
        scaleYTo: gsap.quickTo(el, "scaleY", { duration: duration * 0.85, ease }),
        skewXTo: gsap.quickTo(el, "skewX", { duration: duration * 0.75, ease }),
      };
    });

    window.addEventListener("resize", measureCenters, { passive: true });
    window.addEventListener("scroll", measureCenters, { passive: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(measureCenters);
    }

    return () => {
      window.removeEventListener("resize", measureCenters);
      window.removeEventListener("scroll", measureCenters);
      gsap.killTweensOf(wrappers);
      gsap.killTweensOf(targets);
    };
  }, [prefersReducedMotion, measureCenters]);

  // Individual-letter pointer physics (no CharacterContext coupling)
  usePointerVelocity((pos) => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const centers = centersRef.current;

    letterRefs.current.forEach((el, idx) => {
      const anims = animatorsRef.current[idx];
      if (!el || !anims) return;

      const center = centers[idx];
      if (!center || (center.cx === 0 && center.cy === 0)) return;

      const dx = pos.x - center.cx;
      const dy = pos.y - center.cy;
      const dist = Math.hypot(dx, dy);

      if (dist < MAX_INFLUENCE_RADIUS) {
        const raw = 1 - dist / MAX_INFLUENCE_RADIUS;
        const factor = Math.pow(raw, 1.35);

        const push = 16 * factor;
        const targetX = dist > 0 ? (dx / dist) * -push : 0;
        const targetY = dist > 0 ? (dy / dist) * -push : 0;
        const targetRot = (dx / MAX_INFLUENCE_RADIUS) * -3.2 * factor;

        const velocityFactor = Math.min(Math.abs(pos.vx) / 9000, 0.045);
        const dir = Math.sign(pos.vx) || 1;

        anims.xTo(targetX);
        anims.yTo(targetY);
        anims.rotTo(targetRot);
        anims.scaleXTo(1 + velocityFactor * factor);
        anims.scaleYTo(1 - velocityFactor * 0.45 * factor);
        anims.skewXTo(-dir * velocityFactor * 28 * factor);
      } else {
        anims.xTo(0);
        anims.yTo(0);
        anims.rotTo(0);
        anims.scaleXTo(1);
        anims.scaleYTo(1);
        anims.skewXTo(0);
      }
    });
  });

  // Reset letters cleanly when cursor leaves the viewport
  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    const handleLeave = () => {
      animatorsRef.current.forEach((anims) => {
        anims.xTo(0);
        anims.yTo(0);
        anims.rotTo(0);
        anims.scaleXTo(1);
        anims.scaleYTo(1);
        anims.skewXTo(0);
      });
    };

    document.addEventListener("pointerleave", handleLeave);
    return () => document.removeEventListener("pointerleave", handleLeave);
  }, [prefersReducedMotion]);

  const handleLetterTap = (idx: number) => {
    if (prefersReducedMotion) return;
    const el = letterRefs.current[idx];
    if (!el) return;
    gsap.fromTo(
      el,
      { y: -14, rotation: idx % 2 === 0 ? -5 : 5, scale: 1.06 },
      { y: 0, rotation: 0, scale: 1, duration: 0.45, ease: "elastic.out(1, 0.45)" }
    );
  };

  return (
    <h1
      ref={rootRef}
      aria-label={text}
      className={`font-display uppercase leading-[0.86] tracking-[0.015em] select-none flex flex-nowrap items-baseline justify-start overflow-visible text-[clamp(3.9rem,13.5vw,12.25rem)] ${className}`}
    >
      {letters.map((letter, idx) => (
        <span
          key={`${letter}-${idx}`}
          ref={(el) => {
            wrapperRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="inline-block will-change-transform"
        >
          <span
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            onClick={() => handleLetterTap(idx)}
            className="wordmark-letter inline-block cursor-pointer will-change-transform"
          >
            {letter}
          </span>
        </span>
      ))}
    </h1>
  );
}
