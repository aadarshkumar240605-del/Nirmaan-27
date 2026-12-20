"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffectiveProgress } from "./useProgress";

function Word({
  word,
  index,
  total,
  progress,
  highlight,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight: boolean;
}) {
  const start = (index / total) * 0.8;
  const opacity = useTransform(progress, [start, start + 0.18], [0.14, 1]);
  const y = useTransform(progress, [start, start + 0.18], [10, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${highlight ? "gradient-text" : ""}`}>
      {word}
    </motion.span>
  );
}

/** Statement whose words light up one by one as the user scrolls. */
export function ScrollWords({
  id,
  words,
  highlight,
}: {
  id: string;
  words: readonly string[];
  highlight: readonly number[];
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const progress = useEffectiveProgress(scrollYProgress);

  return (
    <h2
      ref={ref}
      id={id}
      className="max-w-3xl text-balance font-heading text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.75rem]"
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <Word word={w} index={i} total={words.length} progress={progress} highlight={highlight.includes(i)} />{" "}
        </span>
      ))}
    </h2>
  );
}
