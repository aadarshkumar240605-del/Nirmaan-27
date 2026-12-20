"use client";

import { motion, useReducedMotion } from "motion/react";
import { Award, Banknote, Gift } from "lucide-react";
import { rewards } from "@/lib/content";
import { TrophyEmblem, type PodiumTier } from "./TrophyEmblem";

const PERK_ICONS = [Award, Banknote, Gift] as const;

/** Deterministic subtle golden particles floating above the awards stage */
const STAGE_SPARKS = [
  { left: "18%", top: "14%", size: 2.5, delay: 0.2, duration: 4.2 },
  { left: "34%", top: "8%", size: 2, delay: 1.1, duration: 3.8 },
  { left: "46%", top: "4%", size: 3, delay: 0.5, duration: 4.6 },
  { left: "54%", top: "6%", size: 2.5, delay: 1.6, duration: 4.0 },
  { left: "66%", top: "11%", size: 2, delay: 0.9, duration: 4.4 },
  { left: "82%", top: "16%", size: 2.5, delay: 1.9, duration: 3.9 },
];

const TIER_STYLES: Record<
  PodiumTier,
  {
    order: string;
    wrapper: string;
    topBar: string;
    rankText: string;
    amountText: string;
    pedestalPad: string;
    trophySize: string;
    revealDelay: number;
  }
> = {
  gold: {
    order: "order-1 md:order-2",
    wrapper:
      "border-gold/65 bg-gradient-to-b from-violet-deep/95 via-[#180D2C] to-midnight shadow-[0_0_55px_-16px_rgb(243_181_142/0.48)]",
    topBar: "from-transparent via-peach to-transparent",
    rankText: "text-peach",
    amountText: "bg-gradient-to-r from-[#FCE4CA] via-peach to-gold bg-clip-text text-transparent text-3xl sm:text-4xl lg:text-[2.75rem]",
    pedestalPad: "p-4 sm:p-5 md:px-6 md:pb-8 md:pt-7",
    trophySize: "size-14 sm:size-16 md:size-[4.5rem]",
    revealDelay: 0.05,
  },
  silver: {
    order: "order-2 md:order-1",
    wrapper:
      "border-[#AEA4C9]/35 bg-gradient-to-b from-[#23173D]/85 via-[#140B24] to-midnight shadow-[0_0_40px_-18px_rgb(174_164_201/0.35)]",
    topBar: "from-transparent via-[#D8D1EC] to-transparent",
    rankText: "text-[#D8D1EC]",
    amountText: "bg-gradient-to-r from-ivory via-[#D8D1EC] to-[#9B90BA] bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-[2.15rem]",
    pedestalPad: "p-4 sm:p-5 md:px-5 md:pb-5 md:pt-5",
    trophySize: "size-12 sm:size-14 md:size-16",
    revealDelay: 0.14,
  },
  bronze: {
    order: "order-3 md:order-3",
    wrapper:
      "border-gold/30 bg-gradient-to-b from-[#26162E]/85 via-[#150B20] to-midnight shadow-[0_0_40px_-18px_rgb(183_139_80/0.32)]",
    topBar: "from-transparent via-gold to-transparent",
    rankText: "text-[#E2B488]",
    amountText: "bg-gradient-to-r from-[#F0C5A2] via-gold to-[#9C6F3D] bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-[2.15rem]",
    pedestalPad: "p-4 sm:p-5 md:px-5 md:pb-4 md:pt-5",
    trophySize: "size-12 sm:size-14 md:size-[3.75rem]",
    revealDelay: 0.2,
  },
};

