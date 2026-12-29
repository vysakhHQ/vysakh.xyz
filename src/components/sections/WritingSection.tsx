import React from "react";
import { writings } from "@/data/writing";
import { EditorialReveal } from "@/components/interactive/EditorialReveal";
import { ArrowIcon } from "@/components/chrome/Stickers";

export function WritingSection() {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="w-full bg-band-paper scroll-mt-[56px]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <h2
              id="writing-heading"
              className="font-sans font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] text-ink"
            >
              Writing
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Long-form notes on systems I&apos;ve built and tested.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/20 border-t border-b border-ink/20">
            {writings.map((post) => (
              <article
                key={post.id}
                className="py-7 space-y-3 group"
              >
                <div className="font-mono text-xs text-ink-muted">
                  {[post.publication, post.date, post.readTime]
                    .filter(Boolean)
                    .join(" · ")}
                </div>

                <h3 className="font-sans font-bold text-2xl sm:text-3xl leading-tight tracking-[-0.025em] text-ink">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group-hover:text-cobalt transition-colors"
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="text-base text-ink-muted leading-relaxed max-w-[62ch]">
                  {post.summary}
                </p>

                <div className="pt-2">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link text-xs sm:text-sm text-ink hover:text-cobalt"
                  >
                    <span>Read on {post.publication}</span>
                    <ArrowIcon direction="up-right" className="ed-link-arrow w-3.5 h-3.5" />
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
