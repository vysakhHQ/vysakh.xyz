"use client";

import React, { useRef, useEffect } from "react";
import { useCharacterContext } from "./CharacterContext";
import { InteractiveMascot } from "./InteractiveMascot";

export function CharacterStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { setStageRect } = useCharacterContext();

  // Measure and cache stage container dimensions
  useEffect(() => {
    if (typeof window === "undefined" || !stageRef.current) return;

    const measureStage = () => {
      if (!stageRef.current) return;
      setStageRect(stageRef.current.getBoundingClientRect());
    };

    measureStage();

    window.addEventListener("resize", measureStage, { passive: true });
    window.addEventListener("scroll", measureStage, { passive: true });

    return () => {
      window.removeEventListener("resize", measureStage);
      window.removeEventListener("scroll", measureStage);
    };
  }, [setStageRect]);

  return (
    <div
      ref={stageRef}
      className="character-stage-viewport absolute inset-0 w-full h-full pointer-events-none select-none z-25 overflow-visible transform-gpu will-change-transform"
      aria-hidden="true"
    >
      <InteractiveMascot />
    </div>
  );
}
