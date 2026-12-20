import { ArrowUpRight } from "lucide-react";
import { rewards } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Compact visual graphic for the Grab Pre-Placement Interviews opportunity.
 * Styled to harmonize with NIRMAAN's midnight-violet & antique-gold aesthetic.
 */
function GrabOpportunityGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-16 w-32 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#22C55E]/30 bg-gradient-to-br from-[#07261A] via-[#0B1722] to-midnight px-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] sm:h-[4.25rem] sm:w-36"
    >
      <div className="pointer-events-none absolute -right-4 -top-4 size-16 rounded-full bg-[#00B14F]/25 blur-xl" />
      <div className="pointer-events-none absolute -bottom-4 -left-4 size-14 rounded-full bg-gold/20 blur-xl" />
      <span className="relative font-heading text-xl font-extrabold tracking-tight text-[#25D366] sm:text-2xl">
        Grab
      </span>
      <span className="relative mt-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-ivory/70">
        PPI Track
      </span>
    </div>
  );
}

/**
 * Compact highlight strip for Grab Pre-Placement Interviews.
 * Intentionally slim so it complements the awards showcase without becoming another oversized card.
 */
export function GrabHighlight() {
  return (
    <Reveal delay={0.18} className="mt-5 sm:mt-6">
      <div className="group relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-r from-violet-deep/70 via-midnight/95 to-[#081C15]/80 p-4 transition-colors duration-300 hover:border-gold/45 sm:px-6 sm:py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-peach/50 to-transparent"
        />

        <div className="relative flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5">
          <GrabOpportunityGraphic />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gold">
                {rewards.grab.eyebrow}
              </span>
              <span className="rounded-full border border-[#25D366]/35 bg-[#00B14F]/10 px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-[#7AF0A8]">
                Merit-based · Not guaranteed
              </span>
            </div>

            <h3 className="mt-1 flex items-center gap-1.5 font-heading text-base font-bold text-ivory sm:text-lg">
              {rewards.grab.title}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-peach transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-ivory/70 sm:text-sm">
              {rewards.grab.text}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
