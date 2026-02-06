'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {ScoreText} from './Text';

interface CakeProps {
  imageUrl?: string;
  onCakeClick?: () => void;
}

function GLBCake({ onCakeClick }: { onCakeClick?: () => void }) {
  const cakeRef = useRef<THREE.Group>(null);
  const gltf = useGLTF('/Cake Birthday.glb');
  const [isClicked, setIsClicked] = useState(false);
  const [scale, setScale] = useState(1);
  const { raycaster, mouse } = useThree();

  useFrame(({ camera }) => {
    if (cakeRef.current) {
      // Xoay bánh
      cakeRef.current.rotation.y += 0.005;
      
      // Bounce animation When clicked
      if (isClicked) {
        setScale(prev => {
          const newScale = prev + 0.02;
          if (newScale >= 1.15) {
            setIsClicked(false);
            return 1;
          }
          return newScale;
        });
      } else {
        setScale(prev => prev * 0.95 + 1 * 0.05); // Smooth return to 1
      }
      
      cakeRef.current.scale.set(scale, scale, scale);
    }
  });

  const handleClick = (event: THREE.Event) => {
    setIsClicked(true);
    onCakeClick?.();
  };

  return (
    <group ref={cakeRef} position={[0, -1.5, 0]} onClick={handleClick}>
      <primitive object={gltf.scene.clone()} />
      {/* Glow effect khi interact */}
      <pointLight 
        position={[0, 2, 0]} 
        intensity={isClicked ? 2 : 0.5} 
        color="#FFD700"
        distance={10}
      />
    </group>
  );
}

function ImagePlane({ imageUrl }: { imageUrl?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (!imageUrl) {
      setTexture(null);
      return;
    }

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      imageUrl,
      (loadedTexture) => {
        loadedTexture.center.set(0.5, 0.5);
        setTexture(loadedTexture);
      },
      undefined,
      (error) => {
        console.log('Texture load error:', error);
      }
    );
  }, [imageUrl]);

  useFrame(() => {
    if (meshRef.current && !imageUrl) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <>
      {imageUrl && texture && (
        <mesh ref={meshRef} position={[0, 0, -3]}>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial map={texture} />
        </mesh>
      )}
      {!imageUrl && (
        <mesh position={[0, 0, -3]}>
          <planeGeometry args={[5, 5]} />
          <meshStandardMaterial color="#FFE4E1" />
        </mesh>
      )}
    </>
  );
}

function Cake({ onCakeClick }: { onCakeClick?: () => void }) {
  return <GLBCake onCakeClick={onCakeClick} />;
}

export default function InteractiveBirthdayScene({ imageUrl, onCakeClick }: CakeProps) {
  const [cakeClicks, setCakeClicks] = useState(0);

  const handleCakeClick = () => {
    setCakeClicks(prev => prev + 1);
    onCakeClick?.();
    
    // Trigger confetti mỗi lần click bánh
    const event = new CustomEvent('cakeClicked', { detail: { clicks: cakeClicks + 1 } });
    window.dispatchEvent(event);
  };

  return (
    <div className="w-full h-screen rounded-lg overflow-hidden shadow-2xl relative">
      {/* Click hint */}
      <div className="absolute top-4 left-4 bg-white/80 px-3 py-2 rounded-lg text-sm text-purple-600 font-semibold pointer-events-none z-10">
        🎂 Nhấn bánh ({cakeClicks} lần)
      </div>
      
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 1.5, 12]} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 15, 10]} intensity={1.2} />
        <pointLight position={[-10, 8, -10]} intensity={0.8} color="#FFB6C1" />
        <pointLight position={[10, 8, 10]} intensity={0.6} color="#87CEEB" />

        {/* Scene with image background */}
        <ImagePlane imageUrl={imageUrl} />

        {/* Cake */}
        <Cake onCakeClick={handleCakeClick} />

        {/* Birthday Text */}
        <ScoreText score={{}} room={null} player={null} />

        {/* Controls */}
        <OrbitControls autoRotate={false} />

        {/* Grid */}
      </Canvas>
    </div>
  );
}
