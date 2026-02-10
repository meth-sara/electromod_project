
/// <reference types="@react-three/fiber" />
import React, { Suspense } from 'react';
import { Canvas, ThreeElements } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Environment, 
  ContactShadows, 
  Grid,
  Sky
} from '@react-three/drei';
import { Physics, Debug } from '@react-three/cannon';
import { useConfigStore } from '../../store/useConfigStore';
import { CarModel } from './CarModel';
import { Vehicle } from './Vehicle';

// Extend the global JSX namespace to include Three.js elements
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const Ground: React.FC = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
      <planeGeometry args={[1000, 1000]} />
      <meshStandardMaterial color="#111" />
    </mesh>
  );
};

export const Scene: React.FC = () => {
  const mode = useConfigStore((state) => state.mode);

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          <Environment preset="city" />
          
          {mode === 'config' ? (
            <>
              <PerspectiveCamera makeDefault position={[5, 2, 8]} fov={40} />
              <OrbitControls 
                enablePan={false} 
                maxPolarAngle={Math.PI / 2} 
                minDistance={5} 
                maxDistance={12} 
              />
              <group position={[0, 0, 0]}>
                <CarModel />
                <ContactShadows resolution={1024} scale={10} blur={2} opacity={0.5} far={1} color="#000" />
              </group>
              <Grid 
                infiniteGrid 
                fadeDistance={20} 
                sectionSize={1} 
                sectionColor="#2563EB" 
                cellColor="#222" 
                sectionThickness={1.5} 
              />
            </>
          ) : (
            <>
              <Sky sunPosition={[100, 10, 100]} />
              <ambientLight intensity={0.5} />
              <directionalLight 
                position={[10, 20, 10]} 
                intensity={1} 
                castShadow 
                shadow-mapSize={[2048, 2048]}
              />
              
              <Physics gravity={[0, -9.81, 0]} tolerance={0.001}>
                {/* <Debug color="white" scale={1.1}> */}
                  <Vehicle />
                  <Ground />
                {/* </Debug> */}
              </Physics>

              <Grid 
                infiniteGrid 
                fadeDistance={100} 
                sectionSize={5} 
                sectionColor="#2563EB" 
                cellColor="#222" 
                sectionThickness={2} 
              />
            </>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
