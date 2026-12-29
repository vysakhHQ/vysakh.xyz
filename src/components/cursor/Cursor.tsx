"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useCursor } from "./CursorContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function subscribePointerMedia(callback: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerServerSnapshot() {
  return false;
}

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { cursorState, cursorLabel } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribePointerMedia,
    getPointerSnapshot,
    getPointerServerSnapshot
  );

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion || !cursorRef.current) return;

    const el = cursorRef.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.15, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.15, ease: "power3.out" });

    const handlePointerMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [isFinePointer, prefersReducedMotion]);

  const isVisible = isFinePointer && !prefersReducedMotion;
  const isScroll = cursorState === "SCROLL";
  const isView = cursorState === "VIEW";
  const displayLabel =
    cursorLabel || (isScroll ? "SCROLL ↓" : isView ? "VIEW ↗" : null);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-opacity duration-200 ease-out ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none invisible"
      }`}
    >
      {/* Restrained Core Cursor Point */}
      <div
        className={`rounded-full bg-[var(--fg-primary)] transition-all duration-200 ease-out flex items-center justify-center ${
          displayLabel
            ? "px-3 py-1 bg-[var(--fg-primary)] text-[var(--bg-primary)] font-mono text-[10px] tracking-widest font-semibold uppercase shadow-lg"
            : "w-2.5 h-2.5"
        }`}
      >
        {displayLabel && <span>{displayLabel}</span>}
      </div>
    </div>
  );
}
