"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import {
  contact,
  footerExploreLinks,
  hero,
  registrationUrl,
  whatsappUrl,
} from "@/lib/content";
import { Container } from "@/components/ui/Container";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Deterministic frequency-wave bars creating an understated flowing horizon */
const WAVE_BARS = Array.from({ length: 45 }, (_, i) => {
  const norm = (i / 44) * Math.PI;
  const envelope = Math.sin(norm);
  const ripple = 0.5 + 0.5 * Math.sin(i * 0.65);
  const heightPx = Math.round(5 + envelope * (10 + ripple * 14));
  const isGold = i % 5 === 0 || (i >= 18 && i <= 26 && i % 2 === 0);
  const dur = `${(3.8 + (i % 5) * 0.38).toFixed(2)}s`;
  const delay = `${((i * 0.14) % 3.2).toFixed(2)}s`;
  return { heightPx, isGold, dur, delay };
});

function FooterWaveform() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto flex h-7 max-w-4xl items-end justify-between gap-1 px-5 opacity-80 sm:px-8"
    >
      {WAVE_BARS.map((bar, idx) => (
        <span
          key={idx}
          className={`wave-bar block w-[2px] rounded-full ${
            bar.isGold
              ? "bg-gradient-to-t from-gold/20 via-gold/75 to-peach/90"
              : "bg-gradient-to-t from-violet-deep/30 via-purple-royal/65 to-[#8A52DC]/80"
          }`}
          style={
            {
              height: `${bar.heightPx}px`,
              "--wave-dur": bar.dur,
              "--wave-delay": bar.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function ClosingStatement({ reduce }: { reduce: boolean }) {
  const lineOne = ["Ideas", "are", "everywhere."];
  const lineTwo = ["Build", "beyond", "boundaries."];

  return (
    <div className="relative mt-12 border-t border-ivory/[0.08] pt-10 sm:mt-14 sm:pt-12 lg:mt-16 lg:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -z-10 h-44 w-full max-w-2xl -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgb(243 181 142 / 0.08), rgb(89 49 138 / 0.1) 50%, transparent 75%)",
        }}
      />

      <p className="max-w-5xl leading-[1.06] tracking-tight">
        {/* Line 1 — Modern editorial sans-serif in warm ivory */}
        <span className="block font-heading text-[clamp(1.85rem,7.2vw,3.25rem)] font-bold text-ivory sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]">
          {lineOne.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "60%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.04 + idx * 0.07, ease: EASE }}
              >
                {word}
              </motion.span>
              {idx < lineOne.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </span>

        {/* Line 2 — Expressive italic serif highlighted in warm peach & antique gold */}
        <span className="relative mt-1 inline-block font-serif text-[clamp(2.2rem,8.8vw,3.9rem)] italic tracking-normal sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5.25rem]">
          {lineTwo.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                className="inline-block bg-gradient-to-r from-[#FCE4CA] via-peach to-gold bg-clip-text pr-1 text-transparent"
                initial={reduce ? false : { y: "60%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.28 + idx * 0.08, ease: EASE }}
              >
                {word}
              </motion.span>
              {idx < lineTwo.length - 1 ? "\u00A0" : ""}
            </span>
          ))}

          {/* Delicate antique-gold light underline accent */}
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: 0.52, ease: EASE }}
            className="mt-1 block h-px w-full origin-left bg-gradient-to-r from-gold via-peach/80 to-transparent shadow-[0_0_12px_1px_rgb(243_181_142/0.45)]"
          />
        </span>
      </p>
    </div>
  );
}

/**
 * Footer Part 2 — Editorial four-column NIRMAAN signature footer,
 * waveform accent, expressive closing statement, and copyright bar.
 * Continues directly inside the unified <footer> beneath PartnersMarquee.
 */
export function SignatureFooter() {
  const reduce = useReducedMotion() ?? false;
  const isExternalReg = registrationUrl.startsWith("http");
  const isExternalWa = whatsappUrl.startsWith("http");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative pb-8 pt-6 sm:pb-10 sm:pt-8">
      {/* Subtle NIRMAAN frequency-waveform visual signature along the upper boundary */}
      <FooterWaveform />

      <Container className="mt-8 sm:mt-10">
        {/* Four-column desktop / two-column tablet / stacked mobile layout */}
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.78fr_1fr_1.15fr] lg:gap-10">
          {/* Column 1 — NIRMAAN ’27 */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="flex flex-wrap items-baseline gap-2.5">
              <p lang="hi" className="font-hindi text-2xl font-extrabold leading-none sm:text-[1.7rem]">
                <span className="gradient-text">{hero.title}</span>{" "}
                <span lang="en" className="text-ivory">
                  {hero.year}
                </span>
              </p>
              <span aria-hidden="true" className="text-gold/45">
                /
              </span>
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ivory/60">
                NIRMAAN ’27
              </span>
            </div>

            <div className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-ivory/70 sm:text-[0.84rem]">
              <p className="font-medium text-ivory/90">
                National-Level AI &amp; Workflow Automation Hackathon.
              </p>
              <p>Presented by SPARC — Smart Process Automation &amp; Research Club.</p>
              <p>MPSTME, NMIMS Mumbai, in collaboration with SheBuilds.</p>
            </div>

            <p className="mt-4 flex items-center gap-2.5 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-peach">
              <span aria-hidden="true" className="h-px w-6 bg-gold/65" />
              Build Beyond Boundaries.
            </p>
          </motion.div>

          {/* Column 2 — EXPLORE */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          >
            <h3 className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold">
              Explore
            </h3>
            <nav aria-label="Footer navigation" className="mt-4">
              <ul className="space-y-1.5">
                {footerExploreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex min-h-9 items-center gap-1.5 text-sm text-ivory/75 transition-colors duration-200 hover:text-peach focus-visible:outline-peach"
                    >
                      <span className="relative">
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-peach transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 text-gold/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peach"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Column 3 — THE ORGANISERS */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          >
            <h3 className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold">
              The Organisers
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/80">
              <li className="border-l border-gold/35 pl-3">
                <p className="font-heading text-sm font-semibold text-ivory">SPARC</p>
                <p className="mt-0.5 text-xs leading-snug text-ivory/60">
                  Smart Process Automation &amp; Research Club.
                </p>
              </li>

              <li className="border-l border-gold/35 pl-3">
                <p className="font-heading text-sm font-semibold text-ivory">
                  MPSTME, NMIMS Mumbai.
                </p>
              </li>

              <li className="border-l border-gold/35 pl-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 items-center justify-center rounded-md bg-[#F8F6FA] px-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/partners/shebuilds.avif"
                      alt="SheBuilds"
                      width={150}
                      height={100}
                      loading="lazy"
                      decoding="async"
                      className="h-5 w-auto object-contain"
                    />
                  </span>
                  <span className="font-heading text-sm font-semibold text-ivory">SheBuilds.</span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Column 4 — CONNECT */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
          >
            <h3 className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold">
              Connect
            </h3>

            <ul className="mt-4 space-y-2">
              {contact.footerEmails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="group inline-flex min-h-8 max-w-full items-center gap-2 text-xs text-ivory/75 transition-colors duration-200 hover:text-peach focus-visible:outline-peach sm:text-[0.84rem]"
                  >
                    <Mail
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-gold transition-colors duration-200 group-hover:text-peach"
                    />
                    <span className="relative break-all">
                      {email}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-peach transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2 border-t border-ivory/10 pt-3.5">
              <a
                href={registrationUrl}
                target={isExternalReg ? "_blank" : undefined}
                rel={isExternalReg ? "noopener noreferrer" : undefined}
                className="group inline-flex min-h-9 items-center justify-between gap-2 rounded-lg border border-gold/30 bg-violet-deep/35 px-3 py-1.5 text-xs font-medium text-ivory/90 transition-colors duration-200 hover:border-peach/65 hover:text-peach focus-visible:outline-peach"
              >
                <span>Register on Unstop</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peach"
                />
              </a>

              <a
                href={whatsappUrl}
                target={isExternalWa ? "_blank" : undefined}
                rel={isExternalWa ? "noopener noreferrer" : undefined}
                className="group inline-flex min-h-9 items-center justify-between gap-2 rounded-lg border border-ivory/10 bg-ivory/[0.03] px-3 py-1.5 text-xs font-medium text-ivory/80 transition-colors duration-200 hover:border-gold/45 hover:text-peach focus-visible:outline-peach"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle aria-hidden="true" className="size-3.5 text-gold" />
                  <span>WhatsApp Updates Group</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-ivory/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peach"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Expressive Editorial Closing Statement */}
        <ClosingStatement reduce={reduce} />

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-5 text-xs text-ivory/55 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <p>© 2027 NIRMAAN ’27. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 sm:justify-end">
            <span>SPARC, MPSTME, NMIMS Mumbai.</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex min-h-9 cursor-pointer items-center gap-1.5 font-heading text-xs font-semibold text-ivory/80 transition-colors duration-200 hover:text-peach focus-visible:outline-peach"
            >
              <span>Back to top</span>
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 text-gold transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 group-hover:text-peach"
              />
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
