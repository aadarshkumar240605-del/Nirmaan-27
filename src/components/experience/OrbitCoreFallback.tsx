/**
 * Graceful static SVG representation of the central Innovation Orbit sculpture.
 * Shown during SSR/lazy-load or if WebGL is unavailable.
 */
export function OrbitCoreFallback() {
  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" className="size-full">
      <defs>
        <radialGradient id="oc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3B58E" stopOpacity="0.65" />
          <stop offset="0.45" stopColor="#59318A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#090711" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="oc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3B58E" />
          <stop offset="1" stopColor="#B78B50" />
        </linearGradient>
        <linearGradient id="oc-facet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#59318A" />
          <stop offset="1" stopColor="#21113C" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="96" fill="url(#oc-glow)" />

      {/* Outer astrolabe rings */}
      <ellipse
        cx="110"
        cy="110"
        rx="82"
        ry="34"
        stroke="url(#oc-gold)"
        strokeWidth="1.4"
        strokeOpacity="0.7"
        transform="rotate(-24 110 110)"
      />
      <ellipse
        cx="110"
        cy="110"
        rx="72"
        ry="30"
        stroke="#B78B50"
        strokeWidth="1.1"
        strokeOpacity="0.45"
        transform="rotate(34 110 110)"
      />

      {/* Faceted purple-and-gold innovation prism */}
      <polygon points="110,56 154,110 110,164 66,110" fill="url(#oc-facet)" stroke="url(#oc-gold)" strokeWidth="1.6" />
      <polygon points="110,56 132,110 110,164 88,110" fill="#3A1E66" fillOpacity="0.65" stroke="#F3B58E" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="66" y1="110" x2="154" y2="110" stroke="#F3B58E" strokeOpacity="0.4" strokeWidth="1" />

      {/* Warm golden inner core */}
      <polygon points="110,94 122,110 110,126 98,110" fill="#F3B58E" />
    </svg>
  );
}
