"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { CUBE_PALETTE } from "./cubeConfig";
import type { PointerState } from "./ModularCube";

interface CubeLightingProps {
  envResolution: number;
  pointerRef: React.MutableRefObject<PointerState>;
  reducedMotion: boolean;
  isTouchDevice: boolean;
}

/**
 * Procedural studio lighting & reflection rig.
 * Uses Drei Lightformers inside a baked 1-frame Environment so metallic purple
 * and antique-gold bevels catch realistic specular highlights with zero network HDRI cost.
 * On fine-pointer devices, fluidly sweeps key/rim lights and reflection angle with the cursor.
 */
export function CubeLighting({ envResolution, pointerRef, reducedMotion, isTouchDevice }: CubeLightingProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const specularLightRef = useRef<THREE.PointLight>(null);

  const smoothRef = useRef({ x: 0, y: 0, active: 0 });

  useFrame((state, delta) => {
    if (reducedMotion || isTouchDevice) return;

    const dt = Math.min(delta, 0.033);
    const ptr = pointerRef.current;
    const lambda = ptr.active ? 9.5 : 3.6;

    const s = smoothRef.current;
    s.x = THREE.MathUtils.damp(s.x, ptr.active ? ptr.x : 0, lambda, dt);
    s.y = THREE.MathUtils.damp(s.y, ptr.active ? ptr.y : 0, lambda, dt);
    s.active = THREE.MathUtils.damp(s.active, ptr.active ? 1 : 0, lambda, dt);

    // Glide the baked studio reflection map across metallic bevels (zero extra GPU render passes)
    state.scene.environmentRotation.set(s.y * 0.36, -s.x * 0.56, 0);

    // Responsive cursor-following key light
    if (keyLightRef.current) {
      keyLightRef.current.position.set(5 + s.x * 3.4, 6 - s.y * 2.8, 5);
      keyLightRef.current.intensity = 2.1 + s.active * 0.42;
    }

    // Counter-balancing royal-violet rim light
    if (rimLightRef.current) {
      rimLightRef.current.position.set(-5.5 - s.x * 2.6, -2.5 + s.y * 2.4, -4);
      rimLightRef.current.intensity = 2.0 + s.active * 0.35;
    }

    // Warm interactive specular highlight tracking the cursor across the front facets
    if (specularLightRef.current) {
      specularLightRef.current.position.set(s.x * 4.2, -s.y * 3.6, 4.4);
      specularLightRef.current.intensity = s.active * 16;
    }
  });

  return (
    <>
      <ambientLight intensity={0.32} color="#341B5E" />

      {/* Warm golden key light */}
      <directionalLight ref={keyLightRef} position={[5, 6, 5]} intensity={2.1} color="#FCE9D8" />

      {/* Royal violet rim light for silhouette separation */}
      <directionalLight ref={rimLightRef} position={[-5.5, -2.5, -4]} intensity={2.0} color={CUBE_PALETTE.rimViolet} />

      {/* Subtle antique-gold under-fill */}
      <pointLight position={[3.2, -2.8, 3.2]} intensity={12} distance={12} decay={2} color={CUBE_PALETTE.gold} />

      {/* Soft violet atmospheric back-glow */}
      <pointLight position={[-3.5, 2.5, -3.5]} intensity={14} distance={14} decay={2} color={CUBE_PALETTE.purpleRoyal} />

      {/* Cursor-reactive warm specular accent (fine-pointer desktop hover only) */}
      {!isTouchDevice && (
        <pointLight
          ref={specularLightRef}
          position={[0, 0, 4.4]}
          intensity={0}
          distance={10}
          decay={2}
          color={CUBE_PALETTE.peach}
        />
      )}

      <Environment resolution={envResolution} frames={1}>
        {/* Primary warm peach-gold overhead strip */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color={CUBE_PALETTE.peach}
          position={[4, 5, 4]}
          scale={[6, 2.5, 1]}
          target={[0, 0, 0]}
        />

        {/* Crisp ivory top-left specular ribbon for sharp metallic edge glints */}
        <Lightformer
          form="rect"
          intensity={2.5}
          color={CUBE_PALETTE.ivory}
          position={[-4.5, 4.5, 2.5]}
          scale={[5, 1.2, 1]}
          target={[0, 0, 0]}
        />

        {/* Deep royal-purple side bounce */}
        <Lightformer
          form="ring"
          intensity={3.4}
          color="#8D52E6"
          position={[-5, 0, -2]}
          scale={6}
          target={[0, 0, 0]}
        />

        {/* Warm antique-gold lower right reflection card */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color={CUBE_PALETTE.goldBright}
          position={[5, -3, 2]}
          scale={[4.5, 3, 1]}
          target={[0, 0, 0]}
        />

        {/* Subtle deep violet floor bounce so dark facets retain richness */}
        <Lightformer
          form="circle"
          intensity={1.8}
          color="#3A1D6E"
          position={[0, -5, 1]}
          scale={7}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
