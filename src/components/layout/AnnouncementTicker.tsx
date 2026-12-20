import { announcements } from "@/lib/content";

function AnnouncementHalf({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center ${
        duplicate
          ? "motion-reduce:hidden"
          : "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-1 motion-reduce:px-4"
      }`}
    >
      {announcements.map((msg, idx) => (
        <div key={`${duplicate ? "d" : "a"}-${idx}`} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap font-heading text-[0.68rem] font-medium tracking-[0.14em] text-ivory/80 sm:text-xs">
            {msg}
          </span>
          <span
            aria-hidden="true"
            className="mx-5 size-1 shrink-0 rotate-45 bg-gold/75 motion-reduce:hidden sm:mx-7"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Slim, restrained continuous horizontal announcement ticker.
 * Uses only verified event details, pauses smoothly on hover/focus,
 * and falls back to a static concise strip under prefers-reduced-motion.
 */
export function AnnouncementTicker() {
  return (
    <div
      role="region"
      aria-label="Event announcements"
      className="relative z-10 w-full border-y border-gold/15 bg-[#0A0614]/80 py-2 backdrop-blur-sm"
    >
      <div
        className="ticker-viewport relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div className="announcement-track">
          <AnnouncementHalf />
          <AnnouncementHalf duplicate />
        </div>
      </div>
    </div>
  );
}
