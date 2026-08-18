import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface ModelViewerProps {
  className?: string;
}

const ProjectMesh: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[1.2, 0.35, 128, 32]} />
        <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[2, 2, 0.1, 32]} />
        <meshStandardMaterial color="#111111" roughness={0.8} />
      </mesh>
    </group>
  );
};

export const ModelViewer: React.FC<ModelViewerProps> = ({ className = 'h-[400px] w-full' }) => {
  return (
    <div className={`relative rounded-2xl overflow-hidden liquid-glass border border-white/10 ${className}`}>
      <div className="absolute top-4 left-4 z-10 text-xs font-mono text-gray-400 uppercase tracking-widest pointer-events-none">
        Interactive 3D Geometry Model — Drag to Rotate
      </div>
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <ProjectMesh />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ModelViewer;
