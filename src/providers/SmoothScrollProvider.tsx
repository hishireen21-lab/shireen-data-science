"use client";

import { useEffect } from "react";

export function SmoothScrollProvider() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)");
    let cleanup: (() => void) | undefined;
    let generation = 0;

    async function sync() {
      const request = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (!motion.matches) return;
      try {
        const { startMotion } = await import("@/components/animations/startMotion");
        if (generation === request) cleanup = startMotion();
      } catch {
        // Native scrolling and server-rendered content remain available.
      }
    }

    void sync();
    motion.addEventListener("change", sync);
    return () => {
      generation++;
      motion.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);

  return null;
}
