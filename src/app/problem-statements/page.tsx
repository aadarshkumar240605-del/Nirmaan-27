import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { hero } from "@/lib/content";
import { BackToHomeButton } from "./BackToHomeButton";

export const metadata: Metadata = {
  title: "Problem Statements — निर्माण '27 | NIRMAAN",
  description:
    "Problem statements for NIRMAAN '27, the national-level AI & Workflow Automation Hackathon presented by SPARC, MPSTME, NMIMS Mumbai in collaboration with SheBuilds.",
};

export default function ProblemStatementsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative isolate flex min-h-[78dvh] items-center overflow-hidden bg-midnight pt-28 pb-20 sm:pt-32 sm:pb-24">
        {/* Ambient cosmic violet & antique-gold stage lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: [
              "radial-gradient(48rem 28rem at 50% 24%, rgb(89 49 138 / 0.34), transparent 68%)",
              "radial-gradient(28rem 20rem at 50% 42%, rgb(183 139 80 / 0.14), transparent 68%)",
            ].join(", "),
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgb(248 246 250 / 0.85) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(ellipse 68% 60% at 50% 45%, black 15%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 68% 60% at 50% 45%, black 15%, transparent 80%)",
          }}
        />

        <Container className="flex justify-center">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-b from-violet-deep/70 via-midnight/95 to-midnight p-8 text-center shadow-[0_0_70px_-24px_rgb(183_139_80/0.45)] sm:p-12">
            {/* Top gold rim accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-peach to-transparent"
            />

            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/[0.08] px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-peach">
              <Sparkles aria-hidden="true" className="size-3.5 text-gold" />
              <span lang="hi" className="font-hindi tracking-normal">
                {hero.title}
              </span>
              <span className="font-heading">{hero.year}</span>
            </div>

            <h1 className="mt-6 font-heading text-3xl font-extrabold leading-[1.15] tracking-tight text-ivory sm:text-4xl lg:text-5xl">
              Problem Statements <span className="gradient-text">Coming Soon</span>
            </h1>

            <div aria-hidden="true" className="mx-auto my-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
              <span className="size-1.5 rotate-45 bg-peach shadow-[0_0_10px_2px_rgb(243_181_142/0.55)]" />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
            </div>

            <p className="mx-auto max-w-lg text-sm leading-relaxed text-ivory/75 sm:text-base">
              We&apos;re preparing exciting real-world challenges. The problem statements will be published here soon. Stay tuned!
            </p>

            <div className="mt-8 flex justify-center">
              <BackToHomeButton />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
