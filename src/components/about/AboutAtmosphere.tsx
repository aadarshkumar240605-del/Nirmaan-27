"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Deterministic dust positions (percent) — no randomness, so SSR/CSR match. */
const DUST = Array.from({ length: 10 }, (_, i) => ({
  left: (i * 37 + 11) % 97,
  top: (i * 53 + 7) % 93,
  size: 2 + (i % 3),
  duration: 5 + (i % 4),
  delay: i * 0.45,
}));

/** Layered, parallax background: violet aurora, gold haze, hairline and dust. */
export function AboutAtmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const violetY = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const goldY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        style={reduce ? undefined : { y: violetY }}
        className="absolute -left-1/4 top-[8%] h-[34rem] w-[34rem] rounded-full bg-purple-royal/30 blur-[120px]"
      />
      <motion.div
        style={reduce ? undefined : { y: goldY }}
        className="absolute -right-1/4 top-[45%] h-[28rem] w-[28rem] rounded-full bg-gold/[0.12] blur-[120px]"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute inset-y-0 left-[6%] hidden w-px bg-gradient-to-b from-transparent via-gold/15 to-transparent lg:block" />

      {DUST.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-peach shadow-[0_0_8px_2px_rgb(243_181_142/0.5)]"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, opacity: reduce ? 0.35 : 0.15 }}
          animate={reduce ? undefined : { opacity: [0.12, 0.7, 0.12], y: [0, -14, 0] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
