import { footerPartners, type PartnerLogo } from "@/lib/content";
import { Container } from "@/components/ui/Container";

function TickerPartner({ partner }: { partner: PartnerLogo }) {
  return (
    <div className="group flex shrink-0 items-center gap-3 py-1 transition-colors duration-300 sm:gap-3.5">
      {/* Compact, refined logo container preserving original brand colours & proportions */}
      <div className="flex h-9 min-w-[2.75rem] shrink-0 items-center justify-center rounded-lg border border-ivory/15 bg-[#F8F6FA] px-2.5 shadow-[0_2px_10px_-4px_rgb(0_0_0/0.6)] transition-all duration-300 group-hover:border-gold/80 group-hover:shadow-[0_0_18px_-4px_rgb(243_181_142/0.55)] sm:h-10 sm:px-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={partner.logo}
          alt={partner.name}
          width={partner.width}
          height={partner.height}
          loading="lazy"
          decoding="async"
          className={`max-w-[6.75rem] object-contain sm:max-w-[7.75rem] ${partner.imgClass ?? "h-5 sm:h-6 w-auto"}`}
        />
      </div>

      <div className="whitespace-nowrap leading-tight">
        <p className="font-heading text-sm font-bold tracking-wide text-ivory transition-colors duration-300 group-hover:text-peach sm:text-[0.95rem]">
          {partner.name}
        </p>
        <p className="mt-0.5 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-gold/80 transition-colors duration-300 group-hover:text-gold sm:text-[0.68rem]">
          {partner.role}
        </p>
      </div>
    </div>
  );
}

/**
 * Renders one seamless half of the ticker (2 full passes of the 5 partners = 10 items)
 * so the half width always exceeds even ultrawide viewports with zero gap or jump.
 */
function TickerHalf({ duplicate = false }: { duplicate?: boolean }) {
  const passes = duplicate ? [0, 1] : [0, 1];

  return (
    <div
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center ${
        duplicate ? "motion-reduce:hidden" : "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4"
      }`}
    >
      {passes.map((pass) => (
        <div
          key={pass}
          className={`flex shrink-0 items-center ${
            pass > 0 ? "motion-reduce:hidden" : "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4"
          }`}
        >
          {footerPartners.map((partner) => (
            <div
              key={`${duplicate ? "d" : "p"}-${pass}-${partner.id}`}
              className="flex shrink-0 items-center"
            >
              <TickerPartner partner={partner} />
              <span
                aria-hidden="true"
                className="mx-6 size-1.5 shrink-0 rotate-45 bg-gold/65 shadow-[0_0_10px_1px_rgb(243_181_142/0.45)] motion-reduce:hidden sm:mx-9"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Footer Part 1 — Prominent editorial OUR PARTNERS header + continuous broadcast-style ticker.
 * Shares the unified footer surface and transitions cleanly into the signature footer below.
 */
export function PartnersMarquee() {
  return (
    <div className="relative pt-4 sm:pt-6">
      {/* Prominent editorial OUR PARTNERS heading */}
      <Container className="mb-6 text-center sm:mb-8">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[0.2em] text-ivory sm:text-3xl lg:text-[2.25rem]">
          Our <span className="gradient-text">Partners</span>
        </h2>
        <div aria-hidden="true" className="mt-3 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60 sm:w-20" />
          <span className="size-1.5 rotate-45 bg-peach shadow-[0_0_10px_2px_rgb(243_181_142/0.55)]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60 sm:w-20" />
        </div>
      </Container>

      {/* Continuous news-ticker band bounded by subtle antique-gold hairlines */}
      <div className="relative border-y border-gold/15 bg-violet-deep/[0.14] py-3.5 sm:py-4">
        <div
          className="ticker-viewport relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          }}
        >
          <div className="ticker-track motion-reduce:px-5">
            <TickerHalf />
            <TickerHalf duplicate />
          </div>
        </div>
      </div>
    </div>
  );
}
