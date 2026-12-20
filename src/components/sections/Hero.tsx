import { Container } from "@/components/ui/Container";
import { CubeVisual } from "@/components/hero/CubeVisual";
import { HeroBackdrop, HeroLowerBoundary } from "@/components/hero/HeroBackdrop";
import { HeroContent, ScrollCue } from "@/components/hero/HeroContent";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col justify-between overflow-hidden bg-[#05030B] pt-16 lg:min-h-dvh"
    >
      {/* Distinctive obsidian-violet cinematic stage environment */}
      <HeroBackdrop />

      {/* Slim, subtle verified announcements ticker right beneath the navbar */}
      <AnnouncementTicker />

      {/* Main two-column stage */}
      <div className="flex flex-1 items-center pb-8 pt-6 sm:pb-10 sm:pt-8 lg:pb-6 lg:pt-6">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-14">
          {/* Mobile: cube first as visual anchor; Desktop: intentional illuminated centrepiece */}
          <div className="relative order-1 lg:order-2">
            {/* Subtle architectural halo & stage spotlight framing the 3D cube */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-90"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgb(89 49 138 / 0.36) 0%, rgb(183 139 80 / 0.12) 38%, transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6%] -z-10 hidden rounded-full border border-gold/[0.12] lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14%] -z-10 hidden rounded-full border border-dashed border-purple-royal/25 lg:block"
            />

            <CubeVisual />

            {/* Soft warm-violet floor reflection grounding the cube on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none mx-auto -mt-3 hidden h-6 w-3/5 rounded-full blur-xl lg:block"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, rgb(183 139 80 / 0.24), rgb(89 49 138 / 0.16) 55%, transparent 80%)",
              }}
            />
          </div>

          <HeroContent />
        </Container>
      </div>

      {/* Subtle Scroll to Explore cue anchored cleanly above the sculpted edge */}
      <Container className="relative z-10 flex justify-start pb-1 pt-2">
        <ScrollCue />
      </Container>

      {/* Broad, shallow asymmetric sculpted lower boundary */}
      <HeroLowerBoundary />
    </section>
  );
}
