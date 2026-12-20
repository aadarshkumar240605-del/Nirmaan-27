import { about, hero } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AboutAtmosphere } from "@/components/about/AboutAtmosphere";
import { ScrollWords } from "@/components/about/ScrollWords";
import { Transformation } from "@/components/about/Transformation";

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="isolate overflow-x-clip !py-14 sm:!py-16 lg:!py-20">
      <AboutAtmosphere />

      {/* 1 — Opening statement */}
      <Reveal>
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
          <span aria-hidden className="h-px w-8 bg-gold/60" />
          {about.eyebrow}
        </p>
      </Reveal>
      <ScrollWords id="about-title" words={about.statement.words} highlight={about.statement.highlight} />

      {/* 2 — Introducing निर्माण ’27 */}
      <div className="mt-14 grid items-center gap-8 sm:mt-16 lg:mt-20 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <Reveal>
          <p lang="hi" className="font-hindi text-5xl font-extrabold leading-[1.25] xs:text-6xl sm:text-7xl lg:text-[5rem]">
            <span className="gradient-text">{hero.title}</span>{" "}
            <span lang="en" className="text-ivory">{hero.year}</span>
          </p>
        </Reveal>

        <div>
          <Reveal delay={0.05}>
            <p className="font-heading text-lg font-semibold leading-snug text-peach sm:text-xl">
              {about.intro.lead}
            </p>
          </Reveal>
          <dl className="mt-5 space-y-3.5">
            {about.intro.credits.map((c, i) => (
              <Reveal key={c.label} delay={0.1 + i * 0.08} className="border-l border-gold/40 pl-4">
                <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-ivory/50">{c.label}</dt>
                <dd className="mt-0.5 font-heading text-base font-semibold text-ivory sm:text-lg">{c.value}</dd>
                {c.note && <dd className="text-xs text-ivory/60 sm:text-sm">{c.note}</dd>}
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      {/* 3 — Why it exists */}
      <div className="mt-14 grid gap-6 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h3 className="font-heading text-xs uppercase tracking-[0.28em] text-gold">{about.story.heading}</h3>
        </Reveal>
        <div className="lg:col-span-8">
          {about.story.paragraphs.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p
                className={`text-balance font-heading leading-snug ${
                  i === 0 ? "text-xl text-ivory sm:text-2xl lg:text-[1.75rem]" : "mt-4 text-sm leading-relaxed text-ivory/70 sm:text-base"
                }`}
              >
                {t}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ivory/80 sm:text-sm">
              {about.story.spirit.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold shadow-[0_0_8px_1px_rgb(183_139_80/0.6)]" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* 4 — Imagine · Build · Transform */}
      <div className="mt-14 sm:mt-16 lg:mt-20">
        <Transformation />
      </div>
    </Section>
  );
}
