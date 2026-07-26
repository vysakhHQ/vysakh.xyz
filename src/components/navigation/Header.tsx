"use client";

import React from "react";
import { useCursor } from "@/components/cursor/CursorContext";

export function Header() {
  const { setCursorState } = useCursor();

  return (
    <header className="relative z-30 w-full flex items-center justify-between border-b border-[var(--border-primary)] pb-4 pt-2 font-mono text-xs tracking-widest uppercase text-[var(--fg-muted)]">
      {/* Persistent Brand Identity */}
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 bg-[var(--fg-primary)] rounded-full" />
        <span className="font-semibold text-[var(--fg-primary)] tracking-[0.2em]">
          VYSAKH.XYZ
        </span>
      </div>

      {/* Editorial Navigation Trigger */}
      <nav aria-label="Main Navigation">
        <button
          type="button"
          onMouseEnter={() => setCursorState("OPEN")}
          onMouseLeave={() => setCursorState("DEFAULT")}
          className="group relative cursor-pointer font-mono text-xs tracking-[0.25em] text-[var(--fg-primary)] hover:text-[var(--fg-muted)] transition-colors duration-200 uppercase flex items-center gap-2 focus:outline-none focus:ring-1 focus:ring-[var(--border-primary)] px-2 py-1"
        >
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
            [ INDEX ]
          </span>
        </button>
      </nav>
    </header>
  );
}
