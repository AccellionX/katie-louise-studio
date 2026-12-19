"use client";

import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import * as THREE from "three";
import { coverArtworkTexture, loadArtworkTexture } from "@/lib/artwork-texture";

type CaseStudyWallCanvasProps = {
  muralSrc: string;
  wallWidthM: number;
  wallHeightM: number;
  lightScene: boolean;
  onInteract: () => void;
  onReady?: () => void;
};

function FitWallCamera({ wallWidthM, wallHeightM }: { wallWidthM: number; wallHeightM: number }) {
  const { camera, size, controls } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const fov = (38 * Math.PI) / 180;
    const distanceForWidth = (wallWidthM + 1.6) / (2 * Math.tan(fov / 2) * aspect);
    const distanceForHeight = (wallHeightM + 1.8) / (2 * Math.tan(fov / 2));
    const distance = Math.max(distanceForWidth, distanceForHeight, 8);
    camera.position.set(wallWidthM * 0.06, wallHeightM * 0.55, distance);
    camera.lookAt(0, wallHeightM * 0.46, 0);
    camera.updateProjectionMatrix();
    const orbit = controls as { target: THREE.Vector3; update: () => void } | null;
    orbit?.target.set(0, wallHeightM * 0.46, 0);
    orbit?.update();
  }, [camera, controls, size.height, size.width, wallHeightM, wallWidthM]);

  return null;
}

function HumanSilhouette({ x }: { x: number }) {
  return (
    <group position={[x, 0, 1.15]}>
      <mesh position={[0, 0.92, 0]} castShadow>
        <capsuleGeometry args={[0.16, 0.92, 4, 8]} />
        <meshStandardMaterial color="#2a2724" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.58, 0]} castShadow>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial color="#2a2724" roughness={0.7} />
      </mesh>
    </group>
  );
}

function ScaledWall({
  muralSrc,
  wallWidthM,
  wallHeightM,
}: {
  muralSrc: string;
  wallWidthM: number;
  wallHeightM: number;
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadArtworkTexture(muralSrc).then((loaded) => {
      if (!cancelled) setTexture(coverArtworkTexture(loaded, wallWidthM / wallHeightM));
    });
    return () => {
      cancelled = true;
    };
  }, [muralSrc, wallHeightM, wallWidthM]);

  return (
    <group>
      <mesh position={[0, wallHeightM / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[wallWidthM + 0.5, wallHeightM + 0.45, 0.28]} />
        <meshStandardMaterial color="#c2bbb0" roughness={0.9} />
      </mesh>
      {texture ? (
        <mesh position={[0, wallHeightM / 2, 0.16]}>
          <planeGeometry args={[wallWidthM, wallHeightM]} />
          <meshStandardMaterial map={texture} roughness={0.76} />
        </mesh>
      ) : null}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.2]} receiveShadow>
        <planeGeometry args={[wallWidthM + 8, 10]} />
        <meshStandardMaterial color="#d5cdc1" roughness={0.95} />
      </mesh>
      <HumanSilhouette x={-wallWidthM / 2 + 0.7} />
    </group>
  );
}

export default function CaseStudyWallCanvas({
  muralSrc,
  wallWidthM,
  wallHeightM,
  lightScene,
  onInteract,
  onReady,
}: CaseStudyWallCanvasProps) {
  const distance = Math.max(wallWidthM * 1.2, wallHeightM * 2.8, 10);

  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows={!lightScene}
      camera={{ position: [wallWidthM * 0.06, wallHeightM * 0.55, distance], fov: 38 }}
      gl={{ antialias: !lightScene, powerPreference: "high-performance" }}
      onPointerDown={onInteract}
      onCreated={() => onReady?.()}
      style={{ touchAction: "none" }}
    >
      <color attach="background" args={["#d7e0e4"]} />
      <hemisphereLight args={["#f7f2ea", "#8a8176", 0.75]} />
      <directionalLight position={[6, 9, 5]} intensity={1.35} castShadow={!lightScene} />
      {!lightScene ? <Environment preset="city" environmentIntensity={0.35} /> : null}
      <FitWallCamera wallWidthM={wallWidthM} wallHeightM={wallHeightM} />
      <ScaledWall muralSrc={muralSrc} wallWidthM={wallWidthM} wallHeightM={wallHeightM} />
      {!lightScene ? <ContactShadows opacity={0.35} scale={wallWidthM + 6} blur={2.2} far={6} /> : null}
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={Math.max(4, wallHeightM * 1.3)}
        maxDistance={Math.max(distance + 10, wallWidthM * 2.2)}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, wallHeightM * 0.48, 0]}
        onStart={onInteract}
      />
    </Canvas>
  );
}
