import React from "react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { ArrowIcon, BrandMark } from "./Stickers";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="w-full bg-ink text-cream scroll-mt-[56px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-tight text-cream">
              Say hello<span className="text-sunflower">.</span>
            </h2>
            <p className="text-base sm:text-lg text-cream/85 max-w-md leading-relaxed">
              Open to software engineering and backend internships — especially
              distributed systems, developer tooling, or hardware-software teams.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ul className="divide-y divide-cream/20 border-t border-b border-cream/20">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="focus-light group flex items-center justify-between gap-4 py-4 text-cream hover:text-sunflower transition-colors"
                  >
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                      <span className="font-bold text-lg sm:text-xl tracking-tight">
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-cream/65 group-hover:text-sunflower/90 truncate">
                        {link.handle}
                      </span>
                    </span>
                    <ArrowIcon
                      direction={link.external ? "up-right" : "right"}
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-cream/65">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark />
            <span>
              © 2026 {profile.fullName} · {profile.domain}
            </span>
          </div>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
