"use client";

import React from "react";

export function NextChapterPlaceholder() {
  return (
    <section className="relative w-full py-12 sm:py-16 border-b border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--fg-primary)] select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex flex-col items-start gap-4">
        <div className="font-mono text-xs tracking-widest uppercase text-[var(--fg-muted)] flex items-center gap-3">
          <span className="font-semibold text-[var(--fg-primary)]">02</span>
          <span className="text-[var(--fg-subtle)]">{"//"}</span>
          <span>NEXT CHAPTER</span>
        </div>

        <h3 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter uppercase text-[var(--fg-subtle)] hover:text-[var(--fg-primary)] transition-colors duration-300">
          SMART IRRIGOCOPTER
        </h3>

        <div className="font-mono text-xs tracking-widest uppercase text-[var(--fg-subtle)] flex items-center gap-3">
          <span>AUTONOMOUS</span>
          <span>/</span>
          <span>IOT</span>
          <span>/</span>
          <span>PRECISION AGRICULTURE</span>
        </div>
      </div>
    </section>
  );
}
