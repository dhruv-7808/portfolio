"use client";

import { Canvas } from "@react-three/fiber";
import { CarRig } from "./CarRig";

export function CarScene({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  return (
    <Canvas
      shadows
      camera={{ position: [2.6, 1.8, 10], fov: 42 }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 6, 22]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#141414" roughness={1} />
      </mesh>
      <gridHelper args={[60, 60, "#262626", "#1a1a1a"]} />
      <CarRig progressRef={progressRef} />
    </Canvas>
  );
}
