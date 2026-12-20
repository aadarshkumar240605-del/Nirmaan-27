import { Award, Briefcase, Sparkles, type LucideIcon } from "lucide-react";
import { rewards } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

type SpecialItem = (typeof rewards.special)[number];

const ICONS: Record<SpecialItem["key"], LucideIcon> = {
  girls: Sparkles,
  industry: Briefcase,
  certificate: Award,
};

/**
 * Compact horizontal three-column recognition ledger.
 * Avoids three bulky identical cards while giving each award its own subtle hover highlight.
 */
export function SpecialAwards() {
  return (
    <Reveal delay={0.12} className="mt-7 sm:mt-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-ivory/55">
          Special Recognition &amp; Opportunities
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-gold/30 to-transparent" />
      </div>

      <ul className="grid divide-y divide-ivory/10 overflow-hidden rounded-2xl border border-ivory/10 bg-gradient-to-b from-ivory/[0.04] to-midnight/80 md:grid-cols-3 md:divide-x md:divide-y-0">
        {rewards.special.map((item) => {
          const Icon = ICONS[item.key];
          return (
            <li
              key={item.key}
              className="group relative p-4 transition-colors duration-300 hover:bg-violet-deep/35 sm:p-5"
            >
              {/* Individual top gold accent line illuminated on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold via-peach to-transparent transition-transform duration-400 ease-out group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-xl border border-gold/30 bg-violet-deep/70 text-peach transition-colors duration-300 group-hover:border-peach/60 group-hover:bg-purple-royal/50">
                  <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-base font-bold text-ivory sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-ivory/70 sm:text-sm">
                {item.text}
              </p>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
