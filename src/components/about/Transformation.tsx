"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { about } from "@/lib/content";
import { IdeaToCube } from "./IdeaToCube";
import { useEffectiveProgress } from "./useProgress";

/** Opacity windows (progress) in which each pillar is "active". */
const WINDOWS = [
  { input: [0.2, 0.42], output: [1, 0.35] },
  { input: [0.12, 0.3, 0.6, 0.78], output: [0.35, 1, 1, 0.35] },
  { input: [0.68, 0.85], output: [0.35, 1] },
] as const;

function Pillar({
  index,
  title,
  text,
  progress,
}: {
  index: number;
  title: string;
  text: string;
  progress: MotionValue<number>;
}) {
  const w = WINDOWS[index];
  const opacity = useTransform(progress, [...w.input], [...w.output]);
  const bar = useTransform(progress, [...w.input], w.output.map((v) => (v > 0.9 ? 1 : 0.18)));

  return (
    <li className="flex min-h-[24vh] items-center lg:min-h-[30vh]">
      <motion.div style={{ opacity }} className="relative pl-5 sm:pl-7">
        <motion.span
          aria-hidden
          style={{ scaleY: bar }}
          className="absolute inset-y-1 left-0 w-px origin-top bg-gradient-to-b from-peach via-gold to-transparent"
        />
        <p className="font-heading text-[0.7rem] tracking-[0.28em] text-gold">0{index + 1}</p>
        <h3 className="mt-1.5 text-2xl font-bold sm:text-3xl lg:text-4xl">
          <span className="gradient-text">{title}</span>
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/70 sm:text-[0.95rem]">{text}</p>
      </motion.div>
    </li>
  );
}

/** Sticky idea→cube visual that evolves while the three pillars scroll past. */
export function Transformation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 85%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const progress = useEffectiveProgress(smooth);

  return (
    <div ref={ref} className="relative lg:grid lg:grid-cols-2 lg:gap-12">
      <div className="sticky top-16 z-20 -mx-5 bg-gradient-to-b from-midnight via-midnight/95 to-transparent px-5 pb-5 pt-2 sm:-mx-8 sm:px-8 lg:top-24 lg:z-0 lg:mx-0 lg:h-fit lg:self-start lg:bg-none lg:p-0">
        <IdeaToCube progress={progress} className="mx-auto max-w-[11rem] xs:max-w-[13rem] sm:max-w-[16rem] lg:max-w-[24rem]" />
      </div>

      <ol className="lg:pt-[3vh]">
        {about.pillars.map((p, i) => (
          <Pillar key={p.title} index={i} title={p.title} text={p.text} progress={progress} />
        ))}
      </ol>
    </div>
  );
}
