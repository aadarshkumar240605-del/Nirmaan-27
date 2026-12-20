"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarDays, CheckCircle2, MapPin, X } from "lucide-react";
import { journey } from "@/lib/content";
import { GoldLine, Light, MilestoneNode, ShortlistMarker, StagePanel } from "./parts";

const [first, second] = journey.stages;
type RoundId = "round-1" | "round-2";

const ROUND_DETAILS: Record<
  RoundId,
  {
    badge: string;
    title: string;
    window: string;
    location: string;
    highlights: readonly string[];
    resultsNote: string;
  }
> = {
  "round-1": {
    badge: "Round 01 · Online Qualifier",
    title: "Online Qualifier — Build & Submit",
    window: "1 – 23 January 2027 (12:00 PM → 11:59 PM IST)",
    location: "Online Submission",
    highlights: [
      "Submit your project presentation using the official organiser format.",
      "Include a working prototype demonstration video.",
      "Assessed by the organising and evaluation panel.",
    ],
    resultsNote: "Results announcement: 24 January 2027 — shortlisted teams notified via email and phone.",
  },
  "round-2": {
    badge: "Round 02 · Grand Finale",
    title: "On-Campus Grand Finale — Live Jury Pitch",
    window: "30 January 2027 · 08:00 AM – 06:00 PM IST",
    location: "MPSTME, NMIMS Mumbai, Vile Parle, Mumbai – 400056",
    highlights: [
      "Shortlisted teams present and demo their live solutions before the jury.",
      "Mandatory in-person attendance and presentation for all finalists.",
      "Mandatory items: laptop & charger, valid college ID, and valid government ID.",
    ],
    resultsNote: "Results announcement for Round 1: 24 January 2027 · Finale day: 30 January 2027 in Mumbai.",
  },
};

