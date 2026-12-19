"use client";

import { ContactShadows, Environment } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { coverArtworkTexture, loadArtworkTexture } from "@/lib/artwork-texture";
import { guardCanvas } from "@/lib/canvas-guards";
import { MAX_DPR } from "@/lib/scene";

const MURAL_WIDTH = 9.15;
const MURAL_HEIGHT = MURAL_WIDTH / (1800 / 1120);
const MURAL_POSITION: [number, number, number] = [0.95, 3.18, 0.42];

export type HeroMotion = {
  scroll: number;
  pointer: { x: number; y: number };
  animate: boolean;
};

export type HeroMuralCanvasProps = {
  muralSrc: string;
  motion: MutableRefObject<HeroMotion>;
  lightScene: boolean;
  onReady?: () => void;
  onFail?: () => void;
};

const HERO_CAMERA = { position: [2.15, 3.05, 12.2] as [number, number, number], fov: 34, near: 0.1, far: 60 };
const HERO_GL = { antialias: true, alpha: false, powerPreference: "high-performance" as const };
const HERO_GL_LIGHT = { antialias: false, alpha: false, powerPreference: "high-performance" as const };

function CameraRig({ motion }: { motion: MutableRefObject<HeroMotion> }) {
  const { camera } = useThree();
  const current = useRef({ x: 2.15, y: 3.05, z: 12.2 });

  useFrame(() => {
    const { scroll, pointer, animate } = motion.current;
    const orbit = animate ? scroll * 0.38 : 0;
    const drift = animate ? scroll * 0.5 : 0;
    const targetX = 2.15 + Math.sin(orbit) * 0.85 + (animate ? pointer.x * 0.42 : 0);
    const targetY = 3.05 + (animate ? pointer.y * -0.2 : 0) + drift * 0.08;
    const targetZ = 12.2 - drift * 0.55;

    current.current.x += (targetX - current.current.x) * 0.045;
    current.current.y += (targetY - current.current.y) * 0.045;
    current.current.z += (targetZ - current.current.z) * 0.045;

    camera.position.set(current.current.x, current.current.y, current.current.z);
    camera.lookAt(0.35, 3.05, 0);
  });

  return null;
}

function MuralWall({ src, onFail }: { src: string; onFail?: () => void }) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadArtworkTexture(src)
      .then((loaded) => {
        if (cancelled) return;
        setTexture(coverArtworkTexture(loaded, MURAL_WIDTH / MURAL_HEIGHT));
      })
      .catch(() => {
        if (!cancelled) onFail?.();
      });
    return () => {
      cancelled = true;
    };
  }, [onFail, src]);

  return (
    <group position={MURAL_POSITION}>
      <mesh>
        <planeGeometry args={[MURAL_WIDTH, MURAL_HEIGHT]} />
        <meshStandardMaterial
          map={texture ?? undefined}
          color={texture ? "#ffffff" : "#b7b1a6"}
          roughness={0.78}
          metalness={0.02}
        />
      </mesh>
    </group>
  );
}

function Facade({ lightScene }: { lightScene: boolean }) {
  const concrete = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#b7b1a6",
        roughness: 0.92,
        metalness: 0.02,
      }),
    [],
  );
  const brick = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8d6a58",
        roughness: 0.88,
        metalness: 0.01,
      }),
    [],
  );

  return (
    <group>
      <mesh position={[0, 3.15, 0]} castShadow receiveShadow material={concrete}>
        <boxGeometry args={[15.2, 6.3, 0.72]} />
      </mesh>
      <mesh position={[-7.85, 3.15, 0.02]} castShadow receiveShadow material={brick}>
        <boxGeometry args={[0.55, 6.3, 0.9]} />
      </mesh>
      <mesh position={[7.85, 3.15, 0.02]} castShadow receiveShadow material={brick}>
        <boxGeometry args={[0.55, 6.3, 0.9]} />
      </mesh>
      <mesh position={[-5.7, 1.35, 0.38]} castShadow>
        <boxGeometry args={[1.35, 2.5, 0.12]} />
        <meshStandardMaterial color="#3a332c" roughness={0.7} />
      </mesh>
      <mesh position={[-5.7, 1.32, 0.46]}>
        <boxGeometry args={[1.12, 2.28, 0.04]} />
        <meshStandardMaterial color="#1c1916" roughness={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3.4]} receiveShadow>
        <planeGeometry args={[28, 14]} />
        <meshStandardMaterial color="#cfc6b8" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2.15]} receiveShadow>
        <planeGeometry args={[18, 2.4]} />
        <meshStandardMaterial color="#b9b1a4" roughness={0.9} />
      </mesh>
      {!lightScene ? <ContactShadows position={[0, 0.02, 1.2]} opacity={0.38} scale={22} blur={2.4} far={8} /> : null}
    </group>
  );
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function HeroMuralCanvas({
  muralSrc,
  motion,
  lightScene,
  onReady,
  onFail,
}: HeroMuralCanvasProps) {
  return (
    <Canvas
      dpr={[1, MAX_DPR]}
      shadows={!lightScene}
      camera={HERO_CAMERA}
      gl={lightScene ? HERO_GL_LIGHT : HERO_GL}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}
      onCreated={({ gl }) => {
        guardCanvas(gl, onFail);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <color attach="background" args={["#c9d3d8"]} />
      <hemisphereLight args={["#f4efe6", "#8b8378", 0.7]} />
      <directionalLight
        position={[8, 10, 6]}
        intensity={lightScene ? 1.15 : 1.45}
        castShadow={!lightScene}
        shadow-mapSize-width={lightScene ? 512 : 1024}
        shadow-mapSize-height={lightScene ? 512 : 1024}
      />
      {!lightScene ? <Environment preset="sunset" environmentIntensity={0.45} /> : null}
      <Facade lightScene={lightScene} />
      <MuralWall src={muralSrc} onFail={onFail} />
      <CameraRig motion={motion} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
