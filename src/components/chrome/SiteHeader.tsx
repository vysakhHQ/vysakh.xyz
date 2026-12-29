import React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { BrandMark } from "./Stickers";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-cream border-b border-ink/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink hover:opacity-80 transition-opacity"
        >
          <BrandMark />
          <span className="font-mono font-bold text-sm tracking-tight">
            {profile.domain}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-x-5 sm:gap-x-7 gap-y-1.5"
        >
          {profile.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider text-ink-muted hover:text-ink transition-colors py-1"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="block h-[2px] w-0 bg-cobalt transition-all duration-200 group-hover:w-full"
              />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
