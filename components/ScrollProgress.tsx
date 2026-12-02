'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Die weiße Ladeleiste (Marius mochte sie, Runde 2): oben über die ganze Breite, füllt sich beim Scrollen.
 * Morgenlicht-Fassung: perlweiß mit warmem Gold-Rosé-Schimmer und einem leuchtenden Kopf,
 * ein feiner Iris-Schatten macht sie auch auf hellem Grund lesbar.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const left = useTransform(scaleX, v => `calc(${(v * 100).toFixed(3)}% - 4px)`);
  const opacity = useTransform(scaleX, [0, 0.004, 0.996, 1], [0, 1, 1, 0]);

  return (
    <div data-scroll-progress aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[3px]">
      <div className="absolute inset-0 bg-white/55 shadow-[0_1px_0_rgba(40,36,63,.06)]" />
      <motion.div
        className="absolute inset-0 origin-left rounded-r-full"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #ffffff 0%, #fff6e2 30%, #f6dfae 62%, #ffc9d8 88%, #ffffff 100%)',
          boxShadow: '0 0 8px rgba(255,255,255,.95), 0 1px 3px rgba(81,65,172,.55), 0 2px 12px rgba(81,65,172,.25)',
        }}
      />
      <motion.span
        className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white"
        style={{ left, opacity, boxShadow: '0 0 10px 3px rgba(255,255,255,.95), 0 0 18px 4px rgba(243,220,170,.8), 0 0 4px rgba(81,65,172,.45)' }}
      />
    </div>
  );
}
