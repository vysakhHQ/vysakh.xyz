import React from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectExplorer } from "@/components/interactive/ProjectExplorer";
import { EditorialReveal } from "@/components/interactive/EditorialReveal";
import { ArrowIcon, RotorEmblem } from "@/components/chrome/Stickers";

export function ProjectsSection() {
  const aerofleet = projects[0];
  const webhook = projects[1];
  const secureshare = projects[2];
  const phishshield = projects[3];
  const accordify = projects[4];
  const irrigocopter = projects[5];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-[56px]">
      {/* Intro & ruled editorial jump index on warm paper */}
      <div className="w-full bg-band-paper border-b border-ink/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2
              id="projects-heading"
              className="font-sans font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] text-ink"
            >
              Selected work
            </h2>
            <p className="font-mono text-xs text-ink-muted max-w-xs leading-relaxed">
              Six projects across distributed systems, security, applied ML,
              full-stack engineering, and hardware.
            </p>
          </div>

          <ProjectExplorer items={projects} />
        </div>
      </div>

      {/* 01 · AeroFleet — Full-bleed Cobalt Editorial Band */}
      <article
        id={`project-${aerofleet.slug}`}
        className="w-full bg-cobalt text-cream-bright scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-xs uppercase tracking-wider text-sunflower font-semibold">
                {aerofleet.category}
              </div>

              <h3 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.035em] text-cream-bright">
                {aerofleet.title}
              </h3>

              <p className="text-base sm:text-lg leading-[1.65] text-cream/90 max-w-[52ch]">
                {aerofleet.summary}
              </p>

              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-cream/75 leading-relaxed">
                {aerofleet.stack.map((item) => (
                  <span key={item} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href={`/projects/${aerofleet.slug}`}
                  className="focus-light ed-link text-xs sm:text-sm text-sunflower"
                >
                  <span>Read case study</span>
                  <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
                </Link>
                <a
                  href={aerofleet.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-light ed-link text-xs sm:text-sm text-cream-bright"
                >
                  <span>GitHub</span>
                  <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 space-y-8 lg:pt-8">
              {/* Unboxed big typographic metrics directly on cobalt */}
              <div className="grid grid-cols-2 gap-6 pb-7 border-b border-cream/25">
                <div>
                  <div className="font-sans font-extrabold text-4xl sm:text-5xl tracking-tight text-cream-bright">
                    93.2
                    <span className="text-lg font-mono font-medium text-cream/80 ml-1">
                      req/s
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-cream/80 mt-1">
                    100-drone local load test
                  </div>
                </div>
                <div>
                  <div className="font-sans font-extrabold text-4xl sm:text-5xl tracking-tight text-sunflower">
                    598
                    <span className="text-lg font-mono font-medium text-sunflower/90 ml-1">
                      ms
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-cream/80 mt-1">
                    HTTP p95 (local dev stack)
                  </div>
                </div>
              </div>

              {/* Clean typographic pipeline */}
              <div className="font-mono text-xs text-cream/90 leading-relaxed flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="underline decoration-sunflower/80 underline-offset-4">
                  PX4 SITL / Sim
                </span>
                <span aria-hidden="true" className="text-sunflower">→</span>
                <span className="underline decoration-sunflower/80 underline-offset-4">
                  FastAPI
                </span>
                <span aria-hidden="true" className="text-sunflower">→</span>
                <span className="underline decoration-sunflower/80 underline-offset-4">
                  PostgreSQL &amp; WS
                </span>
              </div>

              <p className="font-mono text-[11px] text-cream/70 leading-relaxed">
                Local dev Compose benchmark (single worker, max 15 DB
                connections). AWS EC2 Terraform modules are validated locally,
                not yet deployed.
              </p>
            </div>
          </div>
        </EditorialReveal>
      </article>

      {/* 02 · Webhook Delivery Service — Open Buttercream Editorial Spread */}
      <article
        id={`project-${webhook.slug}`}
        className="w-full paper-quiet border-b border-ink/20 scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="w-14 h-1.5 bg-cherry" aria-hidden="true" />
              <div className="font-mono text-xs uppercase tracking-wider text-cherry-ui font-semibold">
                {webhook.category}
              </div>

              <h3 className="font-sans font-extrabold text-4xl sm:text-5xl leading-[1.0] tracking-[-0.035em] text-ink">
                {webhook.title}
              </h3>

              <p className="text-base sm:text-lg leading-[1.65] text-ink-muted max-w-[54ch]">
                {webhook.summary} Built with transactional fanout,
                AES-256-GCM secrets, SSRF/DNS-rebinding defenses, expiring
                PostgreSQL leases, exponential backoff, and dead-letter replay.
              </p>

              <p className="font-mono text-xs text-ink-muted">
                Go · PostgreSQL 18 · Docker Compose · React · TypeScript · k6
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href={`/projects/${webhook.slug}`}
                  className="ed-link text-xs sm:text-sm text-cherry-ui hover:text-cobalt"
                >
                  <span>Read case study</span>
                  <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
                </Link>
                {webhook.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                  >
                    <span>
                      {link.label.includes("DEV.to") ? "DEV.to write-up" : "GitHub"}
                    </span>
                    <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-ink/20 lg:pl-10 space-y-6 lg:pt-8">
              <div className="space-y-2 pb-6 border-b border-ink/20">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Local k6 loopback benchmark
                </div>
                <div className="font-sans font-extrabold text-4xl sm:text-5xl tracking-tight text-ink">
                  2,030
                  <span className="text-lg font-mono font-medium text-ink-muted ml-1">
                    req/s
                  </span>
                </div>
                <div className="font-mono text-xs text-ink-muted">
                  7.51 ms p95 · 0.00% errors (30,464 requests, 20% duplicates)
                </div>
              </div>

              <div className="space-y-2.5 font-mono text-xs text-ink">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink/12">
                  <span>01 · Ingest</span>
                  <span className="text-ink-muted">Idempotent 202</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink/12">
                  <span>02 · Queue</span>
                  <span className="text-ink-muted">FOR UPDATE SKIP LOCKED</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>03 · Deliver</span>
                  <span className="text-ink-muted">HMAC · Backoff · DLQ</span>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </article>

      {/* 03 · SecureShare — Full-bleed Soft Green Band (flipped rhythm) */}
      <article
        id={`project-${secureshare.slug}`}
        className="w-full bg-band-green border-b border-ink/20 scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 order-2 lg:order-1 lg:pt-8 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Core security layers
              </div>
              <ul className="divide-y divide-ink/20 border-t border-b border-ink/20 text-sm text-ink">
                <li className="py-3">Google OIDC (PKCE S256) &amp; explicit JWKS checks</li>
                <li className="py-3">SHA-256 server sessions &amp; CSRF synchronizer guard</li>
                <li className="py-3">Presigned S3/MinIO uploads &amp; magic-byte validation</li>
                <li className="py-3">Audit logging &amp; fail-closed Redis rate limiting</li>
              </ul>
              <p className="font-mono text-[11px] text-ink-muted leading-relaxed">
                Verified locally against PostgreSQL, Redis, and MinIO — not
                tested against live Google OAuth or production AWS S3.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 space-y-6">
              <div className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                {secureshare.category}
              </div>

              <h3 className="font-sans font-extrabold text-4xl sm:text-5xl leading-[1.0] tracking-[-0.035em] text-ink">
                {secureshare.title}
              </h3>

              <p className="text-base sm:text-lg leading-[1.65] text-ink/85 max-w-[50ch]">
                {secureshare.summary}
              </p>

              <p className="font-mono text-xs text-ink-muted">
                NestJS · React · TypeScript · PostgreSQL 18 · Prisma 7 · Redis 8 · S3 / MinIO
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href={`/projects/${secureshare.slug}`}
                  className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                >
                  <span>Read case study</span>
                  <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
                </Link>
                <a
                  href={secureshare.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                >
                  <span>GitHub</span>
                  <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </article>

      {/* 04 · PhishShield-SRM — Clean Cream Bright Hybrid Scoring Spread */}
      <article
        id={`project-${phishshield.slug}`}
        className="w-full bg-cream-bright border-b border-ink/20 scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-xs uppercase tracking-wider text-cobalt font-semibold">
                {phishshield.category}
              </div>

              <h3 className="font-sans font-extrabold text-4xl sm:text-5xl leading-[1.0] tracking-[-0.035em] text-ink">
                {phishshield.title}
              </h3>

              <p className="text-base sm:text-lg leading-[1.65] text-ink-muted max-w-[52ch]">
                {phishshield.summary}
              </p>

              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-muted leading-relaxed">
                {phishshield.stack.map((item) => (
                  <span key={item} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  href={`/projects/${phishshield.slug}`}
                  className="ed-link text-xs sm:text-sm text-cobalt hover:text-cherry-ui"
                >
                  <span>Read case study</span>
                  <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
                </Link>
                <a
                  href={phishshield.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                >
                  <span>GitHub</span>
                  <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:pt-8 space-y-6">
              <div className="space-y-2 pb-5 border-b border-ink/20">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Score fusion (activeTab MV3 + FastAPI)
                </div>
                <div className="font-mono text-sm sm:text-base font-bold text-ink">
                  0.4 × heuristic + 0.6 × DistilBERT
                </div>
                <div className="h-2.5 w-full flex border border-ink overflow-hidden" aria-hidden="true">
                  <div className="w-[40%] bg-sunflower border-r border-ink" />
                  <div className="w-[60%] bg-cobalt" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 font-mono">
                <div>
                  <div className="font-sans font-extrabold text-3xl tracking-tight text-ink">
                    233/5k
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1 leading-snug">
                    PhishTank flagged ≥30 (heuristic-only, 4.7%)
                  </div>
                </div>
                <div>
                  <div className="font-sans font-extrabold text-3xl tracking-tight text-ink">
                    1/5k
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1 leading-snug">
                    Tranco top domains flagged ≥30
                  </div>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </article>

      {/* 05 · Accordify — Full-bleed Soft Pink Proof Spread (clean landing-dark.png only) */}
      <article
        id={`project-${accordify.slug}`}
        className="w-full bg-band-pink border-b border-ink/20 scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 bg-ink rounded-[4px] p-1 shrink-0">
                  <Image
                    src="/projects/accordify/logo.png"
                    alt="Accordify emblem"
                    fill
                    sizes="36px"
                    className="object-contain p-1"
                  />
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  CopterCode · Live Product
                </span>
              </div>

              <h3 className="font-sans font-extrabold text-4xl sm:text-5xl leading-[1.0] tracking-[-0.035em] text-ink">
                {accordify.title}
              </h3>

              <p className="text-base sm:text-lg leading-[1.65] text-ink/85">
                {accordify.summary}
              </p>

              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-muted leading-relaxed">
                <span className="whitespace-nowrap">Software Developer Intern</span>
                <span className="whitespace-nowrap">Jul–Aug 2026</span>
                <span className="whitespace-nowrap">Next.js</span>
                <span className="whitespace-nowrap">React</span>
                <span className="whitespace-nowrap">TypeScript</span>
                <span className="whitespace-nowrap">NestJS</span>
                <span className="whitespace-nowrap">Supabase</span>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href={accordify.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-link text-xs sm:text-sm text-cobalt hover:text-cherry-ui"
                >
                  <span>Visit live product</span>
                  <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
                </a>
                <Link
                  href={`/projects/${accordify.slug}`}
                  className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                >
                  <span>Read details</span>
                  <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <figure className="space-y-2.5">
                <div className="relative w-full aspect-[1895/921] border-2 border-ink bg-ink shadow-[6px_6px_0_#24221F] overflow-hidden">
                  <Image
                    src="/projects/accordify/landing-dark.png"
                    alt="Accordify live product landing interface"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="font-mono text-[11px] text-ink-muted">
                  accordify.coptercode.co.in
                </figcaption>
              </figure>
            </div>
          </div>
        </EditorialReveal>
      </article>

      {/* 05 · Smart Irrigocopter — Quiet Sunflower Recognition Strip */}
      <article
        id={`project-${irrigocopter.slug}`}
        className="w-full bg-band-sunflower border-b border-ink/20 scroll-mt-[56px]"
      >
        <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <RotorEmblem className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
              <div className="space-y-1.5">
                <div className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Best Model · 21 April 2025 · SRM UROP
                </div>
                <h3 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-ink">
                  {irrigocopter.title}
                </h3>
                <p className="text-sm sm:text-base text-ink/85 max-w-xl leading-relaxed">
                  IoT and UAV system for precision irrigation, recognized by
                  SRM&apos;s Department of Physics and Nanotechnology and
                  continued under SRM UROP (Sep 2025–Present).
                </p>
              </div>
            </div>

            <Link
              href={`/projects/${irrigocopter.slug}`}
              className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt self-start md:self-center shrink-0"
            >
              <span>Read note</span>
              <ArrowIcon direction="right" className="ed-link-arrow w-3.5 h-3.5" />
            </Link>
          </div>
        </EditorialReveal>
      </article>
    </section>
  );
}
