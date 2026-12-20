"use client";

import dynamic from "next/dynamic";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Boxes, TrendingUp, Trophy, Users, Workflow, type LucideIcon } from "lucide-react";
import { experience } from "@/lib/content";
import { OrbitCoreFallback } from "./OrbitCoreFallback";

const OrbitCore3D = dynamic(() => import("./OrbitCore3D"), { ssr: false });

type ExperienceItem = (typeof experience.items)[number];
type ExperienceKey = ExperienceItem["key"];

const ICONS: Record<ExperienceKey, LucideIcon> = {
  challenges: Workflow,
  building: Boxes,
  collaboration: Users,
  rewards: Trophy,
  growth: TrendingUp,
};

/**
 * Pentagonal orbital coordinates inside the 560x440 (14:11) stage.
 * Percentages match SVG viewBox 1:1 so lines connect dead-center to every node.
 */
const STAGE_W = 560;
const STAGE_H = 440;
const CX = STAGE_W / 2;
const CY = STAGE_H / 2;

const NODE_COORDS = experience.items.map((_, i) => {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  const xPct = 50 + Math.cos(angle) * 30.5;
  const yPct = 50 + Math.sin(angle) * 35.5;
  return {
    angle,
    xPct,
    yPct,
    svgX: (xPct / 100) * STAGE_W,
    svgY: (yPct / 100) * STAGE_H,
    labelAbove: i === 0,
  };
});

/** Deterministic subtle gold dust particles placed along the orbital halo */
const ORBIT_PARTICLES = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 + 0.35;
  const ring = i % 2 === 0 ? 1 : 0.72;
  return {
    x: CX + Math.cos(a) * 172 * ring,
    y: CY + Math.sin(a) * 156 * ring,
    r: i % 3 === 0 ? 2 : 1.35,
    delay: i * 0.45,
    duration: 3.4 + (i % 3) * 0.9,
  };
});

class CoreErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

let cachedWebGL: boolean | null = null;
function getWebGLSnapshot(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const c = document.createElement("canvas");
    cachedWebGL = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

const emptySub = () => () => {};
const serverFalse = () => false;
const MOBILE_MQ = "(max-width: 767px), (pointer: coarse)";
function subMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_MQ);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getMobileSnapshot() {
  return window.matchMedia(MOBILE_MQ).matches;
}

