"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { hero, registrationUrl } from "@/lib/content";
import { RegistrationCountdown } from "./RegistrationCountdown";

const EASE = [0.16, 1, 0.3, 1] as const;

function EventMeta({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex flex-col gap-2.5 rounded-2xl border border-gold/20 bg-ivory/[0.035] px-5 py-3.5 text-left backdrop-blur-md ${className}`}
    >
      <dl className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex items-center gap-3">
          <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-gold sm:size-5" />
          <div>
            <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-ivory/50">{hero.dates.label}</dt>
            <dd className="font-heading text-sm font-semibold text-ivory sm:text-[0.95rem]">{hero.dates.value}</dd>
          </div>
        </div>
        <span aria-hidden="true" className="hidden h-7 w-px bg-ivory/15 sm:block" />
        <div className="flex items-center gap-3">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-gold sm:size-5" />
          <div>
            <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-ivory/50">Venue</dt>
            <dd className="font-heading text-sm font-semibold text-ivory sm:text-[0.95rem]">{hero.dates.venue}</dd>
          </div>
        </div>
      </dl>

      <RegistrationCountdown />
    </div>
  );
}

/**
 * Choreographed entrance for the Hero typography, CTAs, and event metadata.
 * Timed cleanly alongside the 3D cube's assembly without competing with it.
 */
export function HeroContent() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="order-2 text-center lg:order-1 lg:text-left">
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
        className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-gold sm:text-xs"
      >
        <span aria-hidden="true" className="hidden h-px w-8 bg-gradient-to-r from-gold to-peach/60 lg:inline-block" />
        <span>{hero.tagline}</span>
      </motion.p>

      <motion.h1
        id="hero-title"
        lang="hi"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.16, ease: EASE }}
        className="mt-4 font-hindi text-[clamp(4.25rem,22vw,6.5rem)] font-extrabold leading-[1.22] drop-shadow-[0_12px_36px_rgb(89_49_138/0.35)] sm:text-8xl lg:text-[clamp(5.75rem,8.8vw,8.75rem)]"
      >
        <span className="gradient-text">{hero.title}</span>{" "}
        <span lang="en" className="text-ivory">
          {hero.year}
        </span>
      </motion.h1>

      <motion.p
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
        className="mt-2 font-heading text-lg font-semibold text-peach sm:text-xl lg:text-2xl"
      >
        {hero.subtitle}
      </motion.p>

      <motion.p
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.38, ease: EASE }}
        className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/72 sm:text-base lg:mx-0"
      >
        {hero.description}
      </motion.p>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.48, ease: EASE }}
        className="mt-7 flex flex-col gap-3 xs:flex-row xs:justify-center lg:justify-start"
      >
        <Button href={registrationUrl} className="group">
          Register Now{" "}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Button>
        <Button href="#about" variant="ghost">
          Explore Event
        </Button>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.58, ease: EASE }}
        className="mt-7"
      >
        <EventMeta className="w-full xs:w-auto" />
      </motion.div>
    </div>
  );
}

/**
 * Restrained "SCROLL TO EXPLORE" indicator placed subtly near the sculpted lower boundary.
 */
export function ScrollCue() {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.a
      href="#about"
      aria-label="Scroll to explore About NIRMAAN"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
      className="group hidden items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-ivory/50 transition-colors duration-200 hover:text-peach focus-visible:outline-peach md:inline-flex"
    >
      <span className="relative h-7 w-px overflow-hidden bg-gold/30">
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-3.5 bg-gradient-to-b from-transparent via-peach to-gold"
            animate={{ y: ["-100%", "220%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </span>
      <span>Scroll to explore</span>
    </motion.a>
  );
}
