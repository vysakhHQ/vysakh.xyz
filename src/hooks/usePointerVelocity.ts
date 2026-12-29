"use client";

import { useEffect, useRef } from "react";

export interface PointerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  dirX: number;
  dirY: number;
  angle: number;
  isMoving: boolean;
}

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

let hasSample = false;
let lastTime = 0;
let lastX = 0;
let lastY = 0;
let isListenerActive = false;
let stopMovingTimer: ReturnType<typeof setTimeout> | null = null;

function broadcast(state: PointerState) {
  subscribers.forEach((sub) => {
    sub(state);
  });
}

function handleGlobalPointerMove(e: PointerEvent) {
  const now = performance.now();

  // Guard first pointer event so velocity does not spike from (0, 0) / t=0
  if (!hasSample) {
    hasSample = true;
    lastTime = now;
    lastX = e.clientX;
    lastY = e.clientY;
    globalPointerState = {
      x: e.clientX,
      y: e.clientY,
      vx: 0,
      vy: 0,
      speed: 0,
      dirX: 0,
      dirY: 0,
      angle: 0,
      isMoving: false,
    };
    broadcast(globalPointerState);
    return;
  }

  const dt = Math.max((now - lastTime) / 1000, 0.004);
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;

  const vx = dx / dt;
  const vy = dy / dt;
  const dist = Math.hypot(dx, dy);
  const speed = Math.sqrt(vx * vx + vy * vy);

  globalPointerState = {
    x: e.clientX,
    y: e.clientY,
    vx,
    vy,
    speed,
    dirX: dist > 0 ? dx / dist : 0,
    dirY: dist > 0 ? dy / dist : 0,
    angle: Math.atan2(dy, dx),
    isMoving: speed > 15,
  };

  lastTime = now;
  lastX = e.clientX;
  lastY = e.clientY;

  broadcast(globalPointerState);

  if (stopMovingTimer) clearTimeout(stopMovingTimer);
  stopMovingTimer = setTimeout(() => {
    globalPointerState = {
      ...globalPointerState,
      vx: 0,
      vy: 0,
      speed: 0,
      isMoving: false,
    };
    broadcast(globalPointerState);
  }, 100);
}

function ensurePointerListener() {
  if (typeof window === "undefined" || isListenerActive) return;
  window.addEventListener("pointermove", handleGlobalPointerMove, {
    passive: true,
  });
  isListenerActive = true;
}

function detachPointerListenerIfEmpty() {
  if (typeof window === "undefined" || !isListenerActive) return;
  if (subscribers.size === 0) {
    window.removeEventListener("pointermove", handleGlobalPointerMove);
    isListenerActive = false;
    hasSample = false;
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
 * Shared global pointer velocity listener.
 * Uses a stable subscriber wrapper so inline callbacks never detach/re-attach the listener.
 */
export function usePointerVelocity(callback?: (velocity: PointerState) => void) {
  const callbackRef = useRef(callback);
  const hasCallback = Boolean(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    if (!hasCallback) return;

    ensurePointerListener();

    const subscriber: PointerSubscriber = (state) => {
      callbackRef.current?.(state);
    };

    subscribers.add(subscriber);

    return () => {
      subscribers.delete(subscriber);
      detachPointerListenerIfEmpty();
    };
  }, [hasCallback]);
}
