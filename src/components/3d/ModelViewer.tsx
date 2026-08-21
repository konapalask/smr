import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Eye, RotateCw } from 'lucide-react';

interface ModelViewerProps {
  className?: string;
  projectNumber?: string;
  projectTitle?: string;
}

const ArchitecturalMassing: React.FC<{ wireframe: boolean; autoRotate: boolean }> = ({
  wireframe,
}) => {
  const modelGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (modelGroup.current) {
      modelGroup.current.position.y = Math.sin(t * 0.4) * 0.05;
    }
  });

  return (
    <group ref={modelGroup} position={[0, -0.3, 0]}>
      {/* Central Solid Volume */}
      <mesh castShadow receiveShadow position={[-0.4, 0.4, 0]}>
        <boxGeometry args={[2.8, 1.3, 2.0]} />
        <meshStandardMaterial
          color={wireframe ? '#ffffff' : '#171717'}
          roughness={0.25}
          metalness={0.8}
          wireframe={wireframe}
        />
      </mesh>

      {/* Wireframe Outline accent */}
      <mesh position={[-0.4, 0.4, 0]}>
        <boxGeometry args={[2.805, 1.305, 2.005]} />
        <meshBasicMaterial color="#ffffff" wireframe={true} transparent opacity={0.25} />
      </mesh>

      {/* Cantilevered Top Gallery */}
      <mesh castShadow receiveShadow position={[0.7, 1.15, 0.3]}>
        <boxGeometry args={[2.5, 0.45, 2.4]} />
        <meshStandardMaterial
          color={wireframe ? '#ffffff' : '#262626'}
          roughness={0.3}
          metalness={0.7}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[0.7, 1.15, 0.3]}>
        <boxGeometry args={[2.505, 0.455, 2.405]} />
        <meshBasicMaterial color="#ffffff" wireframe={true} transparent opacity={0.35} />
      </mesh>

      {/* Translucent Glass Void */}
      <mesh position={[0.2, -0.3, -0.2]}>
        <boxGeometry args={[3.2, 0.7, 1.6]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.75}
          opacity={0.85}
          transparent
          roughness={0.1}
          wireframe={wireframe}
        />
      </mesh>

      {/* Structural Columns */}
      {[-1.4, -0.7, 0, 0.7, 1.4].map((x, idx) => (
        <mesh key={idx} position={[x, -0.65, 0.9]}>
          <cylinderGeometry args={[0.025, 0.025, 1.4, 12]} />
          <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Base Plinth */}
      <mesh receiveShadow position={[0, -0.9, 0]}>
        <boxGeometry args={[4.8, 0.1, 4.0]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Base Grid */}
      <gridHelper args={[10, 20, '#404040', '#171717']} position={[0, -0.95, 0]} />
    </group>
  );
};

export const ModelViewer: React.FC<ModelViewerProps> = ({
  className = 'h-[460px] w-full',
  projectNumber = '01',
  projectTitle = 'SPATIAL MASSING STUDY',
}) => {
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div className={`relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 ${className}`}>
      {/* Top Header Overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 text-white backdrop-blur-md border border-white/10">
            {projectNumber} / 3D STUDY
          </span>
          <span className="text-xs text-gray-300 font-mono tracking-wider hidden sm:inline">
            {projectTitle}
          </span>
        </div>

        {/* Studio Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`p-2 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md ${
              wireframe
                ? 'bg-white text-black font-semibold'
                : 'bg-black/60 text-gray-300 hover:text-white border border-white/15'
            }`}
            title="Toggle Wireframe Mode"
          >
            <Eye size={13} />
            <span className="hidden sm:inline">{wireframe ? 'Solid' : 'Wireframe'}</span>
          </button>

          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md ${
              autoRotate
                ? 'bg-white/20 text-white border border-white/30'
                : 'bg-black/60 text-gray-400 hover:text-white border border-white/15'
            }`}
            title="Toggle Auto Rotation"
          >
            <RotateCw size={13} className={autoRotate ? 'animate-spin-slow' : ''} />
            <span className="hidden sm:inline">Rotate</span>
          </button>
        </div>
      </div>

      {/* Bottom Hint Overlay */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
        <span className="text-[11px] font-mono text-gray-500 tracking-wider">
          DRAG TO ORBIT · SCROLL TO ZOOM
        </span>
      </div>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 2.2, 5.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 14, 8]} intensity={2.0} color="#ffffff" castShadow />
        <directionalLight position={[-10, -5, -5]} intensity={0.5} color="#9ca3af" />
        <pointLight position={[0, 4, 0]} intensity={0.8} color="#ffffff" />

        <Suspense fallback={null}>
          <ArchitecturalMassing wireframe={wireframe} autoRotate={autoRotate} />
          <OrbitControls
            enableZoom={true}
            maxDistance={9}
            minDistance={3.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.8}
            dampingFactor={0.05}
            enableDamping
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ModelViewer;
