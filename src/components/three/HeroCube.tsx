"use client";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const Cube = dynamic(() => import("./Cube"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse rounded-3xl bg-violet-deep/40" />,
});

export function HeroCube() {
  const reduced = useReducedMotion() ?? false;
  return (
    <div
      role="img"
      aria-label="Rotating 3D cube, the NIRMAAN emblem"
      className="mx-auto aspect-square w-full max-w-[18rem] xs:max-w-sm lg:max-w-lg"
    >
      <Cube reducedMotion={reduced} />
    </div>
  );
}
