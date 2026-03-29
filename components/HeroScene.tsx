"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleScene() {
  const ref = useRef<THREE.Points>(null);

  // Create sphere of particles
  const sphere = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.random() * 0.5;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#a1faff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function FloatingOrbs() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t / 2) * 0.1;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh position={[2, 1, -2]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial color="#ff59e3" emissive="#ff59e3" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[-2, -1, -3]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#00f4fe" emissive="#00f4fe" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2, -4]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#cc7aff" emissive="#cc7aff" emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <ParticleScene />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}
