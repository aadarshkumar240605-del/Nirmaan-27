export const colors = {
  midnight: "#090711",
  violetDeep: "#21113C",
  purpleRoyal: "#59318A",
  gold: "#B78B50",
  peach: "#F3B58E",
  ivory: "#F8F6FA",
} as const;

/** Shared animation conventions */
export const motionTokens = {
  duration: { fast: 0.2, base: 0.6, slow: 1 },
  ease: [0.16, 1, 0.3, 1] as const,
  stagger: 0.08,
  offset: 24,
} as const;

/** Shared spacing conventions (Tailwind classes) */
export const spacing = {
  section: "py-20 sm:py-24 lg:py-32",
  container: "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12",
} as const;
