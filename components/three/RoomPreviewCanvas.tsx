"use client";

import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { printDimensionsM, type PrintSize } from "@/data/prints";
import { coverArtworkTexture, loadArtworkTexture } from "@/lib/artwork-texture";
import { guardCanvas } from "@/lib/canvas-guards";
import { MAX_DPR } from "@/lib/scene";

export type FrameColour = "Black" | "Oak" | "White";
export type WallColour = "White" | "Warm grey" | "Sage";

const FRAME_COLOURS: Record<FrameColour, string> = {
  Black: "#1a1816",
  Oak: "#b08958",
  White: "#f3efe8",
};

const WALL_COLOURS: Record<WallColour, string> = {
  White: "#f4f1eb",
  "Warm grey": "#c9c2b8",
  Sage: "#b7c2b0",
};

export type RoomPreviewCanvasProps = {
  artworkSrc: string;
  size: PrintSize;
  frameColour: FrameColour;
  wallColour: WallColour;
  lightScene: boolean;
  autoRotate: boolean;
  onInteract: () => void;
  onReady?: () => void;
  onFail?: () => void;
};

function FramedPrint({
  artworkSrc,
  size,
  frameColour,
  onFail,
}: {
  artworkSrc: string;
  size: PrintSize;
  frameColour: FrameColour;
  onFail?: () => void;
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const print = printDimensionsM[size];
  const mat = 0.04;
  const frame = 0.018;
  const outerW = print.width + mat * 2 + frame * 2;
  const outerH = print.height + mat * 2 + frame * 2;

  useEffect(() => {
    let cancelled = false;
    loadArtworkTexture(artworkSrc)
      .then((loaded) => {
        if (!cancelled) setTexture(coverArtworkTexture(loaded, print.width / print.height));
      })
      .catch(() => {
        if (!cancelled) onFail?.();
      });
    return () => {
      cancelled = true;
    };
  }, [artworkSrc, onFail, print.height, print.width]);

  return (
    <group position={[0, 1.62, -1.86]}>
      <mesh castShadow>
        <boxGeometry args={[outerW, outerH, 0.03]} />
        <meshStandardMaterial color={FRAME_COLOURS[frameColour]} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.016]}>
        <planeGeometry args={[print.width + mat * 2, print.height + mat * 2]} />
        <meshStandardMaterial color="#f7f4ee" roughness={0.8} />
      </mesh>
      {texture ? (
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[print.width, print.height]} />
          <meshStandardMaterial map={texture} roughness={0.7} />
        </mesh>
      ) : null}
    </group>
  );
}

function Sofa() {
  return (
    <group position={[0, 0, 0.15]}>
      <RoundedBox args={[2.05, 0.38, 0.86]} radius={0.06} position={[0, 0.28, 0]} castShadow>
        <meshStandardMaterial color="#8b6b55" roughness={0.78} />
      </RoundedBox>
      <RoundedBox args={[2.05, 0.52, 0.18]} radius={0.05} position={[0, 0.62, -0.34]} castShadow>
        <meshStandardMaterial color="#7d5f4b" roughness={0.78} />
      </RoundedBox>
      <RoundedBox args={[0.16, 0.42, 0.86]} radius={0.04} position={[-0.95, 0.5, 0]} castShadow>
        <meshStandardMaterial color="#7d5f4b" roughness={0.78} />
      </RoundedBox>
      <RoundedBox args={[0.16, 0.42, 0.86]} radius={0.04} position={[0.95, 0.5, 0]} castShadow>
        <meshStandardMaterial color="#7d5f4b" roughness={0.78} />
      </RoundedBox>
    </group>
  );
}

function Plant() {
  return (
    <group position={[1.55, 0, -1.15]}>
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.32, 12]} />
        <meshStandardMaterial color="#8a5a3c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#4f6b45" roughness={0.8} />
      </mesh>
      <mesh position={[0.1, 0.62, 0.04]} castShadow>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#5d7a50" roughness={0.8} />
      </mesh>
    </group>
  );
}

function RoomSway({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (!enabled) {
      group.current.rotation.y += (0 - group.current.rotation.y) * 0.08;
      return;
    }
    elapsed.current += delta;
    group.current.rotation.y = Math.sin(elapsed.current * 0.32) * 0.07;
  });

  return <group ref={group}>{children}</group>;
}

export default function RoomPreviewCanvas({
  artworkSrc,
  size,
  frameColour,
  wallColour,
  lightScene,
  autoRotate,
  onInteract,
  onReady,
  onFail,
}: RoomPreviewCanvasProps) {
  return (
    <Canvas
      dpr={[1, MAX_DPR]}
      shadows={!lightScene}
      camera={{ position: [0.2, 1.48, 3.9], fov: 42 }}
      gl={{ alpha: false, antialias: !lightScene, powerPreference: "high-performance" }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}
      onPointerDown={onInteract}
      onCreated={({ gl }) => {
        guardCanvas(gl, onFail);
        onReady?.();
      }}
      style={{ touchAction: "none" }}
    >
      <color attach="background" args={["#ece7df"]} />
      <hemisphereLight args={["#fff8ef", "#9a9186", 0.8]} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} castShadow={!lightScene} />
      <RoomSway enabled={autoRotate && !lightScene}>
        <mesh position={[0, 1.5, -2]} receiveShadow>
          <planeGeometry args={[8.2, 3.4]} />
          <meshStandardMaterial color={WALL_COLOURS[wallColour]} roughness={0.92} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[8.2, 6.2]} />
          <meshStandardMaterial color="#d8cfc2" roughness={0.9} />
        </mesh>
        <Sofa />
        <Plant />
        <FramedPrint artworkSrc={artworkSrc} size={size} frameColour={frameColour} onFail={onFail} />
        {!lightScene ? <ContactShadows frames={1} opacity={0.22} scale={8} blur={2.2} far={3} resolution={512} /> : null}
      </RoomSway>
      <OrbitControls
        enablePan={false}
        minDistance={2.6}
        maxDistance={4.8}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.05}
        minAzimuthAngle={-0.55}
        maxAzimuthAngle={0.55}
        target={[0, 1.18, -0.45]}
        onStart={onInteract}
      />
    </Canvas>
  );
}
