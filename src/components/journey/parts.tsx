"use client";
import { motion, useReducedMotion } from "motion/react";
import { Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { DocumentSymbol, TrophySymbol } from "./symbols";
import { journey } from "@/lib/content";

type Stage = (typeof journey.stages)[number];

/** Small light travelling along a line segment (horizontal or vertical). */
export function Light({ axis, window: [a, b] = [0.02, 0.93] }: { axis: "x" | "y"; window?: [number, number] }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const pos = ["0%", "0%", "100%", "100%", "100%"];
  const prop = axis === "x" ? "left" : "top";
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute ${
        axis === "x"
          ? "top-1/2 h-px w-14 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r"
          : "left-1/2 h-14 w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b"
      } from-transparent via-peach to-transparent shadow-[0_0_12px_3px_rgb(243_181_142/0.6)]`}
      initial={{ opacity: 0 }}
      whileInView={{ [prop]: pos, opacity: [0, 1, 1, 0, 0] }}
      transition={{ duration: 5, times: [0, a, b, Math.min(b + 0.03, 0.99), 1], repeat: Infinity, ease: "linear" }}
    />
  );
}

/** A glowing gold line that draws itself in. */
export function GoldLine({ axis, className = "", children }: { axis: "x" | "y"; className?: string; children?: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <div className={`absolute ${className}`}>
      <motion.div
        className={`size-full ${
          axis === "x" ? "origin-left bg-gradient-to-r" : "origin-top bg-gradient-to-b"
        } from-gold via-peach/70 to-gold shadow-[0_0_10px_1px_rgb(183_139_80/0.5)]`}
        initial={reduce ? false : axis === "x" ? { scaleX: 0 } : { scaleY: 0 }}
        whileInView={axis === "x" ? { scaleX: 1 } : { scaleY: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      {children}
    </div>
  );
}

/** Large interactive antique-gold milestone with its symbol. The finale is bigger and pulses softly. */
export function MilestoneNode({
  num,
  label,
  finale = false,
  selected = false,
  onSelect,
}: {
  num: string;
  label: string;
  finale?: boolean;
  selected?: boolean;
  onSelect?: () => void;
}) {
  const reduce = useReducedMotion();
  const Symbol = finale ? TrophySymbol : DocumentSymbol;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`View details for Round ${num}: ${label}`}
      className={`group relative z-10 mx-auto grid shrink-0 cursor-pointer place-items-center rounded-full transition-transform duration-300 focus-visible:outline-peach motion-safe:hover:scale-105 ${
        finale ? "size-16 lg:size-24" : "size-12 lg:size-[4.25rem]"
      }`}
      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: finale ? 0.7 : 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <span
        aria-hidden
        className={`absolute -inset-2.5 rounded-full blur-xl transition-opacity duration-300 ${
          selected ? "bg-peach/45 opacity-100" : finale ? "bg-gold/30" : "bg-gold/20 group-hover:bg-gold/35"
        }`}
      />
      {selected && (
        <span
          aria-hidden
          className="absolute -inset-1.5 rounded-full border border-peach/80 shadow-[0_0_16px_1px_rgb(243_181_142/0.45)]"
        />
      )}
      {finale && !reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border border-peach/60"
          animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <span aria-hidden className="absolute inset-0 rounded-full border border-gold/60 group-hover:border-peach/80" />
      <span aria-hidden className="absolute inset-[4px] rounded-full border border-dashed border-gold/40" />
      <span className="absolute inset-[8px] rounded-full bg-gradient-to-br from-peach via-gold to-gold shadow-[inset_0_2px_6px_rgb(255_255_255/0.35)] lg:inset-[10px]" />
      <Symbol className="relative size-[45%] text-midnight" />
      <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full border border-gold bg-midnight font-heading text-[0.6rem] font-bold text-peach lg:size-6 lg:text-[0.65rem]">
        {num}
      </span>
    </motion.button>
  );
}

function DateBlock({ day, year, time, big }: { day: string; year: string; time: string; big: boolean }) {
  return (
    <div>
      <p className={`gradient-text font-heading font-extrabold leading-none tracking-tight ${big ? "text-3xl sm:text-4xl xl:text-[2.75rem]" : "text-2xl sm:text-3xl xl:text-[2.15rem]"}`}>
        {day}
      </p>
      <p className="mt-1 font-heading text-xs font-semibold tracking-[0.26em] text-ivory/70">{year}</p>
      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-peach">
        <Clock aria-hidden className="size-3 shrink-0" />
        {time}
      </p>
    </div>
  );
}

/** Asymmetric, gradient-bordered information panel with interactive selection state. */
export function StagePanel({
  stage,
  prominent = false,
  selected = false,
  onSelect,
  delay = 0,
}: {
  stage: Stage;
  prominent?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  delay?: number;
}) {
  const Symbol = prominent ? TrophySymbol : DocumentSymbol;
  const venue = "venue" in stage ? stage.venue : null;
  const note = "note" in stage ? stage.note : null;
  return (
    <Reveal delay={delay}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={selected}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect?.();
          }
        }}
        className={`group cursor-pointer p-px transition-all duration-300 focus-visible:outline-peach motion-safe:hover:-translate-y-0.5 ${
          selected
            ? prominent
              ? "rounded-[0.5rem_1.5rem_0.5rem_1.5rem] bg-gradient-to-br from-peach via-gold to-purple-royal shadow-[0_0_55px_-14px_rgb(243_181_142/0.65)]"
              : "rounded-[1.5rem_0.5rem_1.5rem_0.5rem] bg-gradient-to-br from-peach via-gold/70 to-purple-royal shadow-[0_0_45px_-14px_rgb(243_181_142/0.5)]"
            : prominent
              ? "rounded-[0.5rem_1.5rem_0.5rem_1.5rem] bg-gradient-to-br from-gold/80 via-gold/20 to-purple-royal/60 shadow-[0_0_50px_-18px_rgb(183_139_80/0.55)] hover:from-peach/90"
              : "rounded-[1.5rem_0.5rem_1.5rem_0.5rem] bg-gradient-to-br from-gold/45 via-ivory/5 to-purple-royal/50 hover:from-gold/80"
        }`}
      >
        <div className={`relative overflow-hidden rounded-[inherit] bg-gradient-to-br from-violet-deep to-midnight p-4 sm:p-5 ${prominent ? "lg:p-6" : ""}`}>
          <Symbol aria-hidden className="pointer-events-none absolute -bottom-4 -right-4 size-28 text-gold opacity-[0.06]" />

          <div className="relative flex items-center justify-between gap-3">
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[0.7rem]">
              {stage.num} — {stage.name}
            </h3>
            <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.18em] text-peach">
              {stage.mode}
            </span>
          </div>

          <div className="relative mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-3 sm:gap-x-4">
            {stage.dates.map((d, i) => (
              <div key={d.day} className="contents">
                {i > 0 && <span aria-label="to" className="font-heading text-xl text-gold">→</span>}
                <DateBlock {...d} big={prominent} />
              </div>
            ))}
          </div>

          <div className="relative mt-4 border-t border-ivory/10 pt-3.5">
            {stage.lead && <p className="mb-1.5 text-xs font-medium text-ivory sm:text-sm">{stage.lead}</p>}
            <ul className="space-y-1.5 text-sm leading-snug text-ivory/75">
              {stage.points.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>

            {venue && (
              <p className="mt-3 flex gap-2 text-xs leading-relaxed text-ivory/90 sm:text-sm">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>
                  <span className="sr-only">Venue: </span>
                  {venue}
                </span>
              </p>
            )}
            {note && (
              <p className="mt-3 rounded-lg border border-gold/30 bg-gold/[0.08] px-3 py-1.5 text-xs font-medium text-peach sm:text-sm">{note}</p>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/** Mid-journey marker: shortlist announcement. */
export function ShortlistMarker({ className = "" }: { className?: string }) {
  const { date, text } = journey.shortlist;
  return (
    <div className={className}>
      <p className="font-heading text-xs font-bold tracking-[0.18em] text-peach sm:text-sm">{date}</p>
      <p className="mt-0.5 text-xs leading-snug text-ivory/65">{text}</p>
    </div>
  );
}
