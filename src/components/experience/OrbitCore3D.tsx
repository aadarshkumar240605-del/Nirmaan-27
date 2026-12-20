"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { colors } from "@/lib/tokens";

interface OrbitCoreSceneProps {
  activeIndex: number;
  activeAngle: number;
  reducedMotion: boolean;
  isMobile: boolean;
  isVisible: boolean;
  onReady: () => void;
  onContextLost: () => void;
}

function SceneReady({
  reducedMotion,
  activeIndex,
  onReady,
}: {
  reducedMotion: boolean;
  activeIndex: number;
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
  }, [invalidate, onReady, reducedMotion, activeIndex]);

  return null;
}

/**
 * Abstract metallic purple-and-gold architectural astrolabe & innovation prism.
 * Distinct from the hero cube yet unmistakably part of the same visual language.
 * Smoothly orients and pulses its golden core as visitors explore each orbital node.
 */
function InnovationAstrolabe({
  activeIndex,
  activeAngle,
  reducedMotion,
  isMobile,
}: {
  activeIndex: number;
  activeAngle: number;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const stateRef = useRef({
    yaw: 0,
    pitch: 0,
    pulse: 0,
    lastIndex: activeIndex,
  });

  useEffect(() => {
    if (stateRef.current.lastIndex !== activeIndex) {
      stateRef.current.lastIndex = activeIndex;
      stateRef.current.pulse = 1;
    }
  }, [activeIndex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = stateRef.current;

    // Orient subtly toward the active orbital node's azimuth
    const targetYaw = Math.cos(activeAngle) * 0.45;
    const targetPitch = Math.sin(activeAngle) * 0.32;

    if (reducedMotion) {
      if (rootRef.current) {
        rootRef.current.rotation.set(0.32 + targetPitch * 0.5, 0.45 + targetYaw * 0.5, 0);
      }
      return;
    }

    s.yaw = THREE.MathUtils.damp(s.yaw, targetYaw, 4.2, dt);
    s.pitch = THREE.MathUtils.damp(s.pitch, targetPitch, 4.2, dt);
    s.pulse = THREE.MathUtils.damp(s.pulse, 0, 3.2, dt);

    if (rootRef.current) {
      rootRef.current.rotation.set(0.26 + s.pitch, s.yaw, -0.08);
      rootRef.current.position.y = Math.sin(t * 1.05) * 0.05;
    }

    if (prismRef.current) {
      prismRef.current.rotation.y += dt * (0.28 + s.pulse * 0.7);
      prismRef.current.rotation.x += dt * 0.14;
      const sc = 1 + s.pulse * 0.045;
      prismRef.current.scale.setScalar(sc);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * (0.2 + s.pulse * 0.45);
      cageRef.current.rotation.z += dt * 0.12;
      const sc = 1 + s.pulse * 0.09;
      cageRef.current.scale.setScalar(sc);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.7;
      coreRef.current.rotation.x -= dt * 0.45;
      const coreScale = 1 + Math.sin(t * 2.4) * 0.06 + s.pulse * 0.22;
      coreRef.current.scale.setScalar(coreScale);
    }

    if (coreMatRef.current) {
      coreMatRef.current.emissiveIntensity = 1.85 + Math.sin(t * 2.4) * 0.2 + s.pulse * 1.4;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 6.5 + s.pulse * 5.5;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * (0.32 + s.pulse * 0.65);
      ring1Ref.current.rotation.x = 1.05 + Math.sin(t * 0.5) * 0.08;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * (0.26 + s.pulse * 0.55);
      ring2Ref.current.rotation.y = 0.62 + Math.cos(t * 0.42) * 0.1;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += dt * 0.18;
    }
  });

  return (
    <group ref={rootRef} rotation={[0.3, 0.45, -0.08]}>
      {/* Internal warm golden light */}
      <pointLight ref={coreLightRef} color={colors.peach} intensity={7} distance={5} decay={2} />

      {/* Inner glowing crystalline spark */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          ref={coreMatRef}
          color={colors.peach}
          emissive="#E59B56"
          emissiveIntensity={2}
          metalness={0.65}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Sculpted royal-purple faceted innovation prism */}
      <mesh ref={prismRef}>
        <icosahedronGeometry args={[0.66, 0]} />
        <meshStandardMaterial
          color="#3A1E66"
          metalness={0.88}
          roughness={0.22}
          envMapIntensity={1.4}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Crisp antique-gold structural wireframe cage */}
      <mesh ref={cageRef}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshStandardMaterial
          color="#D4A76A"
          emissive={colors.gold}
          emissiveIntensity={0.35}
          metalness={0.94}
          roughness={0.22}
          wireframe
        />
      </mesh>

      {/* Precision counter-rotating gold astrolabe rings */}
      <mesh ref={ring1Ref} rotation={[1.05, 0.25, 0]}>
        <torusGeometry args={[1.14, 0.024, 10, isMobile ? 48 : 72]} />
        <meshStandardMaterial color="#D4A76A" metalness={0.95} roughness={0.2} envMapIntensity={1.5} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.78, 0.62, 0.4]}>
        <torusGeometry args={[1.34, 0.015, 8, isMobile ? 48 : 72]} />
        <meshStandardMaterial
          color={colors.peach}
          emissive={colors.gold}
          emissiveIntensity={0.35}
          metalness={0.9}
          roughness={0.24}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={ring3Ref} rotation={[1.38, -0.58, 0.2]}>
          <torusGeometry args={[1.52, 0.01, 8, 72]} />
          <meshStandardMaterial
            color="#8A52DC"
            emissive={colors.purpleRoyal}
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.28}
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </group>
  );
}

export default function OrbitCore3D({
  activeIndex,
  activeAngle,
  reducedMotion,
  isMobile,
  isVisible,
  onReady,
  onContextLost,
}: OrbitCoreSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={reducedMotion || !isVisible ? "demand" : "always"}
      camera={{ position: [0, 0, 5.1], fov: 38, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: isMobile ? "low-power" : "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      onCreated={({ gl }) => {
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost();
        };
        gl.domElement.addEventListener("webglcontextlost", handleLost, false);
      }}
      className="size-full pointer-events-none"
    >
      <SceneReady reducedMotion={reducedMotion} activeIndex={activeIndex} onReady={onReady} />

      <ambientLight intensity={0.35} color="#341B5E" />
      <directionalLight position={[4, 5, 4]} intensity={2.0} color="#FCE9D8" />
      <directionalLight position={[-4, -3, -3]} intensity={1.8} color="#8A4CE0" />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.4} color={colors.peach} position={[4, 4, 4]} scale={[5, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={3.2} color="#8D52E6" position={[-4, 0, -2]} scale={5} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.4} color={colors.ivory} position={[-3, 4, 2]} scale={[4, 1.2, 1]} target={[0, 0, 0]} />
      </Environment>

      <InnovationAstrolabe
        activeIndex={activeIndex}
        activeAngle={activeAngle}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />
    </Canvas>
  );
}
