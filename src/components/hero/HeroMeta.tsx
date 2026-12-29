"use client";

import React from "react";

export function HeroMetaUpper() {
  return (
    <div className="hero-meta-upper w-full flex flex-col md:flex-row items-start md:items-center justify-between font-mono text-xs tracking-widest text-[var(--fg-muted)] uppercase mb-6 gap-2">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-[var(--fg-primary)]">
          COMPUTER SCIENCE
        </span>
        <span className="text-[var(--fg-subtle)]">{"//"}</span>
        <span>CREATIVE DEVELOPMENT</span>
      </div>
      <div className="flex items-center gap-3 text-[var(--fg-subtle)]">
        <span>AI</span>
        <span>/</span>
        <span>AUTONOMOUS SYSTEMS</span>
        <span>/</span>
        <span>EXPERIMENTS</span>
      </div>
    </div>
  );
}

export function HeroMetaLower() {
  return (
    <div className="hero-meta-lower w-full flex flex-col sm:flex-row items-start sm:items-center justify-between font-mono text-xs tracking-widest text-[var(--fg-subtle)] uppercase mt-8 pt-4 border-t border-[var(--border-primary)] gap-2">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--fg-muted)]" />
        <span>CHENNAI, INDIA</span>
      </div>
      <div>SRM / 2028</div>
    </div>
  );
}
