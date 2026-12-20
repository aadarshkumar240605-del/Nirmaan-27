/** Round 1: a digital submission — document with a play (video) badge. */
export function DocumentSymbol({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5h17l9 9v21a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
      <path d="M29 5v9h9" />
      <path d="M15 21h12M15 27h8" />
      <path d="M31 32.5v7l6-3.5-6-3.5Z" fill="currentColor" />
    </svg>
  );
}

/** Round 2: presentation & recognition — trophy in front of a stage screen. */
export function TrophySymbol({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 7h18v10a9 9 0 0 1-18 0V7Z" />
      <path d="M15 11H8v3a6 6 0 0 0 7 6M33 11h7v3a6 6 0 0 1-7 6" />
      <path d="M24 26v7M17 41h14M19 41v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" />
      <path d="m24 11 1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L24 11Z" fill="currentColor" strokeWidth="1" />
    </svg>
  );
}
