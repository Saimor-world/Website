"use client";

import { useEffect } from "react";
import { mountBridge } from "./bridge-controller";

export function BridgeController() {
  useEffect(() => mountBridge(), []);
  return null;
}

export function HomeDaylight() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>("#home.saimor-release");
    const core = home?.querySelector<HTMLElement>(".core-scene");
    const plate = core?.querySelector<HTMLElement>(".ring-plate");
    const orbit = home?.querySelector<HTMLElement>(".orbit-vision");
    if (!core || !plate || !orbit || !("IntersectionObserver" in window)) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = new Map([
      [plate, { target: core, property: "--daybreak", offset: .08, travel: .72, gain: .62 }],
      [orbit, { target: orbit, property: "--orbit-light", offset: .10, travel: .73, gain: .65 }],
    ]);
    const visible = new Set<HTMLElement>();
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (motion.matches) return;
      const height = document.documentElement.clientHeight;
      const changes = Array.from(visible, (element) => {
        const scene = scenes.get(element)!;
        const rect = element.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (height - rect.top - rect.height * scene.offset) / (height * scene.travel)));
        return { ...scene, opacity: (.10 + scene.gain * p * p * (3 - 2 * p)).toFixed(3) };
      });
      for (const { target, property, opacity } of changes) target.style.setProperty(property, opacity);
    };
    const queue = () => {
      if (visible.size && !motion.matches && !frame) frame = requestAnimationFrame(paint);
    };
    const stop = () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const clear = () => {
      for (const { target, property } of scenes.values()) target.style.removeProperty(property);
    };
    const adapt = () => {
      stop();
      if (motion.matches) clear();
      else if (visible.size) {
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue, { passive: true });
        queue();
      }
    };
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const element = target as HTMLElement;
        if (isIntersecting) visible.add(element);
        else visible.delete(element);
      }
      adapt();
    });
    for (const element of scenes.keys()) observer.observe(element);
    motion.addEventListener("change", adapt);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", adapt);
      stop();
      clear();
    };
  }, []);
  return null;
}
