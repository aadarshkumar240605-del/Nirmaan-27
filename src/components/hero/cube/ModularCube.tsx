"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  buildCubeModules,
  clamp01,
  easeInOutCubic,
  easeInOutQuart,
  easeOutExpo,
  easeOutQuint,
  TIMING,
  type CubeModuleSpec,
  type QualityPreset,
} from "./cubeConfig";
import { useCubeAssets } from "./useCubeAssets";
import { EnergyCore } from "./EnergyCore";
import { AmbientParticles } from "./AmbientParticles";

export interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export type CubeOpenState = "closed" | "opening" | "open" | "closing";

interface ModularCubeProps {
  quality: QualityPreset;
  isMobile: boolean;
  isTouchDevice: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
  cubeState: CubeOpenState;
  onIntroReady: () => void;
  onTransitionComplete: (settled: "open" | "closed") => void;
}

const EXPAND_DURATION = 0.72;
const COLLAPSE_DURATION = 0.66;

interface Spring1D {
  value: number;
  velocity: number;
}

/** Critically-damped spring step — immediate, zero-overshoot, jitter-free tracking */
function stepSpring(spring: Spring1D, target: number, stiffness: number, damping: number, dt: number): number {
  const force = (target - spring.value) * stiffness;
  const accel = force - spring.velocity * damping;
  spring.velocity += accel * dt;
  spring.value += spring.velocity * dt;
  return spring.value;
}

/**
 * The signature निर्माण '27 architectural cube monolith.
 * Driven by a single external open/closed state machine (cubeState) so the 3D
 * expansion and Easter egg message are always 100% synchronised with zero race conditions.
 */
