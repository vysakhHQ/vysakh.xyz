"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Restrained one-shot scroll reveal.
 * Never sets elements invisible in SSR HTML, never pins, never loops.
 */
export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Only animate elements that start below the fold
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0.25,
        duration: 0.55,
        delay,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion, delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