export function WinnersPodium() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="relative">
      {/* Overhead awards spotlight focused subtly on First Place */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-64 w-80 -translate-x-1/2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgb(243 181 142 / 0.22), rgb(89 49 138 / 0.18) 52%, transparent 74%)",
        }}
      />

      {/* Restrained atmospheric golden particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-6 hidden h-28 md:block">
        {STAGE_SPARKS.map((s, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-peach shadow-[0_0_8px_1px_rgb(243_181_142/0.6)]"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              opacity: reduce ? 0.35 : 0.15,
            }}
            animate={reduce ? undefined : { opacity: [0.15, 0.7, 0.15], y: [0, -8, 0] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Three-position stepped podium (1st centered on desktop, 1st->2nd->3rd on mobile) */}
      <ol className="grid gap-3.5 md:grid-cols-3 md:items-end md:gap-4 lg:gap-5">
        {rewards.podium.map((item) => {
          const style = TIER_STYLES[item.tier];
          const isFirst = item.place === 1;

          return (
            <motion.li
              key={item.rank}
              initial={reduce ? false : { opacity: 0, y: isFirst ? 26 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: style.revealDelay, ease: [0.16, 1, 0.3, 1] }}
              className={style.order}
            >
              <article
                className={`group relative overflow-hidden rounded-2xl border transition-[transform,border-color] duration-400 ease-out motion-safe:hover:-translate-y-1 ${style.wrapper} ${style.pedestalPad}`}
              >
                {/* Top metallic rim highlight */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${style.topBar}`}
                />

                {/* Restrained metallic shimmer sweep for First Place */}
                {isFirst && !reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-peach/[0.08] to-transparent"
                    animate={{ x: ["-20%", "420%"] }}
                    transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
                  />
                )}

                {/* Subtle top-down reflection sheen inside podium */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: isFirst
                      ? "radial-gradient(120% 75% at 50% 0%, rgb(243 181 142 / 0.14), transparent 65%)"
                      : "radial-gradient(120% 70% at 50% 0%, rgb(248 246 250 / 0.06), transparent 60%)",
                  }}
                />

                {/* Compact horizontal on phone, architectural vertical pedestal on desktop */}
                <div className="relative flex items-center justify-between gap-4 md:flex-col md:text-center">
                  <div className="flex items-center gap-3.5 md:flex-col md:gap-2">
                    <TrophyEmblem
                      tier={item.tier}
                      className={`shrink-0 transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1 ${style.trophySize}`}
                    />
                    <div>
                      <p className={`font-heading text-[0.65rem] font-bold uppercase tracking-[0.26em] ${style.rankText}`}>
                        {item.rank} · {item.label}
                      </p>
                      <p className="mt-0.5 text-[0.7rem] text-ivory/50 md:hidden">Winner Podium</p>
                    </div>
                  </div>

                  <div className="text-right md:mt-2 md:text-center">
                    <p className={`font-heading font-extrabold leading-none tracking-tight ${style.amountText}`}>
                      {item.amount}
                    </p>
                    <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ivory/55">
                      {item.suffix}
                    </p>
                  </div>
                </div>

                {/* Stepped architectural pedestal step accent on desktop */}
                <div
                  aria-hidden="true"
                  className={`mt-4 hidden items-center justify-center gap-2 border-t border-ivory/10 pt-3 md:flex ${
                    isFirst ? "border-gold/25" : ""
                  }`}
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ivory/15" />
                  <span className={`font-heading text-[0.65rem] font-semibold tracking-[0.25em] ${style.rankText}`}>
                    {isFirst ? "CHAMPION" : item.place === 2 ? "1ST RUNNER-UP" : "2ND RUNNER-UP"}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ivory/15" />
                </div>
              </article>
            </motion.li>
          );
        })}
      </ol>

      {/* Unified podium base strip listing what all three winners receive */}
      <div className="mt-3.5 flex flex-col items-start justify-between gap-2.5 rounded-xl border border-gold/20 bg-ivory/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:px-5">
        <p className="font-heading text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
          All three winners receive
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ivory/85 sm:text-sm">
          {rewards.winnerPerks.map((perk, idx) => {
            const Icon = PERK_ICONS[idx];
            return (
              <li key={perk} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-3.5 shrink-0 text-peach" />
                <span>{perk}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
