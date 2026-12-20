import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FaqKnowledgeCenter } from "@/components/faq/FaqKnowledgeCenter";

export function FaqContact() {
  return (
    <Section
      id="faq"
      labelledBy="faq-heading"
      className="isolate overflow-x-clip !py-14 sm:!py-16 lg:!py-20"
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
            "radial-gradient(36rem 20rem at 14% 25%, rgb(89 49 138 / 0.2), transparent 70%), radial-gradient(34rem 20rem at 86% 80%, rgb(183 139 80 / 0.08), transparent 70%)",
        }}
      />

      <Reveal className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
          <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          FAQs &amp; Guide
        </p>
        <h2
          id="faq-heading"
          className="font-heading text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.75rem]"
        >
          Everything You Need <span className="gradient-text">to Know</span>
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <FaqKnowledgeCenter />
      </Reveal>
    </Section>
  );
}
