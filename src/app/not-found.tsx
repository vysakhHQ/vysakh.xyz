import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { ArrowIcon } from "@/components/chrome/Stickers";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col paper-quiet">
      <SiteHeader />
      <main
        id="main-content"
        className="flex-1 max-w-3xl mx-auto px-5 sm:px-8 py-24 flex flex-col items-start justify-center gap-6"
      >
        <div className="font-display text-7xl sm:text-8xl leading-none text-cherry drop-shadow-[4px_4px_0_#2045CD]">
          404
        </div>
        <h1 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-ink">
          Page not found.
        </h1>
        <p className="text-base text-ink-muted max-w-md leading-relaxed">
          That page hasn&apos;t been built yet — head back home to explore
          selected work and notes.
        </p>
        <Link
          href="/"
          className="print-cta bg-cobalt text-cream-bright px-5 py-2.5 text-sm hover:bg-cherry-ui"
        >
          <ArrowIcon direction="left" className="w-3.5 h-3.5" />
          <span>Back to vysakh.xyz</span>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
