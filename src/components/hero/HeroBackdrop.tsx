"use client";

import { motion, useReducedMotion } from "motion/react";

/** Deterministic subtle ambient stars — zero layout shift, restrained presence */
const HERO_STARS = [
  { left: "8%", top: "22%", size: 2, delay: 0.4, duration: 4.6 },
  { left: "22%", top: "14%", size: 1.5, delay: 1.5, duration: 5.2 },
  { left: "44%", top: "18%", size: 2, delay: 0.9, duration: 4.8 },
  { left: "63%", top: "12%", size: 2.5, delay: 2.1, duration: 4.4 },
  { left: "88%", top: "24%", size: 2, delay: 0.2, duration: 5.0 },
  { left: "92%", top: "62%", size: 1.5, delay: 1.7, duration: 4.5 },
  { left: "14%", top: "74%", size: 1.8, delay: 2.6, duration: 4.9 },
  { left: "51%", top: "78%", size: 2, delay: 1.1, duration: 4.3 },
];

/**
 * Full-width obsidian-violet cinematic stage environment for the Hero.
 * Distinct from the #090711 body sections below, echoing the #05030B footer bookend.
 */
export function HeroBackdrop() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Layered deep-violet & antique-gold stage lighting */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(52rem 36rem at 74% 46%, rgb(89 49 138 / 0.36), transparent 64%)",
            "radial-gradient(30rem 26rem at 72% 48%, rgb(183 139 80 / 0.12), transparent 62%)",
            "radial-gradient(46rem 34rem at 14% 18%, rgb(33 17 60 / 0.85), transparent 64%)",
            "radial-gradient(44rem 20rem at 50% 0%, rgb(89 49 138 / 0.24), transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Subtle architectural coordinate dot-field fading softly from center */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(rgb(248 246 250 / 0.85) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse 72% 68% at 54% 46%, black 15%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 72% 68% at 54% 46%, black 15%, transparent 80%)",
        }}
      />

      {/* Restrained ambient golden dust motes */}
      {HERO_STARS.map((star, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full bg-peach shadow-[0_0_8px_1px_rgb(243_181_142/0.5)]"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: reduce ? 0.32 : 0.14,
          }}
          animate={reduce ? undefined : { opacity: [0.14, 0.65, 0.14] }}
          transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/**
 * Broad, shallow, asymmetric sculpted lower boundary inspired by the beveled geometry
 * of the 3D cube. Transitions the #05030B Hero cleanly into the #090711 About section below.
 */
export function HeroLowerBoundary() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative -mt-px w-full leading-none">
      {/* Subtle violet atmospheric under-glow tracing the sculpted ridge */}
      <div
        className="absolute inset-x-0 -top-8 h-16 opacity-70"
        style={{
          background:
            "radial-gradient(44rem 5rem at 64% 85%, rgb(89 49 138 / 0.34), rgb(183 139 80 / 0.12) 48%, transparent 78%)",
        }}
      />

      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        fill="none"
        className="relative block h-10 w-full sm:h-14 lg:h-[4.5rem]"
      >
        <defs>
          <linearGradient id="hero-ridge-gold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#59318A" stopOpacity="0.18" />
            <stop offset="30%" stopColor="#8A52DC" stopOpacity="0.52" />
            <stop offset="64%" stopColor="#F3B58E" stopOpacity="0.88" />
            <stop offset="82%" stopColor="#B78B50" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#59318A" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="hero-ridge-echo" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#59318A" stopOpacity="0" />
            <stop offset="48%" stopColor="#8A52DC" stopOpacity="0.32" />
            <stop offset="68%" stopColor="#B78B50" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#59318A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Secondary geometric bevel echo line */}
        <path
          d="M0 16 C 320 22, 660 54, 932 68 C 1100 76, 1275 48, 1440 28"
          stroke="url(#hero-ridge-echo)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* Lower fill matching the #090711 About section seamlessly */}
        <path
          d="M0 84 L0 26 C 340 30, 670 64, 940 76 C 1105 83, 1278 56, 1440 36 L1440 84 Z"
          fill="#090711"
        />

        {/* Crisp antique-gold & violet ridge highlight along the asymmetric contour */}
        <path
          d="M0 26 C 340 30, 670 64, 940 76 C 1105 83, 1278 56, 1440 36"
          stroke="url(#hero-ridge-gold)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
