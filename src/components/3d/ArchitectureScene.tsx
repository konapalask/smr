import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingModel from './FloatingModel';

interface ArchitectureSceneProps {
  className?: string;
}

export const ArchitectureScene: React.FC<ArchitectureSceneProps> = ({ className = 'h-[500px] w-full' }) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -5, -5]} intensity={0.4} color="#888888" />
        <pointLight position={[0, 4, 0]} intensity={0.8} color="#ffffff" />

        <Suspense fallback={null}>
          <FloatingModel />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ArchitectureScene;
