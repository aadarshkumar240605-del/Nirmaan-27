import { PartnersMarquee } from "@/components/layout/PartnersMarquee";
import { SignatureFooter } from "@/components/layout/SignatureFooter";

/**
 * Restrained curved architectural boundary separating the main midnight page (#090711)
 * from the deeper obsidian-violet unified footer (#05030B), traced with a subtle gold-violet edge highlight.
 */
function FooterBoundary() {
  return (
    <div aria-hidden="true" className="relative -mb-px w-full bg-midnight leading-none">
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        fill="none"
        className="block h-8 w-full sm:h-11 lg:h-14"
      >
        <defs>
          <linearGradient id="footer-arc-stroke" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#59318A" stopOpacity="0.15" />
            <stop offset="28%" stopColor="#8A52DC" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#F3B58E" stopOpacity="0.72" />
            <stop offset="72%" stopColor="#8A52DC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#59318A" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M0 56V44Q720 -12 1440 44V56Z" fill="#05030B" />
        <path
          d="M0 44Q720 -12 1440 44"
          stroke="url(#footer-arc-stroke)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-x-clip bg-[#05030B]">
      {/* Subtle curved architectural transition from the main website */}
      <FooterBoundary />

      {/* Unified ambient violet crown illumination across the closing chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 -z-10 h-80"
        style={{
          background:
            "radial-gradient(56rem 18rem at 50% 0%, rgb(89 49 138 / 0.26), rgb(33 17 60 / 0.18) 50%, transparent 78%)",
        }}
      />

      {/* Footer Part 1 — Prominent OUR PARTNERS + continuous news-style sponsor ticker */}
      <PartnersMarquee />

      {/* Footer Part 2 — Signature NIRMAAN editorial footer */}
      <SignatureFooter />
    </footer>
  );
}
