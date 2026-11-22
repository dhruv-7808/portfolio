"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(3.6, 0, 6),
  new THREE.Vector3(4.6, 0, 2.5),
  new THREE.Vector3(4.2, 0, -1),
  new THREE.Vector3(2.2, 0, -5),
  new THREE.Vector3(-0.4, 0, -9),
  new THREE.Vector3(-2.8, 0, -14),
]);

function Wheel({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.x += delta * 6;
  });

  return (
    <mesh ref={ref} position={position} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.32, 0.32, 0.22, 16]} />
      <meshStandardMaterial color="#111" roughness={0.9} />
    </mesh>
  );
}

function CarBody() {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.7, 0.5, 0.9]} />
        <meshStandardMaterial color="#ff3b30" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[-0.1, 0.78, 0]} castShadow>
        <boxGeometry args={[0.9, 0.42, 0.78]} />
        <meshStandardMaterial color="#111" roughness={0.2} metalness={0.6} />
      </mesh>
      <Wheel position={[0.55, 0.32, 0.5]} />
      <Wheel position={[0.55, 0.32, -0.5]} />
      <Wheel position={[-0.55, 0.32, 0.5]} />
      <Wheel position={[-0.55, 0.32, -0.5]} />
      <mesh position={[0.85, 0.45, 0.3]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial
          color="#fff4d6"
          emissive="#fff4d6"
          emissiveIntensity={1.2}
        />
      </mesh>
      <mesh position={[0.85, 0.45, -0.3]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial
          color="#fff4d6"
          emissive="#fff4d6"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

export function CarRig({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  const carGroup = useRef<THREE.Group>(null);
  const cameraTarget = useRef(new THREE.Vector3());
  const smoothed = useRef(0);
  const tmpPos = useRef(new THREE.Vector3());
  const tmpLook = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const target = progressRef.current ?? 0;
    smoothed.current += (target - smoothed.current) * Math.min(delta * 4, 1);
    const t = THREE.MathUtils.clamp(smoothed.current, 0, 1);

    curve.getPointAt(t, tmpPos.current);
    const tangent = curve.getTangentAt(t);
    const heading = Math.atan2(tangent.x, tangent.z);

    if (carGroup.current) {
      carGroup.current.position.copy(tmpPos.current);
      carGroup.current.rotation.y = heading;
    }

    const camOffset = new THREE.Vector3(2.6, 1.8, 4.2);
    const frameBias = new THREE.Vector3(-2.4, 0.4, 0);
    tmpLook.current.copy(tmpPos.current).add(frameBias);
    cameraTarget.current.lerp(
      tmpPos.current.clone().add(camOffset),
      Math.min(delta * 3, 1)
    );
    state.camera.position.copy(cameraTarget.current);
    state.camera.lookAt(tmpLook.current);
  });

  return (
    <group ref={carGroup}>
      <CarBody />
    </group>
  );
}
