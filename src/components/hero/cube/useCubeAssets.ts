"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CUBE_PALETTE, type QualityPreset } from "./cubeConfig";

export interface CubeAssets {
  geometries: {
    cornerBody: RoundedBoxGeometry;
    cornerCap: RoundedBoxGeometry;
    faceBodyX: RoundedBoxGeometry;
    faceBodyY: RoundedBoxGeometry;
    faceBodyZ: RoundedBoxGeometry;
    faceFrameX: RoundedBoxGeometry;
    faceFrameY: RoundedBoxGeometry;
    faceFrameZ: RoundedBoxGeometry;
    faceConduit: RoundedBoxGeometry;
    edgeStrutX: RoundedBoxGeometry;
    edgeStrutY: RoundedBoxGeometry;
    edgeStrutZ: RoundedBoxGeometry;
  };
  materials: {
    purpleArmor: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    violetFace: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    antiqueGold: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    conduitGlow: THREE.MeshStandardMaterial;
  };
  setConduitIntensity: (intensity: number) => void;
}

/**
 * Creates shared, properly disposed beveled geometries and metallic PBR materials.
 * Sharing geometries/materials across all modules keeps memory and draw overhead minimal.
 */
export function useCubeAssets(quality: QualityPreset): CubeAssets {
  const assets = useMemo<CubeAssets>(() => {
    const seg = quality.bevelSegments;
    const cornerSize = quality.includeEdges ? 0.68 : 0.72;
    const faceWidth = quality.includeEdges ? 0.62 : 0.66;
    const faceDepth = 0.5;

    const geometries = {
      cornerBody: new RoundedBoxGeometry(cornerSize, cornerSize, cornerSize, seg, 0.068),
      cornerCap: new RoundedBoxGeometry(0.28, 0.28, 0.28, Math.max(2, seg - 1), 0.04),

      faceBodyX: new RoundedBoxGeometry(faceDepth, faceWidth, faceWidth, seg, 0.055),
      faceBodyY: new RoundedBoxGeometry(faceWidth, faceDepth, faceWidth, seg, 0.055),
      faceBodyZ: new RoundedBoxGeometry(faceWidth, faceWidth, faceDepth, seg, 0.055),

      faceFrameX: new RoundedBoxGeometry(0.06, 0.36, 0.36, 2, 0.022),
      faceFrameY: new RoundedBoxGeometry(0.36, 0.06, 0.36, 2, 0.022),
      faceFrameZ: new RoundedBoxGeometry(0.36, 0.36, 0.06, 2, 0.022),

      faceConduit: new RoundedBoxGeometry(0.14, 0.14, 0.14, 2, 0.02),

      edgeStrutX: new RoundedBoxGeometry(0.68, 0.48, 0.48, seg, 0.055),
      edgeStrutY: new RoundedBoxGeometry(0.48, 0.68, 0.48, seg, 0.055),
      edgeStrutZ: new RoundedBoxGeometry(0.48, 0.48, 0.68, seg, 0.055),
    };

    const purpleArmor = quality.usePhysicalMaterial
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(CUBE_PALETTE.purpleAnodized),
          metalness: 0.88,
          roughness: 0.22,
          clearcoat: 0.72,
          clearcoatRoughness: 0.16,
          reflectivity: 0.95,
          envMapIntensity: 1.35,
        })
      : new THREE.MeshStandardMaterial({
          color: new THREE.Color(CUBE_PALETTE.purpleAnodized),
          metalness: 0.84,
          roughness: 0.24,
          envMapIntensity: 1.25,
        });

    const violetFace = quality.usePhysicalMaterial
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(CUBE_PALETTE.purpleFace),
          metalness: 0.84,
          roughness: 0.28,
          clearcoat: 0.55,
          clearcoatRoughness: 0.22,
          envMapIntensity: 1.2,
        })
      : new THREE.MeshStandardMaterial({
          color: new THREE.Color(CUBE_PALETTE.purpleFace),
          metalness: 0.8,
          roughness: 0.3,
          envMapIntensity: 1.15,
        });

    const antiqueGold = quality.usePhysicalMaterial
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(CUBE_PALETTE.goldBright),
          metalness: 0.95,
          roughness: 0.21,
          clearcoat: 0.45,
          clearcoatRoughness: 0.2,
          envMapIntensity: 1.5,
        })
      : new THREE.MeshStandardMaterial({
          color: new THREE.Color(CUBE_PALETTE.goldBright),
          metalness: 0.92,
          roughness: 0.23,
          envMapIntensity: 1.4,
        });

    const conduitGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color(CUBE_PALETTE.peach),
      emissive: new THREE.Color(CUBE_PALETTE.coreEmissive),
      emissiveIntensity: 0,
      metalness: 0.5,
      roughness: 0.25,
      toneMapped: false,
    });

    const setConduitIntensity = (intensity: number) => {
      conduitGlow.emissiveIntensity = intensity;
    };

    return {
      geometries,
      materials: { purpleArmor, violetFace, antiqueGold, conduitGlow },
      setConduitIntensity,
    };
  }, [quality.bevelSegments, quality.includeEdges, quality.usePhysicalMaterial]);

  useEffect(() => {
    Object.values(assets.materials).forEach((m) => {
      m.needsUpdate = true;
    });
    return () => {
      Object.values(assets.geometries).forEach((g) => g.dispose());
      Object.values(assets.materials).forEach((m) => m.dispose());
    };
  }, [assets]);

  return assets;
}

export function refreshTexture(texture: THREE.Texture): void {
  texture.needsUpdate = true;
}

/** Generates a smooth radial glow CanvasTexture on the client (zero external asset requests). */
export function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 128,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.28, midColor);
    grad.addColorStop(0.65, outerColor);
    grad.addColorStop(1, "rgba(9, 7, 17, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
