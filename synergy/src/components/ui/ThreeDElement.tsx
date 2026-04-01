"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, OrbitControls, Environment, Float, Preload } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// A glowing, heavily distorted orb representing 'momentum' or 'intelligence'
const MomentumOrb = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#121212" // Deep obsidian
          emissive="#D4A373" // Gold glow
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          distort={0.4}
          speed={2}
        />
      </Sphere>
    </Float>
  );
};

// Particle field representing network / intelligence nodes
const ParticleField = ({ count = 500 }) => {
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const position = [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ];
      const speed = Math.random() * 0.02;
      temp.push({ position, speed });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let [x, y, z] = particle.position;
      y += particle.speed;
      if (y > 10) y = -10;
      particle.position = [x, y, z];
      
      dummy.position.set(x, y, z);
      const scale = (Math.sin(y * 2) + 1) * 0.5 + 0.1; // Pulsing size
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#6B9080" transparent opacity={0.6} />
    </instancedMesh>
  );
};

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#D4A373" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#6B9080" />
        
        <MomentumOrb />
        <ParticleField />
        
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        <Preload all />
      </Canvas>
    </div>
  );
}
