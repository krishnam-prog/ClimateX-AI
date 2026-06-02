'use client';

import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useRef } from 'react';

function Globe() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.elapsedTime * 0.12;
      mesh.current.rotation.x = Math.sin(clock.elapsedTime / 5) * 0.04;
    }
  });

  return (
    <mesh ref={mesh} castShadow receiveShadow>
      <sphereGeometry args={[2.6, 64, 64]} />
      <meshStandardMaterial
        metalness={0.3}
        roughness={0.25}
        emissive="#113d55"
        emissiveIntensity={0.25}
        color="#0a1f33"
        envMapIntensity={0.8}
      />
      <mesh scale={[1.02, 1.02, 1.02]}>
        <sphereGeometry args={[2.62, 64, 64]} />
        <meshBasicMaterial color="#00d4ff" wireframe opacity={0.18} transparent />
      </mesh>
    </mesh>
  );
}

export default function EarthScene() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#020711]/80">
      <Canvas camera={{ position: [0, 0, 7], fov: 34 }}>
        <Stars radius={45} depth={45} count={2600} factor={5} saturation={0} fade speed={1} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 4, 5]} intensity={1.2} color="#88edff" />
        <directionalLight position={[-4, 2, -4]} intensity={0.6} color="#9f6cff" />
        <Globe />
        <OrbitControls {...({ enablePan: false, enableZoom: false, enableRotate: false } as any)} />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" />
    </div>
  );
}
