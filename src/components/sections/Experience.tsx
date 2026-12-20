import { experience, hero } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InnovationOrbit } from "@/components/experience/InnovationOrbit";

export function Experience() {
  return (
    <Section
      id="experience"
      labelledBy="exp-title"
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
            "radial-gradient(36rem 22rem at 82% 18%, rgb(89 49 138 / 0.24), transparent 70%), radial-gradient(34rem 20rem at 16% 85%, rgb(183 139 80 / 0.09), transparent 70%)",
        }}
      />

      <Reveal className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
          <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          {experience.eyebrow}
        </p>
        <h2
          id="exp-title"
          className="font-heading text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.75rem]"
        >
          The Innovation <span className="gradient-text">Orbit</span>
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ivory/70 sm:text-[0.95rem]">
          Five interconnected experiences shaping your journey at{" "}
          <span lang="hi" className="font-hindi font-semibold text-ivory/90">
            {hero.title}
          </span>{" "}
          <span className="font-heading font-semibold text-ivory/90">{hero.year}</span>.
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <InnovationOrbit />
      </Reveal>
    </Section>
  );
}
