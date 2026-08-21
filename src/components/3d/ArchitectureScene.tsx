import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingModel from './FloatingModel';

interface ArchitectureSceneProps {
  className?: string;
  wireframeOnly?: boolean;
}

export const ArchitectureScene: React.FC<ArchitectureSceneProps> = ({
  className = 'h-[520px] w-full',
  wireframeOnly = false,
}) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 2.2, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[12, 16, 10]}
          intensity={2.2}
          color="#ffffff"
          castShadow
        />
        <directionalLight
          position={[-12, 8, -6]}
          intensity={0.6}
          color="#9ca3af"
        />
        <pointLight position={[0, 5, 2]} intensity={0.8} color="#e5e7eb" />

        <Suspense fallback={null}>
          <FloatingModel interactive={true} wireframeOnly={wireframeOnly} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ArchitectureScene;
