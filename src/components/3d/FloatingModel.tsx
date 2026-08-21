import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingModelProps {
  interactive?: boolean;
  wireframeOnly?: boolean;
  sunHour?: number; // 6 to 22
  mode?: 'massing' | 'structure' | 'voids';
}

export const FloatingModel: React.FC<FloatingModelProps> = ({
  interactive = true,
  wireframeOnly = false,
  mode = 'massing',
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const cantileverRef = useRef<THREE.Group>(null);
  const secondaryGroupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Column definitions for architectural rhythm
  const columns = useMemo(() => {
    const cols = [];
    const count = 7;
    for (let i = 0; i < count; i++) {
      cols.push({
        x: -2.1 + (i * 0.7),
        z: 1.1,
      });
    }
    return cols;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (interactive && rootGroupRef.current) {
      // Smooth lerp based on cursor coordinates
      targetRotation.current.y = (state.pointer.x * 0.4) + Math.sin(t * 0.1) * 0.08;
      targetRotation.current.x = (-state.pointer.y * 0.22) + Math.cos(t * 0.08) * 0.05;

      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.y,
        targetRotation.current.y,
        3.8,
        delta
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        targetRotation.current.x,
        3.8,
        delta
      );

      // Subtle breathing elevation
      rootGroupRef.current.position.y = Math.sin(t * 0.45) * 0.05;
    }

    if (cantileverRef.current) {
      cantileverRef.current.position.x = 0.6 + Math.sin(t * 0.2) * 0.03;
    }

    if (secondaryGroupRef.current) {
      secondaryGroupRef.current.position.z = -0.4 + Math.cos(t * 0.18) * 0.025;
    }
  });

  return (
    <group ref={rootGroupRef} position={[0, -0.15, 0]}>
      {/* Primary Solid Monolith Block */}
      <group position={[-0.8, 0, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[2.6, 1.4, 2.2]} />
          <meshStandardMaterial
            color={wireframeOnly || mode === 'structure' ? '#ffffff' : '#141414'}
            roughness={0.25}
            metalness={0.85}
            wireframe={wireframeOnly || mode === 'structure'}
          />
        </mesh>

        {/* High-precision wireframe accent edges */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[2.604, 1.404, 2.204]} />
          <meshBasicMaterial color="#ffffff" wireframe={true} transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Floating Cantilever Volume with Upper Terrace */}
      <group ref={cantileverRef} position={[0.6, 0.9, 0.2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.55, 2.6]} />
          <meshStandardMaterial
            color={wireframeOnly || mode === 'structure' ? '#ffffff' : '#222222'}
            roughness={0.3}
            metalness={0.7}
            wireframe={wireframeOnly || mode === 'structure'}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[3.204, 0.554, 2.604]} />
          <meshBasicMaterial color="#ffffff" wireframe={true} transparent opacity={0.4} />
        </mesh>
      </group>

      {/* Semi-Translucent Opti-Glass Void Screen */}
      <group ref={secondaryGroupRef} position={[0.2, -0.4, -0.4]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3.6, 0.9, 1.8]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.85}
            opacity={0.92}
            transparent
            roughness={0.06}
            ior={1.52}
            metalness={0.1}
            wireframe={wireframeOnly || mode === 'structure'}
          />
        </mesh>
      </group>

      {/* Vertical Structural Pillar Array */}
      <group position={[0, -0.8, 0]}>
        {columns.map((col, idx) => (
          <group key={idx} position={[col.x, 0, col.z]}>
            <mesh castShadow position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 1.6, 16]} />
              <meshStandardMaterial color="#737373" metalness={0.95} roughness={0.1} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Architectural Slab / Foundation Plinth */}
      <mesh receiveShadow position={[0, -1.0, 0]}>
        <boxGeometry args={[5.4, 0.12, 4.4]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Ground Coordinate Plane Grid */}
      <gridHelper
        args={[16, 32, '#525252', '#1a1a1a']}
        position={[0, -1.06, 0]}
      />
    </group>
  );
};

export default FloatingModel;
