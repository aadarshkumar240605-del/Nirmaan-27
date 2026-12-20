"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CUBE_PALETTE } from "./cubeConfig";
import { createRadialGlowTexture, refreshTexture } from "./useCubeAssets";

interface EnergyCoreProps {
  /** Shared ref updated by ModularCube: { energy: 0..1.6, expansion: 0..1 } */
  stateRef: React.MutableRefObject<{ energy: number; expansion: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}

/**
 * The central golden energy chamber inside the monolith.
 * Features a faceted crystalline core, counter-rotating precision gold rings,
 * dynamic internal point lighting, and a soft procedural optical glow halo.
 */
export function EnergyCore({ stateRef, reducedMotion, isMobile }: EnergyCoreProps) {
  const crystalRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const haloRef = useRef<THREE.Sprite>(null);
  const crystalMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const haloMatRef = useRef<THREE.SpriteMaterial>(null);

  const haloTexture = useMemo(
    () =>
      createRadialGlowTexture(
        "rgba(255, 236, 214, 0.95)",
        "rgba(243, 181, 142, 0.52)",
        "rgba(183, 139, 80, 0.14)",
        128,
      ),
    [],
  );

  useEffect(() => {
    refreshTexture(haloTexture);
    return () => {
      haloTexture.dispose();
    };
  }, [haloTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { energy, expansion } = stateRef.current;
    const t = state.clock.elapsedTime;

    // Gentle synchronized pulse once energized
    const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 2.1) * 0.06;
    const effectiveEnergy = energy * pulse;

    if (crystalRef.current) {
      if (!reducedMotion) {
        const speed = 0.45 + expansion * 1.1;
        crystalRef.current.rotation.y += dt * speed;
        crystalRef.current.rotation.x += dt * speed * 0.6;
      }
      const crystalScale = 0.25 + Math.min(energy, 1) * 0.75 + expansion * 0.14;
      crystalRef.current.scale.setScalar(crystalScale);
    }

    if (crystalMatRef.current) {
      crystalMatRef.current.emissiveIntensity = effectiveEnergy * (1.8 + expansion * 1.2);
    }

    if (ringARef.current) {
      if (!reducedMotion) {
        ringARef.current.rotation.z += dt * (0.4 + expansion * 0.95);
        ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.12;
      }
      const rScale = 0.55 + Math.min(energy, 1) * 0.45 + expansion * 0.24;
      ringARef.current.scale.setScalar(rScale);
    }

    if (ringBRef.current) {
      if (!reducedMotion) {
        ringBRef.current.rotation.y -= dt * (0.35 + expansion * 0.85);
        ringBRef.current.rotation.z = -Math.PI / 4;
      }
      const rScale = 0.55 + Math.min(energy, 1) * 0.45 + expansion * 0.28;
      ringBRef.current.scale.setScalar(rScale);
    }

    if (lightRef.current) {
      // Illuminates the internal metallic bevels & seams as modules lock or expand
      lightRef.current.intensity = effectiveEnergy * (isMobile ? 9 : 13) * (1 + expansion * 0.75);
    }

    if (haloRef.current && haloMatRef.current) {
      const haloScale = (1.55 + expansion * 0.95) * (0.4 + Math.min(energy, 1) * 0.6);
      haloRef.current.scale.set(haloScale, haloScale, 1);
      haloMatRef.current.opacity = Math.min(0.88, effectiveEnergy * (0.46 + expansion * 0.34));
    }
  });

  return (
    <group>
      {/* Internal warm golden light casting reflections across inner bevels */}
      <pointLight
        ref={lightRef}
        color={CUBE_PALETTE.peach}
        intensity={reducedMotion ? 11 : 0}
        distance={5.5}
        decay={2}
      />

      {/* Faceted golden crystalline core */}
      <mesh ref={crystalRef} rotation={[0.4, 0.7, 0]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          ref={crystalMatRef}
          color={CUBE_PALETTE.peach}
          emissive={CUBE_PALETTE.coreEmissive}
          emissiveIntensity={reducedMotion ? 1.8 : 0}
          metalness={0.75}
          roughness={0.18}
          toneMapped={false}
        />
      </mesh>

      {/* Precision golden inner gyroscope rings (revealed dramatically on expansion) */}
      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[0.56, 0.015, 8, isMobile ? 36 : 56]} />
        <meshStandardMaterial
          color={CUBE_PALETTE.goldBright}
          emissive={CUBE_PALETTE.gold}
          emissiveIntensity={0.45}
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={ringBRef} rotation={[0.5, 0, -Math.PI / 4]}>
          <torusGeometry args={[0.64, 0.011, 8, 56]} />
          <meshStandardMaterial
            color={CUBE_PALETTE.peach}
            emissive={CUBE_PALETTE.gold}
            emissiveIntensity={0.35}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      )}

      {/* Soft optical volumetric glow halo */}
      <sprite ref={haloRef} scale={reducedMotion ? [1.65, 1.65, 1] : [0.6, 0.6, 1]}>
        <spriteMaterial
          ref={haloMatRef}
          map={haloTexture}
          transparent
          opacity={reducedMotion ? 0.5 : 0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}
