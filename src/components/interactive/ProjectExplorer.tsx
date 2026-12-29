"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ProjectItem } from "@/data/types";
import { ArrowIcon, RotorEmblem } from "@/components/chrome/Stickers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProjectExplorerProps {
  items: ProjectItem[];
}

export function ProjectExplorer({ items }: ProjectExplorerProps) {
  const [activeSlug, setActiveSlug] = useState<string>(items[0]?.slug ?? "");
  const active = items.find((item) => item.slug === activeSlug) ?? items[0];
  const previewTextRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const accordify = items.find((i) => i.slug === "accordify");
  const accordifyImg = accordify?.media?.[0];
  const isAccordify = active.slug === "accordify";

  // Preload Accordify screenshot cleanly in the browser cache (no zero-height fill Image warning)
  useEffect(() => {
    if (typeof window === "undefined" || !accordifyImg) return;
    const preloader = new window.Image();
    preloader.src = accordifyImg.src;
  }, [accordifyImg]);

  useEffect(() => {
    if (prefersReducedMotion || !previewTextRef.current) return;
    gsap.fromTo(
      previewTextRef.current,
      { y: 6, opacity: 0.65 },
      { y: 0, opacity: 1, duration: 0.24, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeSlug, prefersReducedMotion]);

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left: clean open hairline directory (zero outer box) */}
      <ul className="lg:col-span-6 divide-y divide-ink/20 border-t border-b border-ink/20">
        {items.map((item) => {
          const isActive = item.slug === active.slug;
          return (
            <li key={item.slug}>
              <a
                href={`#project-${item.slug}`}
                onMouseEnter={() => setActiveSlug(item.slug)}
                onFocus={() => setActiveSlug(item.slug)}
                className={`group flex items-baseline justify-between gap-4 py-4 px-1 transition-colors duration-150 ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span className="flex items-baseline gap-4 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 self-center transition-transform duration-200 ${
                      isActive ? "scale-125" : "scale-75 opacity-45"
                    } ${
                      item.accent === "cobalt"
                        ? "bg-cobalt"
                        : item.accent === "cherry"
                          ? "bg-cherry"
                          : item.accent === "green"
                            ? "bg-green"
                            : item.accent === "pink"
                              ? "bg-pink"
                              : "bg-sunflower"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-sans font-bold text-lg sm:text-xl tracking-tight truncate">
                    {item.title}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-ink-muted shrink-0 hidden sm:inline">
                  {item.timeframe}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* Right: calm, fixed-height editorial preview (Accordify image preloaded to eliminate black flash) */}
      <div
        aria-live="polite"
        className="lg:col-span-5 lg:col-start-8 min-h-[250px] flex flex-col justify-between gap-5"
      >
        <div ref={previewTextRef} className="space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {active.category}
          </div>
          <p className="text-base sm:text-lg text-ink leading-snug font-medium max-w-[44ch]">
            {active.tagline}
          </p>

          {/* Visual slot: Accordify image preloaded above for instant zero-flash preview */}
          <div className="relative pt-1">
            {isAccordify && accordifyImg && (
              <div className="w-full max-w-[380px] border border-ink/80 overflow-hidden bg-ink">
                <Image
                  src={accordifyImg.src}
                  alt={accordifyImg.alt}
                  width={accordifyImg.width}
                  height={accordifyImg.height}
                  loading="eager"
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="w-full h-auto block"
                />
              </div>
            )}

            {!isAccordify && active.evidence?.[0] && (
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1 font-mono">
                <span className="text-2xl font-bold text-ink whitespace-nowrap">
                  {active.evidence[0].value}
                </span>
                <span className="text-xs text-ink-muted">
                  {active.evidence[0].label}
                </span>
              </div>
            )}

            {active.slug === "smart-irrigocopter" && (
              <div className="flex items-center gap-3 pt-1">
                <RotorEmblem className="w-11 h-11 shrink-0" />
                <span className="font-mono text-xs text-ink font-medium">
                  Best Model · SRM · 21 April 2025
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <Link
            href={`/projects/${active.slug}`}
            className="ed-link text-xs text-ink hover:text-cobalt"
          >
            <span>Read case study</span>
            <ArrowIcon direction="right" className="ed-link-arrow w-3 h-3" />
          </Link>
          {active.links[0] && (
            <a
              href={active.links[0].href}
              target={active.links[0].external ? "_blank" : undefined}
              rel={active.links[0].external ? "noopener noreferrer" : undefined}
              className="ed-link text-xs text-ink-muted hover:text-ink"
            >
              <span>{active.links[0].label}</span>
              <ArrowIcon direction="up-right" className="ed-link-arrow w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
