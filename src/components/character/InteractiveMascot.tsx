"use client";

import React, { useRef, useEffect, useState } from "react";
import { usePointerVelocity } from "@/hooks/usePointerVelocity";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function InteractiveMascot() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isReadyRef = useRef<boolean>(false);
  const isSeekingRef = useRef<boolean>(false);
  const durationRef = useRef<number>(0);
  const targetTimeRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  // Centralized pointer subscription mapping cursor X to video timeline
  usePointerVelocity((pos) => {
    if (
      prefersReducedMotion ||
      typeof window === "undefined" ||
      !isReadyRef.current ||
      durationRef.current <= 0
    ) {
      return;
    }

    // Map pointer X (0 -> window.innerWidth) to timeline (0 -> duration)
    const viewportWidth = window.innerWidth || 1;
    const progress = Math.min(Math.max(pos.x / viewportWidth, 0), 1);
    const maxTarget = Math.max(0, durationRef.current - 0.02);

    targetTimeRef.current = progress * maxTarget;
  });

  // Video initialization, metadata loading & warmup
  useEffect(() => {
    if (typeof window === "undefined" || !videoRef.current) return;

    const video = videoRef.current;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
        targetTimeRef.current = 0;
        currentTimeRef.current = 0;
      }
    };

    const handleCanPlay = () => {
      if (isReadyRef.current) return;
      isReadyRef.current = true;
      setIsLoaded(true);

      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }

      // Silently play once and immediately pause to encourage hardware frame decoding
      if (!prefersReducedMotion) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              video.pause();
              video.currentTime = 0;
            })
            .catch(() => {
              video.currentTime = 0;
            });
        } else {
          video.pause();
          video.currentTime = 0;
        }
      } else {
        video.currentTime = 0;
      }
    };

    const handleSeeking = () => {
      isSeekingRef.current = true;
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("seeking", handleSeeking);
    video.addEventListener("seeked", handleSeeked);

    // Initial check if video is already ready from browser cache
    if (video.readyState >= 2) {
      handleCanPlay();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("seeking", handleSeeking);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, [prefersReducedMotion]);

  // Smooth RAF interpolation and seek throttling loop
  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    const smoothing = 0.1; // Fluid damping coefficient

    const tick = () => {
      if (
        isReadyRef.current &&
        durationRef.current > 0 &&
        videoRef.current
      ) {
        const video = videoRef.current;
        const target = targetTimeRef.current;
        const current = currentTimeRef.current;

        // Smoothly interpolate current time towards target
        const nextCurrent = current + (target - current) * smoothing;
        currentTimeRef.current = nextCurrent;

        // Seek only when finite, not actively seeking, and difference > 0.008s threshold
        if (
          Number.isFinite(video.duration) &&
          !isSeekingRef.current &&
          Math.abs(video.currentTime - nextCurrent) > 0.008
        ) {
          try {
            video.currentTime = nextCurrent;
          } catch {
            // Seek boundary safe catch
          }
        }
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none">
      <div
        className={`relative w-full max-w-4xl max-h-[60vh] flex items-center justify-center transition-opacity duration-700 pointer-events-none ${
          isLoaded ? "opacity-90" : "opacity-0"
        }`}
      >
        <video
          ref={videoRef}
          src="/mascot/mascot.mp4"
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          aria-hidden="true"
          className="w-full h-full object-contain pointer-events-none select-none"
        />
      </div>
    </div>
  );
}
