export type PodiumTier = "gold" | "silver" | "bronze";

const PALETTES: Record<
  PodiumTier,
  {
    light: string;
    mid: string;
    deep: string;
    rim: string;
    core: string;
    glow: string;
  }
> = {
  gold: {
    light: "#FCE4CA",
    mid: "#F3B58E",
    deep: "#9A6E38",
    rim: "#FFEBD6",
    core: "#F8F6FA",
    glow: "rgba(243, 181, 142, 0.55)",
  },
  silver: {
    light: "#ECE8F6",
    mid: "#AEA4C9",
    deep: "#4E3D73",
    rim: "#F8F6FA",
    core: "#E4DDF5",
    glow: "rgba(174, 164, 201, 0.42)",
  },
  bronze: {
    light: "#F0C5A2",
    mid: "#B78B50",
    deep: "#6D4629",
    rim: "#F3B58E",
    core: "#FCE4CA",
    glow: "rgba(183, 139, 80, 0.42)",
  },
};

/**
 * Faceted metallic trophy emblem tailored to the NIRMAAN geometric identity.
 * Uses tier-specific metallic gradients (antique gold, silver-violet, bronze-gold).
 */
export function TrophyEmblem({ tier, className = "" }: { tier: PodiumTier; className?: string }) {
  const p = PALETTES[tier];
  const id = `trophy-${tier}`;

  return (
    <svg viewBox="0 0 84 84" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}-body`} x1="18" y1="14" x2="66" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="48%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
        <linearGradient id={`${id}-facet`} x1="42" y1="18" x2="62" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.rim} stopOpacity="0.55" />
          <stop offset="100%" stopColor={p.deep} stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id={`${id}-halo`} cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor={p.glow} />
          <stop offset="100%" stopColor="rgba(9, 7, 17, 0)" />
        </radialGradient>
      </defs>

      {/* Soft metallic aura */}
      <circle cx="42" cy="36" r="34" fill={`url(#${id}-halo)`} />

      {/* Floating crown prism (subtle nod to the hero cube identity) */}
      <path
        d="M42 7 49 12 42 17 35 12Z"
        fill={p.light}
        stroke={p.rim}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d="M42 17v4" stroke={p.rim} strokeOpacity="0.55" strokeWidth="1" />

      {/* Sculpted cup handles */}
      <path
        d="M25 26h-7c0 10 4 16 11 18M59 26h7c0 10-4 16-11 18"
        stroke={`url(#${id}-body)`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Faceted chalice body */}
      <path
        d="M24 22h36l-4.5 20.5c-1.7 7.6-7.4 12.5-13.5 12.5s-11.8-4.9-13.5-12.5L24 22Z"
        fill={`url(#${id}-body)`}
        stroke={p.rim}
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Internal geometric specular facet */}
      <path d="M42 22h18l-4.5 20.5c-1.7 7.6-7.4 12.5-13.5 12.5V22Z" fill={`url(#${id}-facet)`} />

      {/* Center metallic diamond */}
      <path d="M42 30 47.5 36.5 42 43 36.5 36.5Z" fill={p.core} fillOpacity="0.88" />

      {/* Stem & stepped architectural pedestal */}
      <path d="M42 55v10" stroke={`url(#${id}-body)`} strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M31 66h22l3 5H28l3-5Z"
        fill={`url(#${id}-body)`}
        stroke={p.rim}
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="24" y="72" width="36" height="4" rx="2" fill={p.deep} stroke={p.mid} strokeWidth="0.9" />
    </svg>
  );
}