export function ModularCube({
  quality,
  isMobile,
  isTouchDevice,
  reducedMotion,
  pointerRef,
  cubeState,
  onIntroReady,
  onTransitionComplete,
}: ModularCubeProps) {
  const invalidate = useThree((s) => s.invalidate);
  const rootRef = useRef<THREE.Group>(null);
  const moduleRefs = useRef<(THREE.Group | null)[]>([]);
  const assets = useCubeAssets(quality);

  const modules = useMemo<CubeModuleSpec[]>(
    () => buildCubeModules(quality.includeEdges),
    [quality.includeEdges],
  );

  // Shared animation values consumed by EnergyCore & AmbientParticles without React re-renders
  const sharedStateRef = useRef({
    energy: reducedMotion ? 1 : 0,
    expansion: cubeState === "open" ? 1 : 0,
  });

  // Callback refs to keep latest closures without re-triggering effects
  const onIntroReadyRef = useRef(onIntroReady);
  const onTransitionCompleteRef = useRef(onTransitionComplete);
  useEffect(() => {
    onIntroReadyRef.current = onIntroReady;
    onTransitionCompleteRef.current = onTransitionComplete;
  }, [onIntroReady, onTransitionComplete]);

  // Internal choreography & spring physics state
  const animRef = useRef({
    elapsed: reducedMotion ? 10 : 0,
    introNotified: reducedMotion,
    baseYaw: 0.72,
    hoverBlend: 0,
    transitionPulse: 0,
    // Expansion transition tracking
    phase: cubeState,
    phaseTime: 0,
    expansionValue: cubeState === "open" ? 1 : 0,
    // Critically damped springs for fluid, zero-lag mouse responsiveness
    yawSpring: { value: 0, velocity: 0 } as Spring1D,
    pitchSpring: { value: 0, velocity: 0 } as Spring1D,
    rollSpring: { value: 0, velocity: 0 } as Spring1D,
    xSpring: { value: 0, velocity: 0 } as Spring1D,
    ySpring: { value: 0, velocity: 0 } as Spring1D,
    zSpring: { value: 0, velocity: 0 } as Spring1D,
  });

  // Notify intro immediately under reduced motion
  useEffect(() => {
    if (reducedMotion) {
      animRef.current.introNotified = true;
      onIntroReadyRef.current();
    }
  }, [reducedMotion]);

  // Synchronise external cubeState transitions into the animation state machine
  useEffect(() => {
    const anim = animRef.current;
    if (anim.phase === cubeState) return;

    anim.phase = cubeState;
    anim.phaseTime = 0;

    if (cubeState === "opening" || cubeState === "closing") {
      anim.transitionPulse = 1;
    }

    // Reduced-motion immediate pose update on demand frameloop
    if (reducedMotion) {
      const exp = cubeState === "open" || cubeState === "opening" ? 1 : 0;
      anim.expansionValue = exp;
      sharedStateRef.current.energy = 1 + exp * 0.45;
      sharedStateRef.current.expansion = exp;
      assets.setConduitIntensity(1.5 + exp * 1.1);

      modules.forEach((mod, i) => {
        const grp = moduleRefs.current[i];
        if (!grp) return;
        const offset = exp * mod.expandDistance;
        grp.position.set(
          mod.restPos[0] + mod.dir[0] * offset,
          mod.restPos[1] + mod.dir[1] * offset,
          mod.restPos[2] + mod.dir[2] * offset,
        );
        grp.rotation.set(
          exp * mod.expandRot[0],
          exp * mod.expandRot[1],
          exp * mod.expandRot[2],
        );
        grp.scale.setScalar(1);
      });
      invalidate();
    }
  }, [assets, cubeState, invalidate, modules, reducedMotion]);

  // Initialize deterministic transforms before first paint (zero frame-0 origin flash)
  useLayoutEffect(() => {
    if (reducedMotion) {
      sharedStateRef.current.energy = 1;
      sharedStateRef.current.expansion = 0;
      assets.setConduitIntensity(1.5);

      if (rootRef.current) {
        rootRef.current.position.set(0, 0, 0);
        rootRef.current.rotation.set(0.48, 0.74, -0.06);
      }

      modules.forEach((mod, i) => {
        const grp = moduleRefs.current[i];
        if (!grp) return;
        grp.position.set(mod.restPos[0], mod.restPos[1], mod.restPos[2]);
        grp.rotation.set(0, 0, 0);
        grp.scale.setScalar(1);
      });
      return;
    }

    modules.forEach((mod, i) => {
      const grp = moduleRefs.current[i];
      if (!grp) return;
      grp.position.set(
        mod.restPos[0] + mod.dir[0] * mod.introDistance,
        mod.restPos[1] + mod.dir[1] * mod.introDistance,
        mod.restPos[2] + mod.dir[2] * mod.introDistance,
      );
      grp.rotation.set(mod.introRot[0], mod.introRot[1], mod.introRot[2]);
      grp.scale.setScalar(0.08);
    });
  }, [assets, modules, reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    // Clamp dt to 33ms so spring physics remain rock-solid even after tab switch
    const dt = Math.min(delta, 0.033);
    const anim = animRef.current;
    anim.elapsed += dt;
    const t = anim.elapsed;

    // Unlock interactive click/tap cleanly once initial intro assembly nears completion
    if (!anim.introNotified && t >= 1.35) {
      anim.introNotified = true;
      onIntroReadyRef.current();
    }

    // 1. Core energy ignition + subtle lock-in flash as outer pieces seat
    const coreT = clamp01((t - TIMING.coreStart) / TIMING.coreDuration);
    const baseEnergy = easeInOutCubic(coreT);
    const lockFlash = Math.exp(-Math.pow((t - 2.02) / 0.24, 2)) * 0.35;

    // 2. Deterministic open/close expansion state machine (single source of truth)
    if (anim.phase === "opening") {
      anim.phaseTime += dt;
      const p = clamp01(anim.phaseTime / EXPAND_DURATION);
      anim.expansionValue = easeOutExpo(p);
      if (p >= 1) {
        anim.expansionValue = 1;
        anim.phase = "open";
        anim.phaseTime = 0;
        onTransitionCompleteRef.current("open");
      }
    } else if (anim.phase === "open") {
      anim.phaseTime += dt;
      // Gentle suspended breathing while open
      anim.expansionValue = 1 + Math.sin(anim.phaseTime * 2.2) * 0.022;
    } else if (anim.phase === "closing") {
      anim.phaseTime += dt;
      const p = clamp01(anim.phaseTime / COLLAPSE_DURATION);
      anim.expansionValue = 1 - easeInOutQuart(p);
      if (p >= 1) {
        anim.expansionValue = 0;
        anim.phase = "closed";
        anim.phaseTime = 0;
        onTransitionCompleteRef.current("closed");
      }
    } else {
      anim.expansionValue = 0;
    }

    const exp = Math.max(0, anim.expansionValue);
    const reassembleFlash =
      anim.phase === "closing" && anim.phaseTime > COLLAPSE_DURATION * 0.75
        ? Math.sin(((anim.phaseTime - COLLAPSE_DURATION * 0.75) / (COLLAPSE_DURATION * 0.25)) * Math.PI) * 0.28
        : 0;

    anim.transitionPulse = THREE.MathUtils.damp(anim.transitionPulse, 0, 3.6, dt);

    const totalEnergy = baseEnergy + lockFlash + exp * 0.5 + reassembleFlash + anim.transitionPulse * 0.45;
    sharedStateRef.current.energy = totalEnergy;
    sharedStateRef.current.expansion = exp;

    // Sync the 6 face medallion energy conduits with the core
    assets.setConduitIntensity(totalEnergy * (1.45 + exp * 0.95));

    // 3. Fluid, spring-driven mouse tracking + seamless return on mouse leave
    const ptr = pointerRef.current;
    const isHovering = ptr.active && !isTouchDevice;

    anim.hoverBlend = THREE.MathUtils.damp(anim.hoverBlend, isHovering ? 1 : 0, isHovering ? 7.5 : 3.2, dt);

    // Calm autonomous spin while hovering so cursor orientation feels immediate & stable (no drift fighting cursor)
    const idleRotSpeed = 0.21 - Math.min(exp, 1) * 0.06;
    const rotSpeed = idleRotSpeed * (1 - anim.hoverBlend * 0.88);
    anim.baseYaw += dt * rotSpeed;

    // Critically-damped spring tuning: snappy & fluid on hover, velvety smooth return on leave
    const stiffness = isHovering ? 135 : 52;
    const damping = isHovering ? 22 : 14.5;

    const targetYaw = isHovering ? ptr.x * 0.76 : 0;
    const targetPitch = isHovering ? ptr.y * 0.54 : 0;
    const targetRoll = isHovering ? -ptr.x * 0.11 - ptr.x * ptr.y * 0.08 : 0;
    const targetX = isHovering ? ptr.x * 0.24 : 0;
    const targetY = isHovering ? -ptr.y * 0.19 : 0;
    const targetZ = isHovering ? 0.24 : 0;

    const pYaw = stepSpring(anim.yawSpring, targetYaw, stiffness, damping, dt);
    const pPitch = stepSpring(anim.pitchSpring, targetPitch, stiffness, damping, dt);
    const pRoll = stepSpring(anim.rollSpring, targetRoll, stiffness, damping, dt);
    const pX = stepSpring(anim.xSpring, targetX, stiffness, damping, dt);
    const pY = stepSpring(anim.ySpring, targetY, stiffness, damping, dt);
    const pZ = stepSpring(anim.zSpring, targetZ, isHovering ? 90 : 45, isHovering ? 18 : 13.5, dt);

    if (rootRef.current) {
      const introWhole = easeOutQuint(clamp01(t / 1.9));
      const idleScale = 1 - anim.hoverBlend * 0.65;
      const floatY = Math.sin(t * 0.85) * 0.05 * introWhole * idleScale;

      rootRef.current.position.set(
        pX * introWhole,
        floatY + pY * introWhole,
        pZ * introWhole,
      );

      const basePitch = 0.46 + Math.sin(t * 0.36) * 0.065 * idleScale;
      const baseRoll = -0.06 + Math.cos(t * 0.28) * 0.035 * idleScale;

      rootRef.current.rotation.set(
        basePitch + pPitch,
        anim.baseYaw + pYaw,
        baseRoll + pRoll,
      );
    }

    // 4. Update each architectural module cleanly along its deterministic vector
    for (let i = 0; i < modules.length; i++) {
      const grp = moduleRefs.current[i];
      if (!grp) continue;
      const mod = modules[i];

      const localIntro = easeOutQuint(clamp01((t - mod.introDelay) / TIMING.introDuration));
      const invIntro = 1 - localIntro;

      const radialOffset = invIntro * mod.introDistance + exp * mod.expandDistance;

      grp.position.set(
        mod.restPos[0] + mod.dir[0] * radialOffset,
        mod.restPos[1] + mod.dir[1] * radialOffset,
        mod.restPos[2] + mod.dir[2] * radialOffset,
      );

      grp.rotation.set(
        invIntro * mod.introRot[0] + exp * mod.expandRot[0],
        invIntro * mod.introRot[1] + exp * mod.expandRot[1],
        invIntro * mod.introRot[2] + exp * mod.expandRot[2],
      );

      const scale = 0.08 + localIntro * 0.92;
      grp.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <group ref={rootRef} rotation={[0.48, 0.72, -0.06]}>
        {/* Central golden energy core */}
        <EnergyCore stateRef={sharedStateRef} reducedMotion={reducedMotion} isMobile={isMobile} />

        {/* Architectural interconnected metallic modules */}
        {modules.map((mod, idx) => {
          const [gx, gy, gz] = mod.grid;

          if (mod.role === "corner") {
            const capOffset = quality.includeEdges ? 0.215 : 0.235;
            return (
              <group
                key={mod.id}
                ref={(el) => {
                  moduleRefs.current[idx] = el;
                }}
              >
                <mesh geometry={assets.geometries.cornerBody} material={assets.materials.purpleArmor} />
                {quality.includeInlays && (
                  <mesh
                    position={[gx * capOffset, gy * capOffset, gz * capOffset]}
                    geometry={assets.geometries.cornerCap}
                    material={assets.materials.antiqueGold}
                  />
                )}
              </group>
            );
          }

          if (mod.role === "face") {
            const bodyGeo =
              mod.primaryAxis === 0
                ? assets.geometries.faceBodyX
                : mod.primaryAxis === 1
                  ? assets.geometries.faceBodyY
                  : assets.geometries.faceBodyZ;
            const frameGeo =
              mod.primaryAxis === 0
                ? assets.geometries.faceFrameX
                : mod.primaryAxis === 1
                  ? assets.geometries.faceFrameY
                  : assets.geometries.faceFrameZ;

            const frameOffset = 0.24;
            const conduitOffset = 0.21;

            return (
              <group
                key={mod.id}
                ref={(el) => {
                  moduleRefs.current[idx] = el;
                }}
              >
                <mesh geometry={bodyGeo} material={assets.materials.violetFace} />
                {quality.includeInlays && (
                  <>
                    <mesh
                      position={[gx * frameOffset, gy * frameOffset, gz * frameOffset]}
                      geometry={frameGeo}
                      material={assets.materials.antiqueGold}
                    />
                    <mesh
                      position={[gx * conduitOffset, gy * conduitOffset, gz * conduitOffset]}
                      geometry={assets.geometries.faceConduit}
                      material={assets.materials.conduitGlow}
                    />
                  </>
                )}
              </group>
            );
          }

          const edgeGeo =
            mod.primaryAxis === 0
              ? assets.geometries.edgeStrutX
              : mod.primaryAxis === 1
                ? assets.geometries.edgeStrutY
                : assets.geometries.edgeStrutZ;

          return (
            <group
              key={mod.id}
              ref={(el) => {
                moduleRefs.current[idx] = el;
              }}
            >
              <mesh geometry={edgeGeo} material={assets.materials.antiqueGold} />
            </group>
          );
        })}
      </group>

      {/* Restrained golden orbital particles & precision framing ring */}
      <AmbientParticles
        quality={quality}
        reducedMotion={reducedMotion}
        isTouchDevice={isTouchDevice}
        pointerRef={pointerRef}
        stateRef={sharedStateRef}
      />
    </group>
  );
}
