import { partners } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Partners() {
  return (
    <Section id="partners" labelledBy="partners-title" className="bg-violet-deep/30">
      <SectionHeading id="partners-title" eyebrow="Partners" title="Backed by the best" align="center" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {partners.map((p) => (
          <li key={p} className="glass flex h-20 items-center justify-center rounded-xl px-2 text-center text-sm text-ivory/60 sm:h-24">
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}
