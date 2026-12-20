"use client";
import { useMotionValue, useReducedMotion, type MotionValue } from "motion/react";

/**
 * Returns the scroll-linked progress, or a fixed "fully revealed" value
 * when the user prefers reduced motion.
 */
export function useEffectiveProgress(scroll: MotionValue<number>): MotionValue<number> {
  const reduce = useReducedMotion();
  const complete = useMotionValue(1);
  return reduce ? complete : scroll;
}
