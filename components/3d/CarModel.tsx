
/// <reference types="@react-three/fiber" />
import React, { useRef } from 'react';
import { useFrame, ThreeElements } from '@react-three/fiber';
import { useConfigStore } from '../../store/useConfigStore';
import * as THREE from 'three';

// Extend the global JSX namespace to include Three.js elements
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

interface CarModelProps {
  physics?: boolean;
}

export const CarModel: React.FC<CarModelProps> = ({ physics = false }) => {
  const { config, updateConfig } = useConfigStore();
  const doorRef = useRef<THREE.Group>(null);
  
  // Animation for door
  useFrame(() => {
    if (doorRef.current && !physics) {
      const targetRotation = config.doorOpen ? -Math.PI / 3 : 0;
      doorRef.current.rotation.y = THREE.MathUtils.lerp(
        doorRef.current.rotation.y,
        targetRotation,
        0.1
      );
    }
  });

  return (
    <group>
      {/* Main Body - Chassis */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[1.8, 0.6, 4]} />
        <meshStandardMaterial 
          color={config.color} 
          roughness={0.1} 
          metalness={0.8} 
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Cabin / Roof */}
      <mesh castShadow position={[0, 0.9, -0.2]}>
        <boxGeometry args={[1.6, 0.5, 2.2]} />
        <meshStandardMaterial 
          color="#111" 
          roughness={0} 
          metalness={1} 
          transparent 
          opacity={0.8} 
        />
      </mesh>

      {/* Interactive Door (Left Side) */}
      {!physics && (
        <group ref={doorRef} position={[-0.91, 0.4, 0.2]} onClick={(e) => {
          e.stopPropagation();
          updateConfig({ doorOpen: !config.doorOpen });
        }}>
          <mesh position={[0, 0, 0.5]}>
            <boxGeometry args={[0.05, 0.55, 1]} />
            <meshStandardMaterial color={config.color} roughness={0.1} metalness={0.8} />
          </mesh>
          {/* Door Handle indicator */}
          <mesh position={[-0.03, 0.1, 0.1]}>
            <boxGeometry args={[0.02, 0.05, 0.2]} />
            <meshStandardMaterial color="#fff" />
          </mesh>
        </group>
      )}

      {/* Headlights */}
      <mesh position={[0.7, 0.4, 1.95]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.7, 0.4, 1.95]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} />
      </mesh>

      {/* Taillights */}
      <mesh position={[0, 0.45, -2.01]}>
        <boxGeometry args={[1.6, 0.05, 0.02]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
      </mesh>
    </group>
  );
};
