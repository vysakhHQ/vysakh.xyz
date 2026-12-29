"use client";

import React, { useState, useSyncExternalStore } from "react";
import { CursorProvider } from "@/components/cursor/CursorContext";
import { Cursor } from "@/components/cursor/Cursor";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { Hero } from "@/components/hero/Hero";

function subscribeIntro() {
  return () => {};
}

function getIntroSnapshot() {
  const urlParams = new URLSearchParams(window.location.search);
  const forceIntro = urlParams.get("intro") === "1";
  const hasSeenIntro = sessionStorage.getItem("vysakh-intro-seen");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (forceIntro || !hasSeenIntro) && !prefersReducedMotion;
}

function getIntroServerSnapshot() {
  return false;
}

export default function Home() {
  const shouldPlayIntro = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );
  const [introDismissed, setIntroDismissed] = useState(false);

  const showIntro = shouldPlayIntro && !introDismissed;

  return (
    <CursorProvider>
      <main id="main-content" className="w-full min-h-screen bg-[var(--bg-primary)]">
        <Cursor />

        {/* Hero stage is the permanent interactive base */}
        <Hero />

        {/* Intro sequence overlays opening choreography without tearing down Hero DOM */}
        {showIntro && (
          <IntroSequence onComplete={() => setIntroDismissed(true)} />
        )}
      </main>
    </CursorProvider>
  );
}
