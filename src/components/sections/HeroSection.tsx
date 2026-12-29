import React from "react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { KineticWordmark } from "@/components/interactive/KineticWordmark";
import {
  ArrowIcon,
  StampMark,
  StarburstBadge,
} from "@/components/chrome/Stickers";

export function HeroSection() {
  const github = socialLinks.find((s) => s.id === "github");
  const linkedin = socialLinks.find((s) => s.id === "linkedin");
  const email = socialLinks.find((s) => s.id === "email");

  return (
    <section
      aria-label="Introduction"
      className="paper-quiet w-full border-b border-ink/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8 lg:pt-9 pb-12 sm:pb-16">
        {/* Quiet editorial masthead line */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-3 mb-5 sm:mb-7 border-b border-ink/15 font-mono text-[11px] sm:text-xs text-ink-muted">
          <span>
            <strong className="text-ink font-semibold">{profile.fullName}</strong>
            {" · "}
            {profile.location}
          </span>
          <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span>{profile.institution}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{profile.graduationWindow}</span>
          </span>
        </div>

        {/* Monumental VYSAKH kinetic wordmark with one playful die-cut sticker */}
        <div className="relative mb-6 sm:mb-8 lg:mb-9">
          <KineticWordmark text={profile.wordmark} />
          <div className="hidden md:block absolute -top-4 right-2 lg:right-8 rotate-[8deg]">
            <StarburstBadge
              topText="OPEN FOR"
              bottomText="INTERNSHIPS"
              fill="#FFD331"
            />
          </div>
        </div>

        {/* Open asymmetric editorial spread — zero surrounding boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.1] tracking-[-0.03em] text-ink max-w-[22ch]">
              {profile.headline}
            </h2>

            <p className="text-base sm:text-[1.06rem] leading-[1.6] text-ink-muted max-w-[56ch]">
              {profile.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <a
                href="#projects"
                className="print-cta bg-cherry-ui text-cream-bright px-5 py-2.5 text-xs sm:text-sm hover:bg-cobalt"
              >
                <span>Selected work</span>
                <ArrowIcon direction="down" className="w-3.5 h-3.5" />
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-ink">
                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link hover:text-cobalt"
                  >
                    <span>GitHub</span>
                    <ArrowIcon direction="up-right" className="ed-link-arrow w-3 h-3" />
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link hover:text-cobalt"
                  >
                    <span>LinkedIn</span>
                    <ArrowIcon direction="up-right" className="ed-link-arrow w-3 h-3" />
                  </a>
                )}
                {email && (
                  <a
                    href={email.href}
                    className="ed-link hover:text-cherry-ui"
                  >
                    <span>Email</span>
                    <ArrowIcon direction="right" className="ed-link-arrow w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 pt-2 lg:pt-1 lg:border-l lg:border-ink/20 lg:pl-7 flex items-start justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Currently
              </div>
              <ul className="space-y-2 text-sm text-ink leading-snug">
                {profile.currentlyExploring.map((item, i) => {
                  const dots = ["bg-cobalt", "bg-cherry", "bg-green", "bg-sunflower"];
                  return (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 border border-ink/70 ${dots[i % dots.length]}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="md:hidden pt-1 font-mono text-[11px] font-semibold text-cobalt uppercase">
                {profile.statusLabel}
              </p>
            </div>
            <StampMark className="shrink-0 rotate-[4deg] hidden sm:inline-flex" />
          </aside>
        </div>
      </div>
    </section>
  );
}
