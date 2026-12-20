"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function CubeMesh({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!animate || !group.current) return;
    group.current.rotation.y += dt * 0.35;
    group.current.rotation.x += dt * 0.15;
  });
  return (
    <group ref={group} rotation={[0.5, 0.7, 0]}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#21113C" metalness={0.6} roughness={0.35} transparent opacity={0.85} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2, 2, 2)]} />
        <lineBasicMaterial color="#F3B58E" />
      </lineSegments>
      <mesh scale={0.55}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#B78B50" emissive="#59318A" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function Cube({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={reducedMotion ? "demand" : "always"}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={60} color="#F3B58E" />
      <pointLight position={[-5, -3, 3]} intensity={40} color="#59318A" />
      <CubeMesh animate={!reducedMotion} />
    </Canvas>
  );
}