export function JourneyTimeline() {
  const reduce = useReducedMotion() ?? false;
  const [selectedRound, setSelectedRound] = useState<RoundId | null>(null);

  const toggleRound = (id: RoundId) => {
    setSelectedRound((prev) => (prev === id ? null : id));
  };

  const detail = selectedRound ? ROUND_DETAILS[selectedRound] : null;

  return (
    <>
      {/* Desktop — one horizontal composition */}
      <div className="hidden lg:block">
        <div className="relative flex h-24 items-center justify-between">
          <GoldLine axis="x" className="left-9 right-12 top-1/2 h-px">
            <Light axis="x" />
            {/* shortlist waypoint */}
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-peach bg-midnight shadow-[0_0_12px_2px_rgb(243_181_142/0.55)]"
            />
            <ShortlistMarker className="absolute left-1/2 top-full mt-3 w-60 -translate-x-1/2 text-center" />
          </GoldLine>
          <MilestoneNode
            num={first.num}
            label={first.name}
            selected={selectedRound === "round-1"}
            onSelect={() => toggleRound("round-1")}
          />
          <MilestoneNode
            num={second.num}
            label={second.name}
            finale
            selected={selectedRound === "round-2"}
            onSelect={() => toggleRound("round-2")}
          />
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="relative col-span-5 pt-6">
            <span
              aria-hidden
              className="absolute -top-3 left-[2.125rem] h-9 w-px bg-gradient-to-b from-gold to-gold/10"
            />
            <StagePanel
              stage={first}
              selected={selectedRound === "round-1"}
              onSelect={() => toggleRound("round-1")}
              delay={0.2}
            />
          </div>
          <div className="relative col-span-6 col-start-7 pt-6">
            <span
              aria-hidden
              className="absolute right-12 top-0 h-6 w-px bg-gradient-to-b from-gold to-gold/10"
            />
            <StagePanel
              stage={second}
              prominent
              selected={selectedRound === "round-2"}
              onSelect={() => toggleRound("round-2")}
              delay={0.45}
            />
          </div>
        </div>
      </div>

      {/* Mobile / tablet — vertical journey */}
      <ol className="lg:hidden">
        <li className="grid grid-cols-[4rem_1fr] gap-x-3 sm:gap-x-4">
          <div className="relative">
            <GoldLine axis="y" className="bottom-0 left-1/2 top-6 w-px -translate-x-1/2">
              <Light axis="y" window={[0.02, 0.4]} />
            </GoldLine>
            <MilestoneNode
              num={first.num}
              label={first.name}
              selected={selectedRound === "round-1"}
              onSelect={() => toggleRound("round-1")}
            />
          </div>
          <div className="pb-4">
            <StagePanel
              stage={first}
              selected={selectedRound === "round-1"}
              onSelect={() => toggleRound("round-1")}
            />
          </div>
        </li>

        <li className="grid grid-cols-[4rem_1fr] gap-x-3 sm:gap-x-4">
          <div className="relative">
            <GoldLine axis="y" className="inset-y-0 left-1/2 w-px -translate-x-1/2">
              <Light axis="y" window={[0.42, 0.7]} />
            </GoldLine>
            <span
              aria-hidden
              className="absolute left-1/2 top-1.5 size-3 -translate-x-1/2 rounded-full border border-peach bg-midnight shadow-[0_0_10px_2px_rgb(243_181_142/0.55)]"
            />
          </div>
          <ShortlistMarker className="pb-4" />
        </li>

        <li className="grid grid-cols-[4rem_1fr] gap-x-3 sm:gap-x-4">
          <div className="relative">
            <GoldLine axis="y" className="left-1/2 top-0 h-8 w-px -translate-x-1/2">
              <Light axis="y" window={[0.72, 0.95]} />
            </GoldLine>
            <MilestoneNode
              num={second.num}
              label={second.name}
              finale
              selected={selectedRound === "round-2"}
              onSelect={() => toggleRound("round-2")}
            />
          </div>
          <StagePanel
            stage={second}
            prominent
            selected={selectedRound === "round-2"}
            onSelect={() => toggleRound("round-2")}
          />
        </li>
      </ol>

      {/* Compact interactive round detail panel revealed on clicking Round 1 or Round 2 */}
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {detail && selectedRound && (
            <motion.div
              key={selectedRound}
              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: 10 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto", y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
              transition={{ duration: reduce ? 0.12 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-2xl border border-gold/40 bg-gradient-to-br from-violet-deep/75 via-midnight/95 to-midnight p-5 shadow-[0_12px_45px_-18px_rgb(183_139_80/0.45)] sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ivory/10 pb-3.5">
                  <div>
                    <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
                      {detail.badge}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-ivory sm:text-xl">
                      {detail.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedRound("round-1")}
                      className={`cursor-pointer rounded-full border px-3 py-1 font-heading text-[0.68rem] font-semibold transition-colors ${
                        selectedRound === "round-1"
                          ? "border-peach/70 bg-gold/20 text-peach"
                          : "border-ivory/15 text-ivory/60 hover:border-gold/50 hover:text-ivory"
                      }`}
                    >
                      Round 1
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRound("round-2")}
                      className={`cursor-pointer rounded-full border px-3 py-1 font-heading text-[0.68rem] font-semibold transition-colors ${
                        selectedRound === "round-2"
                          ? "border-peach/70 bg-gold/20 text-peach"
                          : "border-ivory/15 text-ivory/60 hover:border-gold/50 hover:text-ivory"
                      }`}
                    >
                      Round 2
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRound(null)}
                      aria-label="Close round details"
                      className="ml-1 grid size-7 cursor-pointer place-items-center rounded-full border border-ivory/15 text-ivory/65 transition-colors hover:border-gold/50 hover:text-peach"
                    >
                      <X aria-hidden="true" className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-[0.9fr_1.1fr] md:items-start">
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <p className="flex items-start gap-2.5 text-ivory/90">
                      <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-peach" />
                      <span>{detail.window}</span>
                    </p>
                    <p className="flex items-start gap-2.5 text-ivory/80">
                      <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span>{detail.location}</span>
                    </p>
                    <p className="rounded-lg border border-gold/25 bg-gold/[0.07] px-3 py-2 text-xs text-peach">
                      {detail.resultsNote}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs leading-relaxed text-ivory/80 sm:text-sm">
                    {detail.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
