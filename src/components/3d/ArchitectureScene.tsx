import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingModel from './FloatingModel';

interface ArchitectureSceneProps {
  className?: string;
  wireframeOnly?: boolean;
  sunHour?: number; // 6 to 20
  mode?: 'massing' | 'structure' | 'voids';
}

export const ArchitectureScene: React.FC<ArchitectureSceneProps> = ({
  className = 'h-[520px] w-full',
  wireframeOnly = false,
  sunHour = 14,
  mode = 'massing',
}) => {
  // Calculate dynamic solar coordinates and colors based on sunHour
  const { sunPos, sunColor, sunIntensity, ambientIntensity } = useMemo(() => {
    // Hour normalized between 6 and 20 (sunrise to night)
    const angle = ((sunHour - 6) / 14) * Math.PI; // 0 to PI
    const x = Math.cos(angle) * -16;
    const y = Math.sin(angle) * 16 + 2;
    const z = 10;

    let color = '#ffffff';
    let intensity = 2.2;
    let ambient = 0.6;

    if (sunHour <= 8) {
      color = '#fde68a'; // Warm dawn
      intensity = 1.8;
      ambient = 0.45;
    } else if (sunHour >= 17 && sunHour <= 19) {
      color = '#fb923c'; // Golden dusk
      intensity = 2.0;
      ambient = 0.4;
    } else if (sunHour > 19) {
      color = '#93c5fd'; // Architectural moonlit night
      intensity = 1.0;
      ambient = 0.25;
    } else {
      color = '#ffffff'; // Daylight
      intensity = 2.4;
      ambient = 0.7;
    }

    return {
      sunPos: [x, Math.max(y, 3), z] as [number, number, number],
      sunColor: color,
      sunIntensity: intensity,
      ambientIntensity: ambient,
    };
  }, [sunHour]);

  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 2.2, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={ambientIntensity} />
        <directionalLight
          position={sunPos}
          intensity={sunIntensity}
          color={sunColor}
          castShadow
        />
        <directionalLight
          position={[-12, 8, -6]}
          intensity={0.4}
          color="#a1a1aa"
        />
        <pointLight position={[0, 4.5, 2]} intensity={0.7} color="#ffffff" />

        <Suspense fallback={null}>
          <FloatingModel
            interactive={true}
            wireframeOnly={wireframeOnly}
            sunHour={sunHour}
            mode={mode}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ArchitectureScene;
