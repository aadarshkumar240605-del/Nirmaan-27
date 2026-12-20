import { rewards } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { WinnersPodium } from "@/components/rewards/WinnersPodium";
import { SpecialAwards } from "@/components/rewards/SpecialAwards";
import { GrabHighlight } from "@/components/rewards/GrabHighlight";

export function Rewards() {
  return (
    <Section
      id="rewards"
      labelledBy="rewards-title"
      className="isolate overflow-x-clip bg-violet-deep/20 !py-14 sm:!py-16 lg:!py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(42rem 24rem at 50% 0%, rgb(89 49 138 / 0.28), transparent 70%), radial-gradient(32rem 20rem at 50% 35%, rgb(183 139 80 / 0.1), transparent 72%)",
        }}
      />

      <Reveal className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
          <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          {rewards.eyebrow}
        </p>
        <h2
          id="rewards-title"
          className="font-heading text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.75rem]"
        >
          The NIRMAAN <span className="gradient-text">Awards</span>
        </h2>
      </Reveal>

      <WinnersPodium />
      <SpecialAwards />
      <GrabHighlight />
    </Section>
  );
}
