"use client";

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { QUALITY } from "./cubeConfig";
import { CubeLighting } from "./CubeLighting";
import { ModularCube, type CubeOpenState, type PointerState } from "./ModularCube";

interface CubeSceneProps {
  isMobile: boolean;
  isTouchDevice: boolean;
  reducedMotion: boolean;
  isVisible: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
  cubeState: CubeOpenState;
  onIntroReady: () => void;
  onTransitionComplete: (settled: "open" | "closed") => void;
  onContextLost: () => void;
  onReady: () => void;
}

/**
 * Ensures demand-rendered frames (reduced-motion mode) invalidate cleanly once
 * the procedural studio Environment finishes baking its first frame.
 */
function SceneLifecycle({
  reducedMotion,
  onReady,
}: {
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    onReady();
    if (!reducedMotion) return;

    const raf = requestAnimationFrame(() => invalidate());
    const timer = window.setTimeout(() => invalidate(), 120);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [invalidate, onReady, reducedMotion]);

  return null;
}

export default function CubeScene({
  isMobile,
  isTouchDevice,
  reducedMotion,
  isVisible,
  pointerRef,
  cubeState,
  onIntroReady,
  onTransitionComplete,
  onContextLost,
  onReady,
}: CubeSceneProps) {
  const quality = isMobile ? QUALITY.mobile : QUALITY.desktop;
  const frameloop = reducedMotion || !isVisible ? "demand" : "always";

  return (
    <Canvas
      dpr={quality.dpr}
      frameloop={frameloop}
      camera={{ position: [0, 0.1, 6.7], fov: 36, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: isMobile ? "low-power" : "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost();
        };
        canvas.addEventListener("webglcontextlost", handleLost, false);
      }}
      className="size-full touch-manipulation"
    >
      <SceneLifecycle reducedMotion={reducedMotion} onReady={onReady} />
      <CubeLighting
        envResolution={quality.envResolution}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        isTouchDevice={isTouchDevice}
      />
      <ModularCube
        quality={quality}
        isMobile={isMobile}
        isTouchDevice={isTouchDevice}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
        cubeState={cubeState}
        onIntroReady={onIntroReady}
        onTransitionComplete={onTransitionComplete}
      />
    </Canvas>
  );
}
