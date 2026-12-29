import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/data/projects";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { ArchitecturePlate } from "@/components/chrome/ArchitecturePlates";
import { ArrowIcon } from "@/components/chrome/Stickers";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · vysakh.xyz`,
      description: project.tagline,
      url: `https://vysakh.xyz/projects/${project.slug}`,
      type: "article",
    },
  };
}

const HEADER_BAND: Record<string, string> = {
  cobalt: "bg-cobalt text-cream-bright",
  cherry: "bg-cream text-ink border-b-2 border-cherry",
  green: "bg-band-green text-ink border-b border-ink/20",
  pink: "bg-band-pink text-ink border-b border-ink/20",
  sunflower: "bg-band-sunflower text-ink border-b border-ink/20",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const isCobalt = project.accent === "cobalt";

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {/* Full-bleed color-coded editorial header band */}
        <header className={`w-full ${HEADER_BAND[project.accent]}`}>
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-6">
            <Link
              href="/#projects"
              className={`ed-link text-xs ${
                isCobalt ? "focus-light text-sunflower" : "text-ink-muted hover:text-ink"
              }`}
            >
              <ArrowIcon direction="left" className="w-3 h-3" />
              <span>All projects</span>
            </Link>

            <div className="space-y-4">
              <div
                className={`font-mono text-xs uppercase tracking-wider ${
                  isCobalt ? "text-cream/85" : "text-ink-muted"
                }`}
              >
                {project.category}
                {project.timeframe ? ` · ${project.timeframe}` : ""}
              </div>
              <h1 className="font-sans font-extrabold text-4xl sm:text-6xl leading-[0.96] tracking-[-0.035em]">
                {project.title}
              </h1>
              <p
                className={`text-lg sm:text-xl leading-snug max-w-3xl ${
                  isCobalt ? "text-cream/90" : "text-ink/85"
                }`}
              >
                {project.tagline}
              </p>
            </div>

            {(project.role || project.team || project.recognition) && (
              <div
                className={`flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs ${
                  isCobalt ? "text-cream/85" : "text-ink-muted"
                }`}
              >
                {project.role && <span>Role: {project.role}</span>}
                {project.team && <span>Team: {project.team}</span>}
                {project.recognition && <span>{project.recognition}</span>}
              </div>
            )}

            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-6 pt-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={`ed-link text-xs sm:text-sm ${
                      isCobalt ? "focus-light text-cream-bright" : "text-ink hover:text-cobalt"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowIcon
                      direction={link.external ? "up-right" : "right"}
                      className="ed-link-arrow w-3.5 h-3.5"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Open editorial case study body */}
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
          {project.diagramType && <ArchitecturePlate type={project.diagramType} />}

          {project.media && project.media.length > 0 && (
            <div className="space-y-6">
              {project.media.map((img, i) => (
                <figure key={img.src} className="space-y-2.5">
                  <div className="relative w-full aspect-[1895/921] border-2 border-ink bg-ink shadow-[6px_6px_0_#24221F] overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      loading={i === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="font-mono text-xs text-ink-muted">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Overview */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pt-1">
              Overview
            </h2>
            <div className="md:col-span-9 space-y-4">
              {project.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-[1.08rem] leading-[1.7] text-ink max-w-[64ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Evidence & Benchmarks */}
          {project.evidence && project.evidence.length > 0 && (
            <section className="border-t border-ink/20 pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
              <h2 className="md:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pt-1">
                Measured evidence
              </h2>
              <div className="md:col-span-9 divide-y divide-ink/20">
                {project.evidence.map((ev) => (
                  <div
                    key={ev.label}
                    className="py-5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                  >
                    <div className="sm:col-span-4 font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-ink">
                      {ev.value}
                      <div className="font-mono text-[11px] font-medium text-ink-muted mt-0.5">
                        {ev.label}
                      </div>
                    </div>
                    <p className="sm:col-span-8 text-sm leading-relaxed text-ink-muted">
                      {ev.context}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Implementation details */}
          <section className="border-t border-ink/20 pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pt-1">
              Implementation
            </h2>
            <ul className="md:col-span-9 space-y-3 text-sm sm:text-base text-ink leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-cobalt shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Stack & Scope */}
          <section className="border-t border-ink/20 pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pt-1">
              Stack &amp; scope
            </h2>
            <div className="md:col-span-9 space-y-5">
              <p className="font-mono text-xs sm:text-sm text-ink leading-relaxed">
                {project.stack.join(" · ")}
              </p>
              {project.honestyNote && (
                <p className="border-l-4 border-sunflower pl-4 text-xs sm:text-sm font-mono text-ink-muted leading-relaxed">
                  {project.honestyNote}
                </p>
              )}
            </div>
          </section>

          {/* Adjacent projects */}
          <nav
            aria-label="Adjacent projects"
            className="border-t-2 border-ink pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group inline-flex flex-col items-start gap-1 hover:text-cobalt transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted inline-flex items-center gap-1.5">
                <ArrowIcon direction="left" className="w-3 h-3" />
                Previous
              </span>
              <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight">
                {prevProject.title}
              </span>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex flex-col items-start sm:items-end gap-1 hover:text-cobalt transition-colors sm:text-right"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted inline-flex items-center gap-1.5">
                Next
                <ArrowIcon direction="right" className="w-3 h-3" />
              </span>
              <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
