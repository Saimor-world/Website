"use client";

import { useEffect } from "react";
import { mountBridge } from "./bridge-controller";

export function BridgeController() {
  useEffect(() => mountBridge(), []);
  return null;
}

export function RingDaylight() {
  useEffect(() => {
    const scene = document.querySelector<HTMLElement>("#home .core-scene");
    const plate = scene?.querySelector(".ring-plate");
    if (!scene || !plate) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let inView = false;

    const paint = () => {
      const rect = plate.getBoundingClientRect();
      const height = document.documentElement.clientHeight;
      const progress = Math.min(
        1,
        Math.max(0, (height - rect.top - rect.height * 0.08) / (height * 0.72)),
      );
      scene.style.setProperty(
        "--daybreak",
        String(0.1 + 0.62 * progress ** 2 * (3 - 2 * progress)),
      );
      frame = 0;
    };
    const sync = () => {
      if (inView && !motion.matches && !frame)
        frame = requestAnimationFrame(paint);
    };
    const updateMotion = () => {
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        scene.style.removeProperty("--daybreak");
      } else if (inView) {
        addEventListener("scroll", sync, { passive: true });
        addEventListener("resize", sync, { passive: true });
        sync();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateMotion();
    });
    observer.observe(plate);
    motion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
