'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function Cake() {
  const cakeRef = useRef<THREE.Group>(null);
  const [rotation, setRotation] = useState(0);

  useFrame(() => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={cakeRef}>
      {/* Cake Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 1.2, 32]} />
        <meshStandardMaterial color="#D4A574" />
      </mesh>

      {/* Frosting Layer 1 */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.3, 32]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>

      {/* Cake Layer 2 */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 1, 32]} />
        <meshStandardMaterial color="#C89160" />
      </mesh>

      {/* Frosting Layer 2 */}
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[1.4, 1.4, 0.3, 32]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>

      {/* Cake Layer 3 */}
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.8, 32]} />
        <meshStandardMaterial color="#B68053" />
      </mesh>

      {/* Top Frosting */}
      <mesh position={[0, 3.15, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.3, 32]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>

      {/* Candles */}
      {[
        [-0.7, 3.5, 0.7],
        [0.7, 3.5, 0.7],
        [-0.7, 3.5, -0.7],
        [0.7, 3.5, -0.7],
        [0, 3.5, 0],
      ].map((pos, idx) => (
        <group key={idx} position={[pos[0], pos[1], pos[2]]}>
          {/* Candle */}
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.4, 16]} />
            <meshStandardMaterial color="#FFFACD" />
          </mesh>
          {/* Flame */}
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#FFA500"
              emissive="#FF6B00"
              emissiveIntensity={2}
            />
          </mesh>
          {/* Glow */}
          <pointLight
            position={[0, 0.25, 0]}
            intensity={1}
            distance={1.5}
            color="#FFA500"
          />
        </group>
      ))}
    </group>
  );
}

export default function BirthdayCake() {
  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-2xl bg-gradient-to-b from-purple-400 via-pink-300 to-blue-300">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 3, 5]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 7]} intensity={1} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#FFB6C1" />
        <OrbitControls autoRotate autoRotateSpeed={4} />
        <Cake />
        <gridHelper args={[4, 4]} position={[0, -2.5, 0]} />
      </Canvas>
    </div>
  );
}
