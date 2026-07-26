"use client";

import { useEffect, useRef } from "react";

export interface PointerVelocity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
}

export function usePointerVelocity(callback?: (velocity: PointerVelocity) => void) {
  const posRef = useRef<PointerVelocity>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    speed: 0,
  });

  const lastTimeRef = useRef<number>(0);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max((now - lastTimeRef.current) / 1000, 0.001); // seconds

      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;

      const vx = dx / dt;
      const vy = dy / dt;
      const speed = Math.sqrt(vx * vx + vy * vy);

      posRef.current = {
        x: e.clientX,
        y: e.clientY,
        vx,
        vy,
        speed,
      };

      lastTimeRef.current = now;
      lastPosRef.current = { x: e.clientX, y: e.clientY };

      if (callback) {
        callback(posRef.current);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [callback]);

  return posRef;
}
