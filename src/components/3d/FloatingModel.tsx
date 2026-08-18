import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const FloatingModel: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const mesh1Ref = useRef<THREE.Mesh>(null);
  const mesh2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.3 + (state.pointer.x * 0.4);
      groupRef.current.rotation.x = Math.cos(t * 0.1) * 0.15 - (state.pointer.y * 0.2);
    }
    if (mesh1Ref.current) {
      mesh1Ref.current.rotation.z = t * 0.05;
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Primary Architectural Cantilever Box */}
      <mesh ref={mesh1Ref} position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 1.2, 2.2]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Intersecting Glass/Concrete Slab */}
      <mesh ref={mesh2Ref} position={[0.8, 0.9, -0.4]}>
        <boxGeometry args={[2.5, 0.4, 3.5]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.6}
          opacity={0.85}
          transparent
          roughness={0.1}
          ior={1.5}
        />
      </mesh>

      {/* Vertical Structural Pillar Array */}
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={i} position={[x, -1.2, 0.6]}>
          <cylinderGeometry args={[0.04, 0.04, 2.4, 16]} />
          <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Subtle Base Grid Plane */}
      <gridHelper args={[10, 20, '#333333', '#1a1a1a']} position={[0, -2.4, 0]} />
    </group>
  );
};

export default FloatingModel;
