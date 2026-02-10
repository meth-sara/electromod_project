
/// <reference types="@react-three/fiber" />
import React, { useRef } from 'react';
import { useBox, useRaycastVehicle, PublicApi } from '@react-three/cannon';
import { useFrame, useThree, ThreeElements } from '@react-three/fiber';
import { CarModel } from './CarModel';
import { useKeyboard } from '../../hooks/useKeyboard';
import * as THREE from 'three';

// Extend the global JSX namespace to include Three.js elements
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const Wheel = React.forwardRef<THREE.Group, { radius: number }>(({ radius }, ref) => {
  return (
    <group ref={ref}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[radius, radius, 0.3, 16]} />
        <meshStandardMaterial color="#222" metalness={0.5} roughness={0.8} />
      </mesh>
    </group>
  );
});

export const Vehicle: React.FC = () => {
  const { forward, backward, left, right, brake } = useKeyboard();
  const { camera } = useThree();

  const chassisBodyArgs: [number, number, number] = [1.8, 0.6, 4];
  const [chassis, chassisApi] = useBox(() => ({
    mass: 1500,
    args: chassisBodyArgs,
    position: [0, 5, 0],
    allowSleep: false,
  }), useRef<THREE.Group>(null));

  const wheelRef0 = useRef<THREE.Group>(null);
  const wheelRef1 = useRef<THREE.Group>(null);
  const wheelRef2 = useRef<THREE.Group>(null);
  const wheelRef3 = useRef<THREE.Group>(null);

  const wheelOptions = {
    radius: 0.4,
    directionLocal: [0, -1, 0] as [number, number, number],
    suspensionStiffness: 30,
    suspensionRestLength: 0.3,
    frictionSlip: 5,
    dampingRelaxation: 2.3,
    dampingCompression: 4.4,
    maxSuspensionForce: 100000,
    rollInfluence: 0.01,
    axleLocal: [-1, 0, 0] as [number, number, number],
    useCustomSlidingRotationalSpeed: true,
    customSlidingRotationalSpeed: -30,
  };

  const [vehicle, vehicleApi] = useRaycastVehicle(() => ({
    chassisBody: chassis,
    wheels: [wheelRef0, wheelRef1, wheelRef2, wheelRef3],
    wheelInfos: [
      { ...wheelOptions, chassisConnectionPointLocal: [-0.9, -0.2, 1.4], isFrontWheel: true },
      { ...wheelOptions, chassisConnectionPointLocal: [0.9, -0.2, 1.4], isFrontWheel: true },
      { ...wheelOptions, chassisConnectionPointLocal: [-0.9, -0.2, -1.4], isFrontWheel: false },
      { ...wheelOptions, chassisConnectionPointLocal: [0.9, -0.2, -1.4], isFrontWheel: false },
    ],
    indexForwardAxis: 2,
    indexRightAxis: 0,
    indexUpAxis: 1,
  }), useRef<THREE.Group>(null));

  useFrame(() => {
    // Engine & Steering Logic
    const engineForce = 1500;
    const steeringValue = 0.5;
    const brakeForce = 2000;

    vehicleApi.applyEngineForce(forward ? engineForce : backward ? -engineForce : 0, 2);
    vehicleApi.applyEngineForce(forward ? engineForce : backward ? -engineForce : 0, 3);

    vehicleApi.setSteeringValue(left ? steeringValue : right ? -steeringValue : 0, 0);
    vehicleApi.setSteeringValue(left ? steeringValue : right ? -steeringValue : 0, 1);

    vehicleApi.setBrake(brake ? brakeForce : 0, 0);
    vehicleApi.setBrake(brake ? brakeForce : 1, 1);
    vehicleApi.setBrake(brake ? brakeForce : 2, 2);
    vehicleApi.setBrake(brake ? brakeForce : 3, 3);

    // Camera Chase Logic
    if (chassis.current) {
      const pos = new THREE.Vector3();
      const rot = new THREE.Quaternion();
      chassis.current.getWorldPosition(pos);
      chassis.current.getWorldQuaternion(rot);

      const offset = new THREE.Vector3(0, 3, -10).applyQuaternion(rot);
      const lookAtOffset = new THREE.Vector3(0, 1, 5).applyQuaternion(rot);
      
      camera.position.lerp(pos.clone().add(offset), 0.1);
      camera.lookAt(pos.clone().add(lookAtOffset));
    }
  });

  return (
    <group ref={vehicle}>
      <group ref={chassis}>
        <CarModel physics />
      </group>
      <Wheel ref={wheelRef0} radius={0.4} />
      <Wheel ref={wheelRef1} radius={0.4} />
      <Wheel ref={wheelRef2} radius={0.4} />
      <Wheel ref={wheelRef3} radius={0.4} />
    </group>
  );
};
