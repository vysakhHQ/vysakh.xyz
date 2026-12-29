"use client";

import { useEffect, useRef } from "react";
import { PointerState } from "@/types/character";

export type { PointerState };

// Re-export type alias for backwards compatibility
export type PointerVelocity = PointerState;

type PointerSubscriber = (state: PointerState) => void;

const subscribers = new Set<PointerSubscriber>();

let globalPointerState: PointerState = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  speed: 0,
  dirX: 0,
  dirY: 0,
  angle: 0,
  isMoving: false,
};

let lastTime = 0;
let lastX = 0;
let lastY = 0;
let isListenerActive = false;
let stopMovingTimer: ReturnType<typeof setTimeout> | null = null;

function handleGlobalPointerMove(e: PointerEvent) {
  const now = performance.now();
  const dt = Math.max((now - lastTime) / 1000, 0.001); // seconds

  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;

  const vx = dx / dt;
  const vy = dy / dt;
  const speed = Math.sqrt(vx * vx + vy * vy);
  const dirX = speed > 0 ? dx / Math.hypot(dx, dy) : 0;
  const dirY = speed > 0 ? dy / Math.hypot(dx, dy) : 0;
  const angle = Math.atan2(dy, dx);

  globalPointerState = {
    x: e.clientX,
    y: e.clientY,
    vx,
    vy,
    speed,
    dirX,
    dirY,
    angle,
    isMoving: speed > 15,
  };

  lastTime = now;
  lastX = e.clientX;
  lastY = e.clientY;

  // Broadcast to all active subscribers
  subscribers.forEach((sub) => {
    sub(globalPointerState);
  });

  // Reset isMoving after cursor stops
  if (stopMovingTimer) clearTimeout(stopMovingTimer);
  stopMovingTimer = setTimeout(() => {
    globalPointerState = {
      ...globalPointerState,
      vx: 0,
      vy: 0,
      speed: 0,
      isMoving: false,
    };
    subscribers.forEach((sub) => sub(globalPointerState));
  }, 100);
}

function ensurePointerListener() {
  if (typeof window === "undefined" || isListenerActive) return;
  window.addEventListener("pointermove", handleGlobalPointerMove, { passive: true });
  isListenerActive = true;
}

function detachPointerListenerIfEmpty() {
  if (typeof window === "undefined" || !isListenerActive) return;
  if (subscribers.size === 0) {
    window.removeEventListener("pointermove", handleGlobalPointerMove);
    isListenerActive = false;
    if (stopMovingTimer) {
      clearTimeout(stopMovingTimer);
      stopMovingTimer = null;
    }
  }
}

export function getPointerState(): PointerState {
  return globalPointerState;
}

/**
 * Unified pointer velocity and direction tracking hook.
 * Dispatches from a single shared global pointer listener to prevent redundant event listeners.
 */
export function usePointerVelocity(callback?: (velocity: PointerState) => void) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    ensurePointerListener();

    if (!callback) return;

    const subscriber: PointerSubscriber = (state) => {
      callbackRef.current?.(state);
    };

    subscribers.add(subscriber);

    return () => {
      subscribers.delete(subscriber);
      detachPointerListenerIfEmpty();
    };
  }, [callback]);

  return globalPointerState;
}
