"use client";
import { motion, easeInOut, useTransform, type MotionValue } from "motion/react";

type Pt = readonly [number, number];

/** Cube vertices (matches the hero emblem). s = scattered "idea" position, t = cube position. */
const NODES: { s: Pt; t: Pt }[] = [
  { s: [64, 70], t: [200, 60] },
  { s: [352, 44], t: [321, 130] },
  { s: [372, 296], t: [321, 270] },
  { s: [236, 378], t: [200, 340] },
  { s: [28, 334], t: [79, 270] },
  { s: [40, 176], t: [79, 130] },
  { s: [150, 118], t: [200, 200] },
];

/** Loose sparks that exist only in the "imagine" stage and are drawn into the core. */
const SPARKS: Pt[] = [
  [110, 30], [300, 90], [380, 190], [320, 360], [120, 350], [20, 250], [90, 130], [260, 40],
];

const OUTLINE = "M200 60 321 130v140L200 340 79 270V130Z";

function Node({ p, s, t }: { p: MotionValue<number>; s: Pt; t: Pt }) {
  const cx = useTransform(p, [0.12, 0.5], [s[0], t[0]], { ease: easeInOut });
  const cy = useTransform(p, [0.12, 0.5], [s[1], t[1]], { ease: easeInOut });
  const r = useTransform(p, [0, 0.5, 0.85], [3.2, 4.5, 2.6]);
  return <motion.circle cx={cx} cy={cy} r={r} fill="#F3B58E" />;
}

function Spark({ p, at }: { p: MotionValue<number>; at: Pt }) {
  const cx = useTransform(p, [0.15, 0.55], [at[0], 200], { ease: easeInOut });
  const cy = useTransform(p, [0.15, 0.55], [at[1], 200], { ease: easeInOut });
  const opacity = useTransform(p, [0, 0.1, 0.4, 0.55], [0.15, 0.8, 0.6, 0]);
  return <motion.circle cx={cx} cy={cy} r={1.6} fill="#F8F6FA" style={{ opacity }} />;
}

/**
 * Scroll-driven metaphor: scattered points of an idea converge, connect,
 * and solidify into the NIRMAAN cube with a glowing golden core.
 * p = 0 → idea, ~0.5 → structure, 1 → built.
 */
export function IdeaToCube({ progress: p, className = "" }: { progress: MotionValue<number>; className?: string }) {
  const edgeLen = useTransform(p, [0.4, 0.72], [0, 1]);
  const edgeOpacity = useTransform(p, [0.4, 0.5], [0, 0.9]);
  const faceOpacity = useTransform(p, [0.7, 0.9], [0, 1]);
  const coreR = useTransform(p, [0.72, 1], [0, 58]);
  const coreOpacity = useTransform(p, [0.72, 1], [0, 1]);
  const ringOpacity = useTransform(p, [0.85, 1], [0, 0.45]);
  const glowScale = useTransform(p, [0.7, 1], [0.7, 1.1]);
  const glowOpacity = useTransform(p, [0.6, 1], [0.1, 0.85]);

  return (
    <div
      role="img"
      aria-label="Scattered points of an idea connect and form the NIRMAAN cube"
      className={`relative aspect-square w-full ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="absolute inset-[10%] rounded-full bg-gradient-to-br from-purple-royal/50 to-gold/30 blur-3xl"
      />
      <svg viewBox="0 0 400 400" className="relative size-full" fill="none" aria-hidden>
        <defs>
          <linearGradient id="ab-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3B58E" />
            <stop offset="0.5" stopColor="#B78B50" />
            <stop offset="1" stopColor="#59318A" />
          </linearGradient>
          <linearGradient id="ab-left" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#59318A" />
            <stop offset="1" stopColor="#21113C" />
          </linearGradient>
          <linearGradient id="ab-right" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a4bb0" />
            <stop offset="0.6" stopColor="#3a1f63" />
            <stop offset="1" stopColor="#090711" />
          </linearGradient>
          <linearGradient id="ab-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3B58E" />
            <stop offset="1" stopColor="#B78B50" />
          </linearGradient>
          <radialGradient id="ab-core">
            <stop offset="0" stopColor="#F8F6FA" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#F3B58E" stopOpacity="0.75" />
            <stop offset="1" stopColor="#B78B50" stopOpacity="0" />
          </radialGradient>
        </defs>

        <motion.ellipse
          cx="200" cy="200" rx="185" ry="62"
          stroke="#B78B50" strokeDasharray="2 7"
          transform="rotate(-18 200 200)"
          style={{ opacity: ringOpacity }}
        />

        {/* faces fade in last: the idea becomes solid */}
        <motion.g style={{ opacity: faceOpacity }}>
          <path d="M200 60 321 130 200 200 79 130Z" fill="url(#ab-top)" />
          <path d="M79 130 200 200v140L79 270Z" fill="url(#ab-left)" />
          <path d="M321 130 200 200v140l121-70Z" fill="url(#ab-right)" />
        </motion.g>

        {/* connections draw between the converged points */}
        <motion.g stroke="url(#ab-edge)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" style={{ opacity: edgeOpacity }}>
          <motion.path d={OUTLINE} style={{ pathLength: edgeLen }} />
          <motion.path d="M200 200v140M79 130l121 70 121-70" strokeWidth="1.4" style={{ pathLength: edgeLen }} />
        </motion.g>

        <motion.circle cx="200" cy="200" fill="url(#ab-core)" style={{ r: coreR, opacity: coreOpacity }} />

        {SPARKS.map((at, i) => (
          <Spark key={i} p={p} at={at} />
        ))}
        {NODES.map((n, i) => (
          <Node key={i} p={p} s={n.s} t={n.t} />
        ))}
      </svg>
    </div>
  );
}
