"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CUBE_PALETTE, type QualityPreset } from "./cubeConfig";
import { createRadialGlowTexture, refreshTexture } from "./useCubeAssets";
import type { PointerState } from "./ModularCube";

interface AmbientParticlesProps {
  quality: QualityPreset;
  reducedMotion: boolean;
  isTouchDevice: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
  stateRef: React.MutableRefObject<{ energy: number; expansion: number }>;
}

/**
 * Restrained golden orbital dust particles and delicate precision framing ring.
 * Deterministic placement using golden-angle Fibonacci sphere distribution (never random noise).
 */
export function AmbientParticles({
  quality,
  reducedMotion,
  isTouchDevice,
  pointerRef,
  stateRef,
}: AmbientParticlesProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const pointsMatRef = useRef<THREE.PointsMaterial>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const outerRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentRingRef = useRef<THREE.Mesh>(null);
  const accentRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const parallaxRef = useRef({ x: 0, y: 0 });

  const particleTexture = useMemo(
    () =>
      createRadialGlowTexture(
        "rgba(255, 240, 224, 1)",
        "rgba(243, 181, 142, 0.65)",
        "rgba(183, 139, 80, 0.08)",
        64,
      ),
    [],
  );

  const geometry = useMemo(() => {
    const count = quality.particleCount;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const gold = new THREE.Color(CUBE_PALETTE.gold);
    const peach = new THREE.Color(CUBE_PALETTE.peach);
    const ivory = new THREE.Color(CUBE_PALETTE.ivory);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for harmonious, non-clumped spacing
      const yNorm = 1 - (i / Math.max(1, count - 1)) * 2;
      const radial = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = goldenAngle * i;

      // Clean shell around the cube between radius 2.05 and 2.95
      const r = 2.05 + ((i * 37) % 100) / 100 * 0.9;

      positions[i * 3] = Math.cos(theta) * radial * r;
      positions[i * 3 + 1] = yNorm * r * 0.85;
      positions[i * 3 + 2] = Math.sin(theta) * radial * r;

      const mix = i % 3 === 0 ? ivory : i % 2 === 0 ? peach : gold;
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [quality.particleCount]);

  useEffect(() => {
    refreshTexture(particleTexture);
    return () => {
      geometry.dispose();
      particleTexture.dispose();
    };
  }, [geometry, particleTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { energy, expansion } = stateRef.current;
    const visibility = Math.min(1, energy);

    // Opposing depth parallax for outer particles & orbital rings synced smoothly with cursor
    if (groupRef.current && !reducedMotion && !isTouchDevice) {
      const ptr = pointerRef.current;
      const lambda = ptr.active ? 8.2 : 3.4;
      const p = parallaxRef.current;
      p.x = THREE.MathUtils.damp(p.x, ptr.active ? ptr.x : 0, lambda, dt);
      p.y = THREE.MathUtils.damp(p.y, ptr.active ? ptr.y : 0, lambda, dt);

      groupRef.current.position.set(-p.x * 0.16, p.y * 0.13, 0);
      groupRef.current.rotation.set(p.y * 0.18, p.x * 0.24, 0);
    }

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += dt * (0.045 + expansion * 0.05);
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
    }

    if (pointsMatRef.current) {
      pointsMatRef.current.opacity = visibility * (0.68 + expansion * 0.22);
    }

    if (outerRingRef.current) {
      if (!reducedMotion) {
        outerRingRef.current.rotation.z -= dt * 0.09;
      }
      const s = 0.86 + visibility * 0.14 + expansion * 0.08;
      outerRingRef.current.scale.setScalar(s);
    }

    if (outerRingMatRef.current) {
      outerRingMatRef.current.opacity = visibility * (0.38 + expansion * 0.2);
    }

    if (accentRingRef.current) {
      if (!reducedMotion) {
        accentRingRef.current.rotation.z += dt * 0.06;
      }
      const s = 0.88 + visibility * 0.12 + expansion * 0.11;
      accentRingRef.current.scale.setScalar(s);
    }

    if (accentRingMatRef.current) {
      accentRingMatRef.current.opacity = visibility * (0.22 + expansion * 0.16);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Restrained floating golden dust motes */}
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          ref={pointsMatRef}
          map={particleTexture}
          size={quality.secondaryRing ? 0.11 : 0.13}
          sizeAttenuation
          vertexColors
          transparent
          opacity={reducedMotion ? 0.65 : 0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>

      {/* Primary razor-thin tilted golden orbital ring */}
      <mesh ref={outerRingRef} rotation={[1.22, -0.32, 0]}>
        <torusGeometry args={[1.92, 0.007, 8, quality.secondaryRing ? 96 : 64]} />
        <meshStandardMaterial
          ref={outerRingMatRef}
          color={CUBE_PALETTE.goldBright}
          emissive={CUBE_PALETTE.gold}
          emissiveIntensity={0.4}
          metalness={0.92}
          roughness={0.22}
          transparent
          opacity={reducedMotion ? 0.38 : 0}
        />
      </mesh>

      {/* Subtle counter-tilted secondary architectural arc on desktop */}
      {quality.secondaryRing && (
        <mesh ref={accentRingRef} rotation={[-1.12, 0.45, 0.4]}>
          <torusGeometry args={[2.12, 0.005, 8, 96, Math.PI * 1.15]} />
          <meshStandardMaterial
            ref={accentRingMatRef}
            color={CUBE_PALETTE.peach}
            emissive={CUBE_PALETTE.purpleRoyal}
            emissiveIntensity={0.3}
            metalness={0.85}
            roughness={0.28}
            transparent
            opacity={reducedMotion ? 0.22 : 0}
          />
        </mesh>
      )}
    </group>
  );
}
