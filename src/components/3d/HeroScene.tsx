'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Environment, Stars, Ring } from '@react-three/drei';
import * as THREE from 'three';

function GoldSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial
          color="#C9A84C"
          roughness={0.1}
          metalness={0.95}
          distort={0.35}
          speed={1.5}
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
}

function FloatingRing({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <torusGeometry args={[1.2, 0.02, 16, 100]} />
      <meshStandardMaterial color="#C9A84C" metalness={1} roughness={0.1} opacity={0.4} transparent />
    </mesh>
  );
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 300;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#C9A84C" transparent opacity={0.6} />
    </points>
  );
}

function OrbitalRings() {
  return (
    <>
      <FloatingRing position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]} />
      <FloatingRing position={[0, 0, 0]} rotation={[-Math.PI / 4, Math.PI / 4, 0]} />
      <FloatingRing position={[0, 0, 0]} rotation={[0, Math.PI / 3, Math.PI / 6]} />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#C9A84C" />
          <directionalLight position={[-5, -2, -5]} intensity={0.5} color="#4a6fa5" />
          <pointLight position={[0, 3, 2]} intensity={2} color="#E4C67A" />

          <GoldSphere />
          <OrbitalRings />
          <ParticleField />
          <Stars radius={50} depth={50} count={500} factor={2} saturation={0} fade speed={0.5} />

          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Simpler version for product cards
export function ProductScene({ color = '#C9A84C' }: { color?: string }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} color={color} />
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <mesh>
            <icosahedronGeometry args={[1, 1]} />
            <MeshDistortMaterial
              color={color}
              roughness={0.1}
              metalness={0.9}
              distort={0.2}
              speed={2}
            />
          </mesh>
        </Float>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
