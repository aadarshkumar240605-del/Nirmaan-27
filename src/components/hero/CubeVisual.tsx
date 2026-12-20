"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { StaticCubeFallback } from "./cube/StaticCubeFallback";
import type { CubeOpenState, PointerState } from "./cube/ModularCube";

const EASTER_EGG_MESSAGE = "Imagine. Innovate. Build. Welcome to NIRMAAN ’27.";

const CubeScene = dynamic(() => import("./cube/CubeScene"), {
  ssr: false,
});

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
  onError?: () => void;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;
function getWebGLSupportSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};
const getServerFalse = () => false;

const MOBILE_QUALITY_QUERY = "(max-width: 767px), (pointer: coarse)";
function subscribeMobileQuality(callback: () => void) {
  const mq = window.matchMedia(MOBILE_QUALITY_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getMobileQualitySnapshot(): boolean {
  return window.matchMedia(MOBILE_QUALITY_QUERY).matches;
}

const COARSE_POINTER_QUERY = "(pointer: coarse)";
function subscribeCoarsePointer(callback: () => void) {
  const mq = window.matchMedia(COARSE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getCoarsePointerSnapshot(): boolean {
  return window.matchMedia(COARSE_POINTER_QUERY).matches;
}

/**
 * Signature 3D visual identity for निर्माण '27.
 * Owns one single source of truth (cubeState) synchronising the 3D exploded/assembled
 * monolith with the Easter egg message, eliminating timing races and stuck states.
 */
export function CubeVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, active: false });
  const introReadyRef = useRef(false);

  const reducedMotion = useReducedMotion() ?? false;
  const webGLSupported = useSyncExternalStore(emptySubscribe, getWebGLSupportSnapshot, getServerFalse);
  const isMobile = useSyncExternalStore(subscribeMobileQuality, getMobileQualitySnapshot, getServerFalse);
  const isTouchDevice = useSyncExternalStore(subscribeCoarsePointer, getCoarsePointerSnapshot, getServerFalse);

  const [contextFailed, setContextFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [cubeState, setCubeState] = useState<CubeOpenState>("closed");

  const canUseWebGL = webGLSupported && !contextFailed;
  const isOpenOrOpening = cubeState === "opening" || cubeState === "open";
  const isTransitioning = cubeState === "opening" || cubeState === "closing";

  // Pause 3D rendering automatically when scrolled out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset hover smoothly if the browser window loses focus while hovering
  useEffect(() => {
    const resetPointer = () => {
      pointerRef.current.active = false;
    };
    window.addEventListener("blur", resetPointer);
    return () => window.removeEventListener("blur", resetPointer);
  }, []);

  // Safety guard: if off-screen pausing interrupts a transition, settle cleanly so state never sticks
  useEffect(() => {
    if (cubeState !== "opening" && cubeState !== "closing") return;
    const target: "open" | "closed" = cubeState === "opening" ? "open" : "closed";
    const timer = window.setTimeout(() => {
      setCubeState((prev) => (prev === cubeState ? target : prev));
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [cubeState]);

  const updatePointerFromEvent = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || isTouchDevice || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    let nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    let ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    // Soft radial clamp keeps diagonal corners smooth and controlled without sudden jumps
    const dist = Math.hypot(nx, ny);
    if (dist > 1) {
      nx /= dist;
      ny /= dist;
    }

    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;
  }, [isTouchDevice, reducedMotion]);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  const handleIntroReady = useCallback(() => {
    introReadyRef.current = true;
  }, []);

  const handleTransitionComplete = useCallback((settled: "open" | "closed") => {
    setCubeState((prev) => {
      if (settled === "open" && prev === "opening") return "open";
      if (settled === "closed" && prev === "closing") return "closed";
      return prev;
    });
  }, []);

  const handleToggleCube = useCallback(() => {
    // Prevent accidental mid-animation triggers or clicks before initial intro finishes
    if (isTransitioning) return;
    if (canUseWebGL && !reducedMotion && !introReadyRef.current) return;

    setCubeState((prev) => {
      if (prev === "opening" || prev === "closing") return prev;
      if (reducedMotion || !canUseWebGL) {
        return prev === "open" ? "closed" : "open";
      }
      return prev === "open" ? "closing" : "opening";
    });
  }, [canUseWebGL, isTransitioning, reducedMotion]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleToggleCube();
      }
    },
    [handleToggleCube],
  );

  const handleContextLost = useCallback(() => {
    setContextFailed(true);
    setSceneReady(false);
    setCubeState("closed");
  }, []);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-expanded={isOpenOrOpening}
      aria-label={
        isOpenOrOpening
          ? "NIRMAAN 3D cube is open. Activate to close."
          : "Interactive 3D metallic purple and gold geometric cube, the NIRMAAN emblem. Activate to open."
      }
      onPointerEnter={updatePointerFromEvent}
      onPointerMove={updatePointerFromEvent}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onClick={handleToggleCube}
      onKeyDown={handleKeyDown}
      className="group relative mx-auto aspect-square w-full max-w-[17rem] cursor-pointer select-none rounded-3xl focus-visible:outline-peach xs:max-w-[21rem] sm:max-w-[26rem] lg:max-w-none"
    >
      {/* Subtle atmospheric royal-purple & antique-gold ambient glow synchronised with open state */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[8%] rounded-full bg-purple-royal/40 blur-3xl transition-all duration-500 ${
          isOpenOrOpening ? "scale-105 opacity-100" : "group-hover:opacity-90"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[28%] rounded-full blur-3xl transition-all duration-500 ${
          isOpenOrOpening ? "scale-120 bg-peach/35" : "bg-gold/25 group-hover:scale-105"
        }`}
      />

      {/* Graceful static fallback visible during SSR/lazy-load or if WebGL is unavailable */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          sceneReady && canUseWebGL ? "opacity-0" : "opacity-100"
        }`}
      >
        <StaticCubeFallback />
      </div>

      {/* Lazy-loaded cinematic Three.js / React Three Fiber 3D experience */}
      {canUseWebGL && (
        <div
          className={`relative size-full transition-opacity duration-700 ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <CanvasErrorBoundary fallback={null} onError={handleContextLost}>
            <CubeScene
              isMobile={isMobile}
              isTouchDevice={isTouchDevice}
              reducedMotion={reducedMotion}
              isVisible={isVisible}
              pointerRef={pointerRef}
              cubeState={cubeState}
              onIntroReady={handleIntroReady}
              onTransitionComplete={handleTransitionComplete}
              onContextLost={handleContextLost}
              onReady={handleReady}
            />
          </CanvasErrorBoundary>
        </div>
      )}

      {/* Synchronised Easter egg message: appears when cube opens, disappears immediately on close */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute inset-x-2 bottom-1 z-20 flex justify-center sm:bottom-3"
      >
        <AnimatePresence>
          {isOpenOrOpening && (
            <motion.p
              key="cube-easter-egg"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0, transition: { duration: 0.08 } }
                  : { opacity: 0, y: 4, scale: 0.98, transition: { duration: 0.14, ease: "easeOut" } }
              }
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 rounded-full border border-gold/55 bg-[#090711]/92 px-4 py-2 text-center font-heading text-[0.7rem] font-medium tracking-wide text-peach shadow-[0_8px_32px_-8px_rgb(183_139_80/0.6)] backdrop-blur-md sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rotate-45 bg-gold shadow-[0_0_8px_1px_rgb(243_181_142/0.7)]"
              />
              <span>{EASTER_EGG_MESSAGE}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
