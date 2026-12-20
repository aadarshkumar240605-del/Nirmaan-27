import { journey } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";

export function Journey() {
  return (
    <Section id="journey" labelledBy="journey-title" className="isolate overflow-x-clip !py-14 sm:!py-16 lg:!py-20">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      {/* violet atmosphere (cheap gradients, no blur filters) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(38rem 20rem at 15% 20%, rgb(89 49 138 / 0.24), transparent 70%), radial-gradient(40rem 24rem at 90% 85%, rgb(183 139 80 / 0.11), transparent 70%)",
        }}
      />
      <Reveal className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
          <span aria-hidden className="h-px w-8 bg-gold/60" />
          {journey.eyebrow}
        </p>
        <h2 id="journey-title" className="font-heading text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.75rem]">
          {journey.title}
        </h2>
      </Reveal>
      <JourneyTimeline />
    </Section>
  );
}
