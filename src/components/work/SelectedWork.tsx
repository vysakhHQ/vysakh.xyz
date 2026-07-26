"use client";

import React from "react";
import { AccordifyChapter } from "./AccordifyChapter";
import { NextChapterPlaceholder } from "./NextChapterPlaceholder";

export function SelectedWork() {
  return (
    <section id="selected-work" className="relative w-full bg-[var(--bg-primary)]">
      {/* Accordify Chapter (Chapter 01 Main Focus) */}
      <AccordifyChapter />

      {/* Chapter Transition Placeholder */}
      <NextChapterPlaceholder />
    </section>
  );
}
