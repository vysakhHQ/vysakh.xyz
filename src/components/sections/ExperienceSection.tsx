import React from "react";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { openSourceContributions } from "@/data/openSource";
import { profile } from "@/data/profile";
import { EditorialReveal } from "@/components/interactive/EditorialReveal";
import { ArrowIcon } from "@/components/chrome/Stickers";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full paper-quiet border-b border-ink/20 scroll-mt-[56px]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <h2
          id="experience-heading"
          className="font-sans font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] text-ink mb-12"
        >
          Experience &amp; recognition
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: ruled Experience + Education ledger */}
          <div className="lg:col-span-7 divide-y divide-ink/20 border-t border-b border-ink/20">
            {experiences.map((exp) => (
              <article key={exp.id} className="py-7 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-ink min-w-0">
                    {exp.organization}
                    <span className="font-normal text-ink-muted">
                      {" — "}
                      {exp.role}
                    </span>
                  </h3>
                  {exp.timeframe && (
                    <span className="font-mono text-xs text-ink-muted shrink-0 whitespace-nowrap">
                      {exp.timeframe}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[60ch]">
                  {exp.summary}
                </p>
                <ul className="space-y-1.5 text-sm text-ink pt-1">
                  {exp.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-cobalt shrink-0"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-cobalt font-semibold mb-1">
                  Education
                </div>
                <h3 className="font-bold text-lg text-ink">{profile.degree}</h3>
                <p className="font-mono text-xs text-ink-muted mt-0.5">
                  {profile.institution}
                </p>
              </div>
              <div className="font-mono text-xs text-ink-muted shrink-0 sm:text-right">
                <div>{profile.graduationWindow}</div>
                {profile.cgpa && <div className="mt-0.5 text-ink">CGPA: {profile.cgpa}</div>}
              </div>
            </article>
          </div>

          {/* Right column: Achievements + Open-Source PR (open, unboxed) */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pb-3 border-b border-ink/20">
                Awards &amp; milestones
              </h3>
              <ul className="divide-y divide-ink/15">
                {achievements.map((item) => (
                  <li key={item.id} className="py-3.5 space-y-0.5">
                    <div className="font-bold text-base text-ink leading-snug">
                      {item.title}
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted">
                      {item.issuer}
                      {item.date ? ` · ${item.date}` : ""}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {openSourceContributions.map((pr) => (
              <article
                key={pr.id}
                className="border-l-4 border-green pl-5 py-1 space-y-2.5"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Open source · {pr.status} PR
                </div>
                <h4 className="font-bold text-lg text-ink leading-snug">
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cobalt transition-colors"
                  >
                    {pr.repository} {pr.number}: {pr.title}
                  </a>
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {pr.summary}
                </p>
                <div className="pt-1">
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link text-xs text-ink hover:text-cobalt"
                  >
                    <span>View pull request</span>
                    <ArrowIcon direction="up-right" className="ed-link-arrow w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </EditorialReveal>
    </section>
  );
}
