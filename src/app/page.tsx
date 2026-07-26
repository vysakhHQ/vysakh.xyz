"use client";

import React, { useState } from "react";
import { CursorProvider } from "@/components/cursor/CursorContext";
import { Cursor } from "@/components/cursor/Cursor";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { Hero } from "@/components/hero/Hero";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <CursorProvider>
      <main id="main-content" className="w-full min-h-screen bg-[var(--bg-primary)]">
        <Cursor />

        {/* Intro sequence handles opening choreography and hands off to Hero */}
        {!introFinished ? (
          <IntroSequence onComplete={() => setIntroFinished(true)} />
        ) : (
          <Hero />
        )}
      </main>
    </CursorProvider>
  );
}
