"use client";

import Link from "next/link";
import { useCallback, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[transform,box-shadow,filter,border-color,background-color] duration-300 ease-out active:scale-[0.97] will-change-transform sm:text-base";
const variants = {
  primary: "bg-gradient-to-r from-gold to-peach text-midnight hover:shadow-[0_0_30px_-4px_#F3B58E] hover:brightness-110",
  ghost: "border border-ivory/20 text-ivory hover:border-peach/60 hover:bg-ivory/5",
};

/**
 * Shared CTA button with a restrained magnetic hover pull on desktop mouse pointers.
 * Opens external http(s) links in a new tab and respects prefers-reduced-motion.
 */
export function Button({ href, children, variant = "primary", className = "", onClick }: Props) {
  const reduce = useReducedMotion() ?? false;
  const classes = `${base} ${variants[variant]} ${className}`;

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLAnchorElement>) => {
      if (reduce || e.pointerType !== "mouse") return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
      e.currentTarget.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    },
    [reduce],
  );

  const handlePointerLeave = useCallback((e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  }, []);

  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={classes}
    >
      {children}
    </Link>
  );
}
