'use client';

import { useEffect, useRef } from 'react';

type FieldState = {
  calm: number;
  depth: number;
  pointerX: number;
  pointerY: number;
  pointerActive: boolean;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  tone: number;
  phase: number;
  orbit: number;
};

function readMotion() {
  if (typeof window.matchMedia !== 'function') return { reduce: false, coarse: false };
  return {
    reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    coarse: window.matchMedia('(pointer: coarse)').matches,
  };
}

export default function OsField({
  calm,
  depth,
  coreX = 0.5,
  coreY = 0.46,
  className,
}: {
  calm: number;
  depth: number;
  coreX?: number;
  coreY?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<FieldState & { coreX: number; coreY: number }>({
    calm: 0,
    depth: 0,
    coreX: 0.5,
    coreY: 0.46,
    pointerX: 0.62,
    pointerY: 0.38,
    pointerActive: false,
  });

  stateRef.current.calm = calm;
  stateRef.current.depth = depth;
  stateRef.current.coreX = coreX;
  stateRef.current.coreY = coreY;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    const motion = readMotion();
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let calmNow = stateRef.current.calm;
    let time = 0;
    let gathered = stateRef.current.calm > 0.55;

    const viewSize = () => {
      const view = window.visualViewport;
      return {
        width: Math.max(1, Math.round(view?.width || window.innerWidth)),
        height: Math.max(1, Math.round(view?.height || window.innerHeight)),
      };
    };

    const resize = () => {
      const next = viewSize();
      const dpr = Math.min(window.devicePixelRatio || 1, motion.coarse ? 1.5 : 2);
      if (next.width === width && next.height === height && canvas.width === Math.floor(width * dpr)) return;
      width = next.width;
      height = next.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = motion.coarse ? 86 : 168;
      particles.length = 0;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 0,
          size: (motion.coarse ? 1.9 : 1.35) + Math.random() * (motion.coarse ? 2.8 : 2.8),
          tone: Math.random(),
          phase: Math.random() * Math.PI * 2,
          orbit: 0.18 + Math.random() * 0.72,
        });
      }
    };

    const paintWash = (depthNow: number) => {
      const sky = context.createLinearGradient(0, 0, width, height);
      sky.addColorStop(0, '#fbf4ee');
      sky.addColorStop(0.46, '#f3e6ef');
      sky.addColorStop(1, '#efe4d8');
      context.fillStyle = sky;
      context.fillRect(0, 0, width, height);

      const drift = depthNow * 90;
      const px = (stateRef.current.pointerX - 0.5) * 36;
      const py = (stateRef.current.pointerY - 0.5) * 28;
      const blobs = [
        { x: width * 0.78 + px, y: height * 0.22 - drift * 0.2 + py, r: Math.max(width, height) * 0.54, color: 'rgba(255, 176, 132, 0.58)' },
        { x: width * 0.16 - px * 0.6, y: height * 0.74 + drift * 0.15 - py * 0.4, r: Math.max(width, height) * 0.5, color: 'rgba(198, 154, 214, 0.56)' },
        { x: width * 0.58, y: height * 0.52, r: Math.max(width, height) * 0.4, color: `rgba(132, 198, 160, ${0.24 + calmNow * 0.34})` },
        { x: width * 0.42 + px * 0.3, y: height * 0.18 + drift * 0.1, r: Math.max(width, height) * 0.32, color: 'rgba(255, 224, 198, 0.46)' },
      ];
      for (const blob of blobs) {
        const glow = context.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
        glow.addColorStop(0, blob.color);
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }
    };

    const drawOrbits = (depthNow: number) => {
      const cx = width * (stateRef.current.coreX + (stateRef.current.pointerX - 0.5) * 0.04);
      const cy = height * (stateRef.current.coreY - 0.06 - depthNow * 0.05);
      const rings = motion.coarse ? 3 : 5;
      for (let i = 0; i < rings; i += 1) {
        const radius = Math.min(width, height) * (0.16 + i * 0.09) * (1 - calmNow * 0.18);
        context.beginPath();
        context.strokeStyle = i % 2 === 0
          ? `rgba(122, 77, 104, ${0.16 + calmNow * 0.12})`
          : `rgba(92, 138, 112, ${0.14 + calmNow * 0.18})`;
        context.lineWidth = 1.35;
        context.ellipse(
          cx,
          cy,
          radius * (1.18 + Math.sin(time * 0.35 + i) * 0.04),
          radius * (0.72 + Math.cos(time * 0.28 + i) * 0.03),
          -0.38 + calmNow * 0.12,
          0,
          Math.PI * 2,
        );
        context.stroke();
      }
    };

    const drawThreads = (depthNow: number) => {
      const layers = motion.coarse ? 5 : 8;
      for (let layer = 0; layer < layers; layer += 1) {
        const pull = calmNow * 0.78;
        const yBase = height * (0.12 + layer * 0.1) - depthNow * (16 + layer * 7);
        context.beginPath();
        context.strokeStyle = layer % 2 === 0
          ? `rgba(122, 77, 104, ${0.28 + calmNow * 0.12})`
          : `rgba(92, 138, 112, ${0.2 + calmNow * 0.18})`;
        context.lineWidth = 1.55;
        for (let x = 0; x <= width + 20; x += 12) {
          const wave = Math.sin(x * 0.008 + time * 0.7 + layer) * (24 - pull * 14);
          const toward = (width * stateRef.current.coreX - x) * pull * 0.09;
          const y = yBase + wave + toward + Math.sin(time * 0.4 + layer) * 8;
          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
    };

    const drawLens = () => {
      if (!stateRef.current.pointerActive || motion.reduce) return;
      const x = stateRef.current.pointerX * width;
      const y = stateRef.current.pointerY * height;
      const lens = context.createRadialGradient(x, y, 0, x, y, 210);
      lens.addColorStop(0, `rgba(255, 244, 230, ${0.34 - calmNow * 0.08})`);
      lens.addColorStop(0.45, `rgba(186, 214, 176, ${0.16 + calmNow * 0.1})`);
      lens.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = lens;
      context.fillRect(0, 0, width, height);
    };

    const stepParticles = (depthNow: number) => {
      const cx = width * stateRef.current.coreX;
      const cy = height * (stateRef.current.coreY - depthNow * 0.04);
      const px = stateRef.current.pointerX * width;
      const py = stateRef.current.pointerY * height;
      for (const particle of particles) {
        const flow = Math.sin(particle.x * 0.004 + time + particle.phase) + Math.cos(particle.y * 0.005 - time * 0.8);
        particle.vx += Math.cos(flow) * 0.038;
        particle.vy += Math.sin(flow) * 0.032;
        if (calmNow < 0.7) {
          const ox = cx + Math.cos(time * 0.35 + particle.phase) * width * 0.22 * particle.orbit;
          const oy = cy + Math.sin(time * 0.28 + particle.phase) * height * 0.16 * particle.orbit;
          particle.vx += (ox - particle.x) * 0.0018;
          particle.vy += (oy - particle.y) * 0.0018;
        }
        if (stateRef.current.pointerActive && calmNow < 0.85) {
          const dx = px - particle.x;
          const dy = py - particle.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 190) {
            particle.vx += (dx / dist) * 0.05;
            particle.vy += (dy / dist) * 0.05;
          }
        }
        if (stateRef.current.calm > 0.55) {
          particle.vx += (cx - particle.x) * 0.016 * calmNow;
          particle.vy += (cy - particle.y) * 0.016 * calmNow;
        } else if (calmNow > 0.08) {
          particle.vx *= 0.985;
          particle.vy *= 0.985;
        }
        particle.vx *= 0.92;
        particle.vy *= 0.92;
        particle.x += particle.vx;
        particle.y += particle.vy - depthNow * 0.16;
        if (particle.x < -12) particle.x = width + 12;
        if (particle.x > width + 12) particle.x = -12;
        if (particle.y < -12) particle.y = height + 12;
        if (particle.y > height + 12) particle.y = -12;

        const jade = particle.tone > 0.72 || calmNow > 0.55;
        context.beginPath();
        context.fillStyle = jade
          ? `rgba(62, 122, 92, ${0.46 + calmNow * 0.36})`
          : particle.tone > 0.4
            ? 'rgba(142, 78, 108, 0.5)'
            : 'rgba(206, 112, 78, 0.48)';
        context.arc(particle.x, particle.y, particle.size + (width < 760 ? 1.3 : 0.7) + calmNow * 0.8, 0, Math.PI * 2);
        context.fill();
      }
      const reach = calmNow > 0.55 ? 78 : 54;
      context.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > reach) continue;
          context.strokeStyle = `rgba(122, 86, 104, ${0.16 * (1 - dist / reach) + calmNow * 0.1})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    };

    const drawCore = () => {
      if (calmNow < 0.04) return;
      const cx = width * stateRef.current.coreX;
      const cy = height * stateRef.current.coreY;
      const radius = 28 + calmNow * 58;
      const core = context.createRadialGradient(cx, cy, 0, cx, cy, radius * 2.5);
      core.addColorStop(0, `rgba(232, 255, 236, ${0.58 * calmNow})`);
      core.addColorStop(0.35, `rgba(156, 214, 176, ${0.3 * calmNow})`);
      core.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = core;
      context.beginPath();
      context.arc(cx, cy, radius * 2.5, 0, Math.PI * 2);
      context.fill();
    };

    const paint = (advance: boolean) => {
      if (width < 2 || height < 2) return;
      const target = stateRef.current.calm;
      calmNow += (target - calmNow) * (motion.reduce ? 1 : 0.06);
      const depthNow = stateRef.current.depth;
      if (gathered && target < 0.5) {
        const cx = width * stateRef.current.coreX;
        const cy = height * stateRef.current.coreY;
        for (const particle of particles) {
          particle.x = Math.random() * width;
          particle.y = Math.random() * height;
          particle.vx = (particle.x - cx) * 0.01 + (Math.random() - 0.5) * 1.6;
          particle.vy = (particle.y - cy) * 0.01 + (Math.random() - 0.5) * 1.6;
        }
        gathered = false;
      } else if (target >= 0.55) {
        gathered = true;
      }
      if (advance && !motion.reduce) time += 0.012;
      paintWash(depthNow);
      drawOrbits(depthNow);
      drawThreads(depthNow);
      drawLens();
      stepParticles(depthNow);
      drawCore();
    };

    const loop = () => {
      if (!running) return;
      paint(true);
      frame = window.requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      stateRef.current.pointerX = event.clientX / Math.max(width, 1);
      stateRef.current.pointerY = event.clientY / Math.max(height, 1);
      stateRef.current.pointerActive = true;
    };
    const onLeave = () => {
      stateRef.current.pointerActive = false;
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(frame);
      } else if (!motion.reduce) {
        running = true;
        frame = window.requestAnimationFrame(loop);
      }
    };

    resize();
    paint(false);
    if (!motion.reduce) frame = window.requestAnimationFrame(loop);
    const still = window.setInterval(() => {
      if (motion.reduce) paint(false);
    }, 120);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => resize()) : null;
    observer?.observe(document.documentElement);
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.clearInterval(still);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.visualViewport?.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} data-scene="os-field" aria-hidden="true" />;
}
