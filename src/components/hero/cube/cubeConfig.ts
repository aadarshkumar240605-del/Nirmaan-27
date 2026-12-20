import { colors } from "@/lib/tokens";

export type ModuleRole = "corner" | "face" | "edge";

export interface CubeModuleSpec {
  id: string;
  role: ModuleRole;
  /** Grid coordinate in {-1, 0, 1} */
  grid: [number, number, number];
  /** Rest position in assembled state */
  restPos: [number, number, number];
  /** Normalized radial direction for intro & expansion */
  dir: [number, number, number];
  /** Distance offset during intro emergence */
  introDistance: number;
  /** Staggered start time (seconds) in intro choreography */
  introDelay: number;
  /** Initial rotation offset (radians) that settles to 0 on lock-in */
  introRot: [number, number, number];
  /** Distance offset during coordinated expansion */
  expandDistance: number;
  /** Subtle coordinated tilt (radians) during expansion */
  expandRot: [number, number, number];
  /** Axis index (0=x, 1=y, 2=z) along which an edge strut or face plate is oriented */
  primaryAxis: 0 | 1 | 2;
}

export const CUBE_PALETTE = {
  midnight: colors.midnight,
  violetDeep: colors.violetDeep,
  purpleRoyal: colors.purpleRoyal,
  purpleAnodized: "#3A1E66",
  purpleFace: "#22123F",
  gold: colors.gold,
  goldBright: "#D4A76A",
  peach: colors.peach,
  ivory: colors.ivory,
  coreEmissive: "#E69D59",
  rimViolet: "#8A4CE0",
} as const;

export const TIMING = {
  introDuration: 1.55,
  coreStart: 1.05,
  coreDuration: 1.35,
  firstAutoExpand: 5.8,
  autoExpandInterval: 15.0,
  expandInDuration: 1.05,
  expandHoldDuration: 1.55,
  expandOutDuration: 1.2,
} as const;

export const QUALITY = {
  desktop: {
    dpr: [1, 2] as [number, number],
    envResolution: 256,
    bevelSegments: 4,
    particleCount: 46,
    includeEdges: true,
    includeInlays: true,
    usePhysicalMaterial: true,
    secondaryRing: true,
  },
  mobile: {
    dpr: [1, 1.5] as [number, number],
    envResolution: 128,
    bevelSegments: 2,
    particleCount: 18,
    includeEdges: false,
    includeInlays: true,
    usePhysicalMaterial: false,
    secondaryRing: false,
  },
} as const;

export type QualityPreset = (typeof QUALITY)["desktop"] | (typeof QUALITY)["mobile"];

/** Smooth deterministic easing functions */
export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function easeOutQuint(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 5);
}

export function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeInOutQuart(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

/**
 * Generates the architectural 3x3x3 module layout (8 corners, 6 faces, 12 edges).
 * Every coordinate, delay, and motion vector is symmetric and intentional.
 */
export function buildCubeModules(includeEdges: boolean): CubeModuleSpec[] {
  const modules: CubeModuleSpec[] = [];
  const step = includeEdges ? 0.74 : 0.72;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const manhattan = Math.abs(x) + Math.abs(y) + Math.abs(z);
        if (manhattan === 0) continue; // Center houses the golden energy core

        let role: ModuleRole;
        if (manhattan === 1) role = "face";
        else if (manhattan === 2) role = "edge";
        else role = "corner";

        if (role === "edge" && !includeEdges) continue;

        const len = Math.hypot(x, y, z);
        const dx = x / len;
        const dy = y / len;
        const dz = z / len;

        // Determine primary orientation axis for faces (normal axis) and edges (axis with coord 0)
        let primaryAxis: 0 | 1 | 2 = 0;
        if (role === "face") {
          primaryAxis = x !== 0 ? 0 : y !== 0 ? 1 : 2;
        } else if (role === "edge") {
          primaryAxis = x === 0 ? 0 : y === 0 ? 1 : 2;
        }

        // Rest position: slightly inset face plates & edges for crisp architectural relief
        const radialScale = role === "corner" ? step : role === "face" ? step * 1.03 : step * 0.96;

        // Symmetrical vertical wave for graceful top-to-bottom / core-out choreography
        const verticalWave = (1 - y) * 0.06;

        const introDelay =
          role === "face"
            ? 0.06 + verticalWave
            : role === "edge"
              ? 0.24 + verticalWave
              : 0.44 + verticalWave;

        const introDistance = role === "corner" ? 2.5 : role === "edge" ? 2.1 : 1.85;
        const expandDistance = role === "corner" ? 0.44 : role === "face" ? 0.34 : 0.21;

        const introRot: [number, number, number] =
          role === "corner"
            ? [y * 0.45, x * 0.55, z * 0.35]
            : role === "edge"
              ? [z * 0.3, x * 0.3, y * 0.3]
              : [z * 0.22, x * 0.22, 0];

        const expandRot: [number, number, number] =
          role === "corner"
            ? [z * 0.16, y * 0.18, -x * 0.16]
            : role === "face"
              ? [0, 0, 0]
              : [z * 0.08, x * 0.08, y * 0.08];

        modules.push({
          id: `${role}_${x}_${y}_${z}`,
          role,
          grid: [x, y, z],
          restPos: [x * radialScale, y * radialScale, z * radialScale],
          dir: [dx, dy, dz],
          introDistance,
          introDelay,
          introRot,
          expandDistance,
          expandRot,
          primaryAxis,
        });
      }
    }
  }

  return modules;
}
