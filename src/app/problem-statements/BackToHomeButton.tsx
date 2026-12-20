"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const BUTTON_CLASSES =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory/20 px-6 text-sm font-semibold text-ivory transition-[transform,box-shadow,filter,border-color,background-color] duration-300 ease-out hover:border-peach/60 hover:bg-ivory/5 active:scale-[0.97] will-change-transform sm:text-base";

function forceScrollTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Navigates back to `/` and guarantees `scrollY = 0` after client-side route
 * transition completes, overriding `scroll-behavior: smooth` and saved scroll positions.
 */
export function BackToHomeButton() {
  const router = useRouter();
  const navigatingHomeRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    return () => {
      if (!navigatingHomeRef.current) return;
      forceScrollTop();
      requestAnimationFrame(() => {
        forceScrollTop();
        window.setTimeout(forceScrollTop, 50);
      });
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow modified clicks (new tab, etc.) to work normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    navigatingHomeRef.current = true;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    forceScrollTop();
    router.push("/", { scroll: false });
  };

  return (
    <Link href="/" scroll={false} onClick={handleClick} className={BUTTON_CLASSES}>
      <ArrowLeft
        aria-hidden="true"
        className="size-4 text-gold transition-transform duration-300 motion-safe:group-hover:-translate-x-1 group-hover:text-peach"
      />
      <span>Back to निर्माण ’27</span>
    </Link>
  );
}
