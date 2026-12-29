"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useCursor } from "@/components/cursor/CursorContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ScrollIndicator() {
  const containerRef = useRef<HTMLButtonElement>(null);
  const { setCursorState } = useCursor();
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.2;

    gsap.to(containerRef.current, {
      x,
      y,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handlePointerLeave = () => {
    setCursorState("DEFAULT");
    if (!containerRef.current) return;
    gsap.to(containerRef.current, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleScrollClick = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
      behavior: "smooth",
    });
  };

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={handleScrollClick}
      onPointerMove={handlePointerMove}
      onMouseEnter={() => setCursorState("SCROLL")}
      onMouseLeave={handlePointerLeave}
      className="scroll-indicator group relative cursor-pointer font-mono text-xs tracking-widest uppercase text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors duration-200 flex items-center gap-3 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[var(--border-primary)] border border-transparent hover:border-[var(--border-primary)]"
      aria-label="Scroll to explore selected work"
    >
      <span className="font-semibold text-[var(--fg-primary)]">01</span>
      <span className="text-[var(--fg-subtle)]">{"//"}</span>
      <span className="group-hover:translate-y-0.5 transition-transform duration-200 inline-block">
        SCROLL ↓
      </span>
    </button>
  );
}
