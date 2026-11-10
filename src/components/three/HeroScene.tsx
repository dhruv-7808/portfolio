"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";

function PlaceholderCar() {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh castShadow>
        <boxGeometry args={[1.6, 0.6, 0.8]} />
        <meshStandardMaterial color="#ff3b30" roughness={0.3} metalness={0.4} />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 40 }} shadows>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
      <PlaceholderCar />
      <Environment preset="city" />
    </Canvas>
  );
}