export function InnovationOrbit() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const webGLSupported = useSyncExternalStore(emptySub, getWebGLSnapshot, serverFalse);
  const isMobile = useSyncExternalStore(subMobile, getMobileSnapshot, serverFalse);

  const [activeIndex, setActiveIndex] = useState(0);
  const [contextFailed, setContextFailed] = useState(false);
  const [coreReady, setCoreReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const canUseWebGL = webGLSupported && !contextFailed;
  const active = experience.items[activeIndex];
  const activeCoord = NODE_COORDS[activeIndex];

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsVisible(entries[0].isIntersecting);
      },
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCoreReady = useCallback(() => setCoreReady(true), []);
  const handleContextLost = useCallback(() => {
    setContextFailed(true);
    setCoreReady(false);
  }, []);

  const handleOrbitKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % experience.items.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + experience.items.length) % experience.items.length);
    }
  }, []);

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10 xl:gap-14">
      {/* Orbital constellation + central 3D visual */}
      <div
        ref={stageRef}
        onKeyDown={handleOrbitKeyDown}
        className="relative mx-auto aspect-[14/11] w-full max-w-[21.5rem] sm:max-w-[31rem] lg:max-w-[35rem]"
      >
        {/* Subtle atmospheric violet & gold glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[22%] rounded-full bg-purple-royal/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[36%] rounded-full bg-gold/20 blur-2xl"
        />

        {/* Connecting lines, orbital tracks & restrained golden particles */}
        <svg
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <defs>
            <linearGradient id="orbit-beam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3B58E" />
              <stop offset="100%" stopColor="#B78B50" />
            </linearGradient>
          </defs>

          {/* Outer & inner delicate orbital rings */}
          <ellipse
            cx={CX}
            cy={CY}
            rx="171"
            ry="156"
            stroke="#B78B50"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="116"
            ry="106"
            stroke="#8A52DC"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Subtle golden orbital particles */}
          {ORBIT_PARTICLES.map((p, idx) => (
            <motion.circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={p.r}
              fill="#F3B58E"
              initial={{ opacity: reducedMotion ? 0.45 : 0.15 }}
              animate={reducedMotion ? undefined : { opacity: [0.15, 0.72, 0.15] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          {/* Five radial connections from central visual to surrounding nodes */}
          {NODE_COORDS.map((c, idx) => {
            const isActive = idx === activeIndex;
            return (
              <g key={experience.items[idx].key}>
                {isActive && (
                  <line
                    x1={CX}
                    y1={CY}
                    x2={c.svgX}
                    y2={c.svgY}
                    stroke="#F3B58E"
                    strokeOpacity="0.24"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                )}
                <line
                  x1={CX}
                  y1={CY}
                  x2={c.svgX}
                  y2={c.svgY}
                  stroke={isActive ? "url(#orbit-beam)" : "#B78B50"}
                  strokeOpacity={isActive ? 0.95 : 0.22}
                  strokeWidth={isActive ? 1.75 : 1}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </g>
            );
          })}

          {/* Subtle travelling golden signal pulse along the active connection */}
          {!reducedMotion && (
            <motion.circle
              key={`pulse-${activeIndex}`}
              r="3"
              fill="#F8F6FA"
              initial={{ cx: CX, cy: CY, opacity: 0 }}
              animate={{
                cx: [CX, activeCoord.svgX],
                cy: [CY, activeCoord.svgY],
                opacity: [0, 1, 0.85, 0],
              }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                repeatDelay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          )}
        </svg>

        {/* Central abstract 3D innovation visual */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[41%] -translate-x-1/2 -translate-y-1/2">
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              coreReady && canUseWebGL ? "opacity-0" : "opacity-100"
            }`}
          >
            <OrbitCoreFallback />
          </div>
          {canUseWebGL && (
            <div
              className={`relative size-full transition-opacity duration-700 ${
                coreReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <CoreErrorBoundary onError={handleContextLost}>
                <OrbitCore3D
                  activeIndex={activeIndex}
                  activeAngle={activeCoord.angle}
                  reducedMotion={reducedMotion}
                  isMobile={isMobile}
                  isVisible={isVisible}
                  onReady={handleCoreReady}
                  onContextLost={handleContextLost}
                />
              </CoreErrorBoundary>
            </div>
          )}
        </div>

        {/* Five interactive experience nodes */}
        {experience.items.map((item, idx) => {
          const Icon = ICONS[item.key];
          const coord = NODE_COORDS[idx];
          const isActive = idx === activeIndex;

          return (
            <button
              key={item.key}
              type="button"
              aria-pressed={isActive}
              aria-label={`${item.num} ${item.title}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              style={{ left: `${coord.xPct}%`, top: `${coord.yPct}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-peach"
            >
              <span
                className={`relative grid size-11 place-items-center rounded-full border transition-all duration-300 sm:size-12 ${
                  isActive
                    ? "scale-110 border-peach bg-gradient-to-br from-violet-deep via-purple-royal/80 to-midnight text-peach shadow-[0_0_24px_-2px_rgb(243_181_142/0.55)]"
                    : "border-gold/35 bg-midnight/90 text-ivory/75 hover:border-gold/80 hover:text-peach"
                }`}
              >
                <Icon aria-hidden="true" className="size-[1.15rem] sm:size-5" strokeWidth={1.8} />
                <span
                  className={`absolute -right-1 -top-1 grid size-5 place-items-center rounded-full border font-heading text-[0.58rem] font-bold transition-colors ${
                    isActive
                      ? "border-peach bg-gold text-midnight"
                      : "border-gold/40 bg-midnight text-gold"
                  }`}
                >
                  {item.num}
                </span>
              </span>

              {/* Crisp orbital label on sm+ screens; hidden on narrow mobile to avoid overlap */}
              <span
                className={`pointer-events-none absolute left-1/2 hidden w-max max-w-[9.5rem] -translate-x-1/2 text-center font-heading text-[0.72rem] font-semibold leading-tight tracking-wide transition-colors duration-300 sm:block ${
                  coord.labelAbove ? "bottom-full mb-2" : "top-full mt-2"
                } ${isActive ? "text-peach" : "text-ivory/65 group-hover:text-ivory/90"}`}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Nearby editorial information area & quick explorer */}
      <div className="flex flex-col">
        <div
          aria-live="polite"
          className="relative min-h-[9.5rem] border-l border-gold/30 pl-5 sm:min-h-[10rem] sm:pl-6"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-1.5 size-1.5 rounded-full bg-peach shadow-[0_0_10px_2px_rgb(243_181_142/0.7)]"
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.key}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2.5 text-[0.7rem]">
                <span className="font-heading font-semibold tracking-[0.26em] text-gold">
                  {active.num}
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-gold/45" />
                <span className="uppercase tracking-[0.22em] text-ivory/55">{active.tag}</span>
              </div>

              <h3 className="mt-2.5 font-heading text-xl font-bold text-ivory sm:text-2xl">
                {active.title}
              </h3>

              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ivory/75 sm:text-[0.95rem]">
                {active.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop compact index rail — keeps all 5 experiences immediately discoverable */}
        <ul className="mt-6 hidden flex-col border-t border-ivory/10 pt-3 lg:flex">
          {experience.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={item.key}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                    isActive
                      ? "bg-violet-deep/65 text-ivory"
                      : "text-ivory/55 hover:bg-ivory/[0.03] hover:text-ivory/85"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`font-heading text-[0.7rem] tracking-[0.22em] ${
                        isActive ? "text-peach" : "text-gold/65"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-heading text-sm font-medium">{item.title}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-300 ${
                      isActive ? "w-6 bg-peach" : "w-2 bg-gold/30"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile & tablet touch-friendly selector pills */}
        <div className="mt-5 flex flex-wrap gap-2 lg:hidden">
          {experience.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? "border-peach/70 bg-violet-deep/80 text-peach shadow-[0_0_18px_-6px_rgb(243_181_142/0.55)]"
                    : "border-ivory/12 bg-ivory/[0.03] text-ivory/70 active:border-gold/50"
                }`}
              >
                <span className="font-heading text-[0.65rem] text-gold">{item.num}</span>
                {item.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
